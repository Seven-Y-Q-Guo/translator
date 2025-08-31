document.querySelector("#wordList")?.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    if (!e.target.classList.contains("selected")) {
      Array.from(document.querySelectorAll("#wordList li")).forEach((item) =>
        item.classList.remove("selected"),
      );
      e.target.classList.add("selected");

      chrome.runtime.sendMessage({
        type: "sidePanelData",
        data: e.target.getAttribute("data-word"),
      });
    } else {
      e.target.classList.remove("selected");
      chrome.runtime.sendMessage({
        type: "sidePanelData",
        data: "",
      });
    }
  }
});

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

async function handleInputChange(e) {
  const response = await fetch(
    `https://www.iciba.com/_next/data/AQCTy78pSOGCUciD1K7rp/word.json?w=${e.target.value}`,
  );
  const data = await response.json();

  document.querySelector("#meaning").value =
    data.pageProps.initialReduxState.word.wordInfo.baesInfo.symbols[0].parts[0].means.join(
      "; ",
    );
}

const debouncedHandleInputChange = debounce(handleInputChange, 1000);

document
  .querySelector("#newWord")
  .addEventListener("input", debouncedHandleInputChange);

document.getElementById("addWordBtn").addEventListener("click", function () {
  let word = document.getElementById("newWord").value.trim();
  let meaning = document.getElementById("meaning").value.trim();

  if (word && meaning) {
    let listItem = document.createElement("li");
    listItem.setAttribute("data-word", word);
    listItem.textContent = `${word} - ${meaning}`;
    document.getElementById("wordList").appendChild(listItem);
    document.getElementById("newWord").value = "";
    document.getElementById("meaning").value = "";

    const data = {
      ...JSON.parse(localStorage.getItem("my-dictionary") || "{}"),
      [word]: meaning,
    };
    localStorage.setItem("my-dictionary", JSON.stringify(data));
  }
});

document.getElementById("listWordsBtn").addEventListener("click", function () {
  let wordList = document.getElementById("wordList");
  wordList.innerHTML = "";
  for (let [word, meaning] of Object.entries(
    JSON.parse(localStorage.getItem("my-dictionary")),
  )) {
    let listItem = document.createElement("li");
    listItem.setAttribute("data-word", word);
    listItem.textContent = `${word}: ${meaning}`;
    wordList.appendChild(listItem);
  }
});

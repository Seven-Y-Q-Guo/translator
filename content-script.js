const NAME_OF_HIGHLIGHT = "our-highlight";

function textNodesUnder(el, wordToHigligt = "") {
  CSS.highlights.clear();

  const children = []; // Type: Node[]
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let ranges = [];

  while (walker.nextNode()) {
    const textNode = walker.currentNode;
    const textContent = textNode.wholeText;

    console.log(textContent);
    const startIndex = textContent.indexOf(wordToHigligt);
    const endIndex = startIndex + wordToHigligt.length;

    if (startIndex === -1) {
      continue;
    }

    const range = new Range();
    range.setStart(textNode, startIndex);
    range.setEnd(textNode, endIndex);

    ranges.push(range);
    const highlight = new Highlight(...ranges);
    CSS.highlights.set(NAME_OF_HIGHLIGHT, highlight);
  }
}

textNodesUnder(document.body);

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  textNodesUnder(document.body, request);
});

// const textNode = document.querySelector("p").firstChild;

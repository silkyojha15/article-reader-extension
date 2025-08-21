// Improved text extractor with headings and paragraphs
function extractText() {
  let article = document.querySelector("article");
  let main = document.querySelector("main");
  let paragraphs = document.querySelectorAll("p, h1, h2, h3");

  if (article) {
    return article.innerText.trim();
  } else if (main) {
    return main.innerText.trim();
  } else if (paragraphs.length > 0) {
    // Combine text from headings and paragraphs in reading order
    return Array.from(paragraphs)
      .map(el => el.innerText.trim())
      .filter(text => text.length > 0) // remove empty
      .join("\n\n");
  } else {
    return document.body.innerText.trim();
  }
}

// Listener for popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getText") {
    const text = extractText();
    sendResponse({ result: text });
  }
  return true; // keeps the channel open
});

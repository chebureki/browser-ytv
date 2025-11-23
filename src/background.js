chrome.runtime.onMessage.addListener((request, sender, _sendResponse) => {
  if (request.action === "CLOSE_YTV") {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        // we ignore the sender and close ytv manually, should keep it simple
        if (tab.url && tab.url.includes('youtube.com/tv')) {
          chrome.tabs.remove(tab.id);
        }
      });
    });
  }
});

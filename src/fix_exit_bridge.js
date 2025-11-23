window.addEventListener('message', (event) => {
  if (event.source !== window) return;
  if (event.data.type === "CLOSE_YTV") {
    // send to privileged background worker
    chrome.runtime.sendMessage({ action: "CLOSE_YTV" });
  }
});

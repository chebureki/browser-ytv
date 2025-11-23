function overrideWindowClose() {
  window.close = function() {
    // send to bridge, which can send to background worker
    window.postMessage({ type: "CLOSE_YTV" }, '*');
  };
}

overrideWindowClose();

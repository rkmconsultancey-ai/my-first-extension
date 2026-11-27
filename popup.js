document.getElementById("changeColor").addEventListener("click", async () => {
  // Get the currently active tab
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // Inject a script into the webpage to change its background color
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      document.body.style.backgroundColor = "#e0f7fa";
    }
  });
});

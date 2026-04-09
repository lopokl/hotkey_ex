document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("button[data-url]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.dataset.url;
      if (!url) return;
      chrome.tabs.create({ url });
      console.log(`Opening ${url}`);
      window.close();
      // Отримати активну вкладку і оновити її (приклад)
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs[0]) {
          chrome.tabs.update(tabs[0].id, { url });
        }
      });
    });
  });
});

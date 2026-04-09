document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    const settingsBtn = document.getElementById("settingsBtn");

    const defaultPages = [
        { name: "IFK", url: "https://iek.irpin.com/" },
        { name: "Moodle", url: "https://iekportal.com.ua/my/" },
        { name: "GitHub", url: "https://github.com/" },
    ];

    chrome.storage.sync.get({ pages: defaultPages }, (result) => {
        const pages = result.pages;

        pages.forEach((page) => {
            const button = document.createElement("button");
            button.textContent = page.name;
            button.dataset.url = page.url;

            button.addEventListener("click", () => {
                chrome.tabs.create({ url: page.url });
            });

            container.appendChild(button);
        });
    });

    settingsBtn.addEventListener("click", () => {
        chrome.runtime.openOptionsPage();
    });
});

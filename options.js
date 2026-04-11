document.addEventListener("DOMContentLoaded", () => {
    const pageForm = document.getElementById("pageForm");
    const pageName = document.getElementById("pageName");
    const pageUrl = document.getElementById("pageUrl");
    const pagesList = document.getElementById("pagesList");

    const defaultPages = [
        { name: "IFK", url: "https://iek.irpin.com/" },
        { name: "Moodle", url: "https://iekportal.com.ua/my/" },
        { name: "GitHub", url: "https://github.com/" },
    ];

    function renderPages(pages) {
        pagesList.innerHTML = "";

        pages.forEach((page, index) => {
            const li = document.createElement("li");
            li.textContent = `${page.name} — ${page.url} `;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {
                pages.splice(index, 1);

                chrome.storage.sync.set({ pages }, () => {
                    renderPages(pages);
                });
            });

            li.appendChild(deleteBtn);
            pagesList.appendChild(li);
        });
    }

    chrome.storage.sync.get({ pages: defaultPages }, (result) => {
        renderPages(result.pages);
    });

    pageForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const newPage = {
            name: pageName.value.trim(),
                              url: pageUrl.value.trim(),
        };

        chrome.storage.sync.get({ pages: defaultPages }, (result) => {
            const pages = result.pages;
            pages.push(newPage);

            chrome.storage.sync.set({ pages }, () => {
                renderPages(pages);
                pageForm.reset();
            });
        });
    });
});

let links =
    JSON.parse(localStorage.getItem("links")) || [];

renderLinks();

function saveLinks() {
    localStorage.setItem(
        "links",
        JSON.stringify(links)
    );
}

function addLink() {

    const title =
        document.getElementById("titleInput").value;

    const url =
        document.getElementById("urlInput").value;

    if (!title || !url) {
        alert("Nhập đầy đủ thông tin");
        return;
    }

    links.push({
        title,
        url
    });

    saveLinks();
    renderLinks();

    document.getElementById("titleInput").value = "";
    document.getElementById("urlInput").value = "";
}

function deleteLink(index) {

    links.splice(index, 1);

    saveLinks();
    renderLinks();
}

function renderLinks() {

    const list =
        document.getElementById("linkList");

    list.innerHTML = "";

    links.forEach((link, index) => {

        const div =
            document.createElement("div");

        div.className = "link-item";

        div.innerHTML = `
            <h3>${link.title}</h3>

            <a href="${link.url}"
               target="_blank">
               ${link.url}
            </a>

            <div class="actions">
                <button
                    onclick="window.open('${link.url}')">
                    Mở
                </button>

                <button
                    onclick="deleteLink(${index})">
                    Xóa
                </button>
            </div>
        `;

        list.appendChild(div);
    });
}
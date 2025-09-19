document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        document.querySelector("#searchBox").style.display = "block";
        document.querySelector("#searchInput").focus();
    }
});

document.querySelector("button").addEventListener("click", () => {
    clearHighlights();
    document.querySelector("#searchBox").style.display = "none";
});

function clearHighlights() {
    document.querySelectorAll("mark").forEach(mark => {
        const text = mark.innerHTML;
        mark.replaceWith(text);
    });
}

function highlightSearch(searchText) {
    clearHighlights();
    if (!searchText) return;

    const content = document.querySelector("#content");
    const regex = new RegExp(`(${searchText})`, "gi");
    content.innerHTML = content.innerHTML.replace(regex, "<mark>$1</mark>");

    const firstMatch = document.querySelector('mark');
    if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: "smooth" });
    }
}

document.querySelector("#searchInput").addEventListener("input", e => highlightSearch(e.target.value));
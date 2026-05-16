function toggleSIM() {
    const sims = document.getElementById("sims");
    sims.style.display = (sims.style.display === "block") ? "none" : "block";
}

function toggleMenu() {
    const menu = document.getElementById("menuOverlay");
    menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
}function toggleMenu() {
    const menu = document.getElementById("menuOverlay");
    // ئەگەر شاراوە بوو پیشانی بدە، ئەگەر دیار بوو شاراوەی بکە
    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}function toggleSIM() {
    const sims = document.getElementById("sims");
    sims.style.display = (sims.style.display === "block") ? "none" : "block";
}

// ئەمە زیاد بکە بۆ ئەوەی کاتێک کلیک لە ژمارەکە دەکەیت، پەیوەندییەکە ئەنجام بدرێت
document.getElementById("sims").addEventListener("click", function(event) {
    event.stopPropagation();
});
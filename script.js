
// =========================
// 01. 手机端导航菜单
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeMenu() {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// 点击导航链接后自动关闭菜单

const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// 按 Escape 关闭菜单

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// =========================
// 02. 中英文切换
// =========================

const chineseButton = document.getElementById("chinese-button");
const englishButton = document.getElementById("english-button");

const translatableElements = document.querySelectorAll("[data-en]");


// 保存原始中文内容

translatableElements.forEach(function (element) {

    element.dataset.zh = element.textContent.trim();

});


// 设置网页语言

function changeLanguage(language) {

    translatableElements.forEach(function (element) {

        if (language === "en") {
            element.textContent = element.dataset.en;
        } else {
            element.textContent = element.dataset.zh;
        }

    });

    document.documentElement.lang =
        language === "en" ? "en" : "zh-CN";

    menuToggle.setAttribute(
        "aria-label",
        language === "en" ? "Toggle navigation menu" : "打开导航菜单"
    );

    chineseButton.setAttribute(
        "aria-pressed",
        String(language === "zh")
    );

    englishButton.setAttribute(
        "aria-pressed",
        String(language === "en")
    );

}


// 点击中文按钮

chineseButton.addEventListener("click", function () {

    changeLanguage("zh");

});


// 点击英文按钮

englishButton.addEventListener("click", function () {

    changeLanguage("en");

});


// 默认显示中文

changeLanguage("zh");

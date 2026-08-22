/**
 * Single source of truth for the theme bootstrap script. Injected verbatim
 * into both layouts' heads via <script is:inline set:html={...}> so it runs
 * before first paint (a bundled module script would defer past first render
 * and flash the wrong theme).
 *
 * `__ALLOW_DARK__` is replaced by each layout:
 *   - "true"  → respect localStorage + prefers-color-scheme (main site)
 *   - THEME_CONFIG.lightAndDark → dev-tools layout honours the config flag
 */
const themeScript = `
function setTheme() {
    var allowDark = __ALLOW_DARK__;
    var theme;
    if (!allowDark) {
        theme = "light";
    } else if (
        typeof localStorage !== "undefined" &&
        localStorage.getItem("theme")
    ) {
        theme = localStorage.getItem("theme");
    } else if (
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
        theme = "dark";
    } else {
        theme = "light";
    }

    document.documentElement.setAttribute("data-theme", theme);
    if (allowDark) {
        localStorage.setItem("theme", theme);
    }
}

function initToggle() {
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme");
            var next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
        });
    }
}

setTheme();
initToggle();
document.addEventListener("astro:after-swap", setTheme);
document.addEventListener("astro:page-load", initToggle);
`;

export default themeScript;

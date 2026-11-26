(function () {
    "use strict";

    if (document.getElementById("sawMobileDrawer")) return;

    var ICONS = {
        home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
        help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7Z"/><path d="M5 20h14"/>',
        copyright: '<circle cx="12" cy="12" r="10"/><path d="M14.83 14.83a4 4 0 1 1 0-5.66"/>',
        file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
        chevron: '<path d="m9 18 6-6-6-6"/>',
        close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
    };

    function icon(name) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
    }

    function isHomePage() {
        var path = (window.location.pathname || "/").toLowerCase();
        return path === "/" || path === "" || /\/index\.html$/.test(path);
    }

    function currentKey() {
        var path = (window.location.pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
        var hash = (window.location.hash || "").toLowerCase();

        if (/readers|user-profile/.test(path)) return "readers";
        if (/dmca/.test(path)) return "copyright";
        if (/privacy-policy/.test(path)) return "policies";

        if (path === "/" || path === "/index.html") {
            if (hash === "#faq") return "faq";
            if (hash === "#download") return "download";
            return "home";
        }

        return "";
    }

    function buildLinks(items) {
        return items.map(function (item, index) {
            var classes = "saw-drawer__link" + (item.mm ? " saw-drawer__link--mm" : "");
            var extra = item.mm ? ' lang="my"' : "";
            if (item.external) extra += ' target="_blank" rel="noopener"';

            return '<li class="saw-drawer__item" style="--i:' + index + '">' +
                '<a class="' + classes + '" href="' + item.href + '" data-nav="' + item.key + '"' + extra + ">" +
                '<span class="saw-drawer__icon" aria-hidden="true">' + icon(item.icon) + "</span>" +
                '<span class="saw-drawer__label">' + item.label + "</span>" +
                '<span class="saw-drawer__chev" aria-hidden="true">' + icon("chevron") + "</span>" +
                "</a></li>";
        }).join("");
    }

    function buildDrawer() {
        var home = isHomePage();
        var primary = [
            { key: "home", label: "Home", href: home ? "#home" : "/#home", icon: "home" },
            { key: "readers", label: "Readers", href: "readers", icon: "users" },
            { key: "download", label: "Download", href: home ? "#download" : "/#download", icon: "download" },
            { key: "faq", label: "FAQ", href: home ? "#faq" : "/#faq", icon: "help" }
        ];
        var secondary = [
            {
                key: "premium",
                label: "ပရီမီယံ ရယူရန်",
                href: "https://play.google.com/store/apps/details?id=digital.online.books",
                icon: "crown",
                mm: true,
                external: true
            },
            { key: "copyright", label: "မူပိုင်ခွင့် ရယူရန်", href: "dmca", icon: "copyright", mm: true },
            { key: "policies", label: "ပေါ်လစီများ", href: "privacy-policy", icon: "file", mm: true }
        ];

        var root = document.createElement("div");
        root.className = "saw-drawer";
        root.id = "sawMobileDrawer";
        root.setAttribute("aria-hidden", "true");
        root.innerHTML =
            '<div class="saw-drawer__scrim" data-drawer-close></div>' +
            '<div class="saw-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="sawDrawerTitle">' +
            '<div class="saw-drawer__head">' +
            '<a class="saw-drawer__brand" href="/">' +
            '<img src="assets/images/app-logo.png" alt="" width="40" height="40">' +
            '<span id="sawDrawerTitle">Sawlai Library</span>' +
            "</a>" +
            '<button class="saw-drawer__close" type="button" aria-label="Close navigation menu" data-drawer-close>' + icon("close") + "</button>" +
            "</div>" +
            '<div class="saw-drawer__body">' +
            '<nav aria-label="Mobile navigation">' +
            '<div class="saw-drawer__section">' +
            '<h2 class="saw-drawer__kicker">DISCOVER</h2>' +
            '<ul class="saw-drawer__list" role="list">' + buildLinks(primary) + "</ul>" +
            "</div>" +
            '<div class="saw-drawer__divider" role="presentation"></div>' +
            '<div class="saw-drawer__section">' +
            '<h2 class="saw-drawer__kicker saw-drawer__kicker--mm" lang="my">အခြားဝန်ဆောင်မှုများ</h2>' +
            '<ul class="saw-drawer__list" role="list">' + buildLinks(secondary) + "</ul>" +
            "</div>" +
            "</nav>" +
            "</div>" +
            '<div class="saw-drawer__foot"><strong>Sawlai Library</strong><span>Read Anywhere. Anytime.</span></div>' +
            "</div>";

        document.body.appendChild(root);
        return root;
    }

    function init() {
        var toggler = document.querySelector(".saw-toggler");
        if (!toggler) return;

        var root = buildDrawer();
        var panel = root.querySelector(".saw-drawer__panel");
        var panelBody = root.querySelector(".saw-drawer__body");
        var closeBtn = root.querySelector(".saw-drawer__close");
        var links = Array.prototype.slice.call(root.querySelectorAll(".saw-drawer__link"));
        var brand = root.querySelector(".saw-drawer__brand");
        var mq = window.matchMedia("(max-width: 991px)");
        var open = false;
        var lastFocus = null;

        if ("inert" in panel) panel.inert = true;
        toggler.setAttribute("aria-controls", "sawMobileDrawer");
        toggler.setAttribute("aria-expanded", "false");
        toggler.setAttribute("aria-label", "Open navigation menu");

        function updateActive() {
            var key = currentKey();
            links.forEach(function (link) {
                var active = link.getAttribute("data-nav") === key;
                link.classList.toggle("is-active", active);
                if (active) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }

        function openDrawer() {
            if (!mq.matches || open) return;
            open = true;
            lastFocus = document.activeElement;
            updateActive();
            panelBody.scrollTop = 0;
            if ("inert" in panel) panel.inert = false;
            root.setAttribute("aria-hidden", "false");
            root.classList.add("is-open");
            document.documentElement.classList.add("saw-drawer-open");
            document.body.classList.add("saw-drawer-open");
            toggler.classList.add("is-open");
            toggler.setAttribute("aria-expanded", "true");
            toggler.setAttribute("aria-label", "Close navigation menu");
            window.setTimeout(function () {
                if (open) closeBtn.focus({ preventScroll: true });
            }, 40);
        }

        function closeDrawer(restoreFocus) {
            if (!open) return;
            open = false;
            root.classList.remove("is-open");
            document.documentElement.classList.remove("saw-drawer-open");
            document.body.classList.remove("saw-drawer-open");
            toggler.classList.remove("is-open");
            toggler.setAttribute("aria-expanded", "false");
            toggler.setAttribute("aria-label", "Open navigation menu");

            if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") {
                lastFocus.focus({ preventScroll: true });
            } else if (root.contains(document.activeElement)) {
                document.activeElement.blur();
            }

            if ("inert" in panel) panel.inert = true;
            root.setAttribute("aria-hidden", "true");
            lastFocus = null;
        }

        function onKeydown(event) {
            if (!open) return;
            if (event.key === "Escape" || event.key === "Esc") {
                event.preventDefault();
                closeDrawer(true);
                return;
            }
            if (event.key !== "Tab") return;

            var nodes = panel.querySelectorAll("a[href], button:not([disabled])");
            var focusable = [];
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].getClientRects().length) focusable.push(nodes[i]);
            }
            if (!focusable.length) return;

            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (!panel.contains(document.activeElement)) {
                event.preventDefault();
                first.focus();
                return;
            }
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

        toggler.addEventListener("click", function () {
            if (open) {
                closeDrawer(true);
            } else {
                openDrawer();
            }
        });

        root.addEventListener("click", function (event) {
            var closer = event.target.closest("[data-drawer-close]");
            if (!closer) return;
            event.preventDefault();
            closeDrawer(true);
        });

        links.forEach(function (link) {
            link.addEventListener("click", function () {
                var href = link.getAttribute("href") || "";
                closeDrawer(href.charAt(0) !== "#");
            });
        });

        brand.addEventListener("click", function () {
            closeDrawer(false);
        });

        document.addEventListener("keydown", onKeydown);
        window.addEventListener("hashchange", updateActive);
        window.addEventListener("popstate", updateActive);
        window.addEventListener("resize", function () {
            if (!mq.matches && open) closeDrawer(false);
        });

        if (typeof mq.addEventListener === "function") {
            mq.addEventListener("change", function () {
                if (!mq.matches && open) closeDrawer(false);
            });
        } else if (typeof mq.addListener === "function") {
            mq.addListener(function () {
                if (!mq.matches && open) closeDrawer(false);
            });
        }

        updateActive();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();

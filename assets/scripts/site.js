$(function () {
    const API_BASE = "https://lib.sawlai.com";
    const fetchJsonStrict = function (url) {
        return fetch(url).then(function (response) {
            return response.text().then(function (text) {
                let data = null;
                try {
                    data = text ? JSON.parse(text) : null;
                } catch (e) {
                    data = null;
                }

                if (!response.ok) {
                    const message = data && (data.error || data.message)
                        ? String(data.error || data.message)
                        : "Request failed.";
                    throw new Error(message);
                }

                return data || {};
            });
        });
    };

    window.setTimeout(function () {
        $("#preloader").fadeOut("slow");
    }, 500);

    const avatarFallback = "assets/images/app-logo.png";

    const initialsOf = function (name) {
        const glyphs = Array.from(String(name || "").trim());
        return glyphs.length ? glyphs[0].toUpperCase() : "?";
    };

    const tintFor = function (name) {
        const tints = ["#57c7ff", "#7c6cff", "#ff8fb1", "#ffb347", "#3ddc97", "#ff6b6b", "#4dd0e1", "#c084fc"];
        const text = String(name || "");
        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
        }
        return tints[hash % tints.length];
    };

    const initialsTile = function (name, className) {
        const tile = document.createElement("span");
        tile.className = className + " avatar-initials";
        tile.style.setProperty("--tint", tintFor(name));
        tile.setAttribute("aria-hidden", "true");
        tile.textContent = initialsOf(name);
        return tile;
    };

    document.addEventListener("error", function (event) {
        const img = event.target;
        if (!img || img.tagName !== "IMG") return;
        if (!img.classList.contains("reader-avatar") && !img.classList.contains("profile-avatar-img")) return;
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";

        const name = img.getAttribute("alt") || "";
        if (name) {
            img.replaceWith(initialsTile(name, img.className));
            return;
        }

        img.src = avatarFallback;
    }, true);

    const header = document.querySelector(".saw-header");
    const updateHeader = function () {
        if (!header) return;
        if (window.scrollY > 10) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const nav = document.getElementById("navbarSupportedContent");
    const navLinks = document.querySelectorAll(".saw-links .nav-link");
    const path = window.location.pathname.toLowerCase();
    const isHomePath = path === "/" || path.endsWith("/index.html");

    const clearActiveLinks = function () {
        navLinks.forEach(function (item) {
            item.classList.remove("nav-active");
        });
    };

    const setActiveFromLocation = function () {
        const currentHash = window.location.hash.toLowerCase();
        clearActiveLinks();

        let match = "";

        if (path.indexOf("about-us") > -1) {
            match = "about-us";
        } else if (path.indexOf("readers") > -1 || path.indexOf("user-profile") > -1) {
            match = "readers";
        } else if (isHomePath) {
            match = currentHash === "#download" ? "#download" : "#home";
        }

        if (!match) return;

        navLinks.forEach(function (item) {
            const href = (item.getAttribute("href") || "").toLowerCase();
            if (href.indexOf(match) > -1) {
                item.classList.add("nav-active");
            }
        });
    };

    setActiveFromLocation();
    window.addEventListener("hashchange", setActiveFromLocation);

    const navToggle = document.querySelector(".saw-toggler");
    let navBackdrop = document.querySelector(".saw-menu-backdrop");

    if (nav && navToggle && !navBackdrop) {
        navBackdrop = document.createElement("div");
        navBackdrop.className = "saw-menu-backdrop";
        nav.parentNode.insertBefore(navBackdrop, nav.nextSibling);
    }

    const setMenuOpen = function (open) {
        if (!nav || !navToggle || !navBackdrop) return;

        nav.classList.toggle("is-open", open);
        navToggle.classList.toggle("is-open", open);
        navBackdrop.classList.toggle("is-open", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.classList.toggle("saw-menu-open", open);
    };

    if (nav && navToggle) {
        navToggle.addEventListener("click", function () {
            setMenuOpen(!nav.classList.contains("is-open"));
        });

        navBackdrop.addEventListener("click", function () {
            setMenuOpen(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 991) {
                setMenuOpen(false);
            }
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            clearActiveLinks();
            link.classList.add("nav-active");
            setMenuOpen(false);
        });
    });

    const words = [
        "စာရေးဆရာများ",
        "နာမည်ကြီးစာအုပ်များ",
        "စာအုပ်ပေါင်း ၂၆၀၀၀+",
        "အင်္ဂလိပ်စာအုပ်များ",
        "အသံစာအုပ်များ"
    ];
    const rotatingWord = document.getElementById("rotating-word");
    let wordIndex = 0;
    if (rotatingWord) {
        rotatingWord.style.opacity = "1";
        rotatingWord.style.transform = "translateY(0)";
        window.setInterval(function () {
            rotatingWord.style.opacity = "0";
            rotatingWord.style.transform = "translateY(-8px)";
            window.setTimeout(function () {
                wordIndex = (wordIndex + 1) % words.length;
                rotatingWord.textContent = words[wordIndex];
                rotatingWord.style.transform = "translateY(8px)";
                rotatingWord.style.opacity = "0";
                window.setTimeout(function () {
                    rotatingWord.style.opacity = "1";
                    rotatingWord.style.transform = "translateY(0)";
                }, 40);
            }, 280);
        }, 2400);
    }

    document.querySelectorAll(".faq-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const item = btn.closest(".faq-item");
            if (!item) return;
            const expanded = btn.getAttribute("aria-expanded") === "true";
            document.querySelectorAll(".faq-item").forEach(function (other) {
                other.classList.remove("active");
                const otherBtn = other.querySelector(".faq-toggle");
                if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            });
            if (!expanded) {
                item.classList.add("active");
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });

    if (typeof AOS !== "undefined") {
        AOS.init({
            once: false,
            offset: 80,
            duration: 700,
            easing: "ease-out-cubic"
        });
    }

    const escapeHtml = function (value) {
        return String(value === null || value === undefined ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#39;");
    };

    const formatCompletedDate = function (value) {
        const stamp = Number(value || 0);
        if (!stamp) return "";
        const date = new Date(stamp);
        return date.toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    const profileHref = function (reader) {
        return "user-profile?id=" + encodeURIComponent(String(reader.id || ""));
    };

    const avatarMarkup = function (reader, className) {
        const name = String(reader.username || "Reader");
        let avatar;
        if (reader.photo) {
            avatar = '<img class="' + className + '" src="' + escapeHtml(String(reader.photo)) + '" alt="' +
                escapeHtml(name) + '" loading="lazy" decoding="async">';
        } else {
            avatar = '<span class="' + className + ' avatar-initials" style="--tint:' + tintFor(name) +
                '" aria-hidden="true">' + escapeHtml(initialsOf(name)) + "</span>";
        }
        return '<span class="reader-avatar-ring">' + avatar + "</span>";
    };

    const readerCardHtml = function (reader, badgeHtml) {
        const name = String(reader.username || "Reader");
        const count = Number(reader.completedCount) || 0;
        const finished = reader.latestFinishedAt
            ? "<small>Latest finish " + escapeHtml(formatCompletedDate(reader.latestFinishedAt)) + "</small>"
            : "<small>No public books yet</small>";
        return '<a class="reader-card" data-reader-id="' + escapeHtml(String(reader.id || "")) +
            '" href="' + profileHref(reader) + '">' +
            badgeHtml +
            avatarMarkup(reader, "reader-avatar") +
            '<div class="reader-card-copy">' +
            "<h3>" + escapeHtml(name) + "</h3>" +
            "<p>" + escapeHtml(count) + " completed books</p>" +
            finished +
            "</div>" +
            "</a>";
    };

    const rankBadgeHtml = function (rank) {
        const place = Number(rank) || 0;
        if (place >= 1 && place <= 3) {
            return '<span class="reader-medal reader-medal-' + place + '"><b>' + place + "</b></span>";
        }
        return '<span class="reader-rank">#' + escapeHtml(place) + "</span>";
    };

    let readersCache = null;

    const paintReaders = function () {
        const list = document.getElementById("readers-list");
        if (!list || !readersCache) return;
        const readers = readersCache.readers;
        list.innerHTML = readers.map(function (reader) {
            return readerCardHtml(reader, rankBadgeHtml(reader.rank));
        }).join("");
        list.hidden = !readers.length;
    };

    const renderReadersPage = function () {
        const list = document.getElementById("readers-list");
        if (!list) return;

        const loading = document.getElementById("readers-loading");
        const error = document.getElementById("readers-error");
        const total = document.getElementById("reader-total");

        fetchJsonStrict(API_BASE + "/v2/public/readers?limit=50")
            .then(function (data) {
                const readers = (Array.isArray(data.readers) ? data.readers : []).slice().sort(function (a, b) {
                    return (Number(a.rank) || 0) - (Number(b.rank) || 0);
                });
                if (loading) loading.hidden = true;
                if (error) error.hidden = true;
                if (total) total.textContent = String(data.total || readers.length || 0);

                if (!readers.length) {
                    if (error) {
                        error.hidden = false;
                        error.textContent = "No public readers yet.";
                    }
                    return;
                }

                readersCache = { readers: readers };
                paintReaders();
            })
            .catch(function (err) {
                if (loading) loading.hidden = true;
                if (error) {
                    error.hidden = false;
                    error.textContent = err && err.message ? err.message : "Could not load readers.";
                }
            });
    };

    const renderUserProfilePage = function () {
        const root = document.getElementById("user-profile");
        if (!root) return;

        const params = new URLSearchParams(window.location.search);
        const readerId = params.get("id");
        const loading = document.getElementById("user-profile-loading");
        const error = document.getElementById("user-profile-error");
        const errorText = document.getElementById("user-profile-error-text");
        const title = document.getElementById("user-profile-title");
        const avatar = document.getElementById("user-profile-avatar");
        const count = document.getElementById("user-profile-count");
        const shareBtn = document.getElementById("user-profile-share");
        const shareLabel = shareBtn ? shareBtn.querySelector("span") : null;
        const coverWall = document.getElementById("profile-cover-wall");
        const booksWrap = document.getElementById("profile-books");
        const booksEmpty = document.getElementById("profile-books-empty");

        const fail = function (message) {
            if (loading) loading.hidden = true;
            root.hidden = true;
            if (error) error.hidden = false;
            if (errorText) errorText.textContent = message;
        };

        if (!readerId) {
            fail("Reader not found.");
            return;
        }

        fetchJsonStrict(API_BASE + "/v2/public/reader?id=" + encodeURIComponent(readerId))
            .then(function (data) {
                const reader = data && data.reader ? data.reader : null;
                if (!reader) throw new Error("Reader not found.");

                const books = (Array.isArray(data.books) ? data.books : []).filter(function (book) {
                    return book && (book.title || book.photo);
                });
                const total = Number(data.total) || Number(reader.completedCount) || books.length;
                const name = String(reader.username || "Reader");

                if (loading) loading.hidden = true;
                if (error) error.hidden = true;

                title.textContent = name;
                if (count) count.textContent = String(total);
                document.title = name + " - Sawlai Library";
                const description = document.querySelector('meta[name="description"]');
                if (description) {
                    description.setAttribute("content", name + " - completed books on Sawlai Library.");
                }

                if (avatar) {
                    if (reader.photo) {
                        avatar.src = String(reader.photo);
                        avatar.alt = name;
                    } else {
                        avatar.replaceWith(initialsTile(name, avatar.className));
                    }
                }

                if (coverWall) {
                    coverWall.innerHTML = books.filter(function (book) {
                        return !!book.photo;
                    }).slice(0, 10).map(function (book) {
                        return '<img src="' + escapeHtml(String(book.photo)) + '" alt="" loading="lazy" decoding="async">';
                    }).join("");
                }

                if (shareBtn) {
                    const shareUrl = window.location.href;
                    shareBtn.hidden = false;
                    shareBtn.href = shareUrl;
                    shareBtn.addEventListener("click", function (event) {
                        event.preventDefault();
                        if (navigator.share) {
                            navigator.share({
                                title: name + " - Sawlai Library",
                                url: shareUrl
                            }).catch(function () { });
                            return;
                        }
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            navigator.clipboard.writeText(shareUrl).then(function () {
                                if (shareLabel) shareLabel.textContent = "Link copied";
                                window.setTimeout(function () {
                                    if (shareLabel) shareLabel.textContent = "Share profile";
                                }, 1600);
                            }).catch(function () {
                                window.open(shareUrl, "_blank");
                            });
                            return;
                        }
                        window.open(shareUrl, "_blank");
                    });
                }

                const cardHtml = function (book) {
                    const cover = book.photo ? String(book.photo) : avatarFallback;
                    const author = book.author ? "<p>" + escapeHtml(book.author) + "</p>" : "";
                    const finished = Number(book.finishedAt)
                        ? "<small>Completed " + escapeHtml(formatCompletedDate(book.finishedAt)) + "</small>"
                        : "";
                    const rawLink = String(book.appLink || "");
                    const openLink = rawLink.indexOf("http://") === 0 || rawLink.indexOf("https://") === 0
                        ? rawLink
                        : (API_BASE + (rawLink.indexOf("/") === 0 ? rawLink : ("/" + rawLink)));
                    return '<a class="completed-book-card" href="' + escapeHtml(openLink) + '">' +
                        '<span class="completed-book-cover">' +
                        '<img src="' + escapeHtml(cover) + '" alt="' + escapeHtml(book.title || "") + '" loading="lazy" decoding="async">' +
                        '</span>' +
                        '<div class="completed-book-copy">' +
                        '<h3>' + escapeHtml(book.title || "") + '</h3>' +
                        author +
                        finished +
                        '</div>' +
                        '</a>';
                };

                const renderBooks = function () {
                    if (!booksWrap) return;

                    if (booksEmpty) booksEmpty.hidden = books.length > 0;

                    if (!books.length) {
                        booksWrap.innerHTML = "";
                        return;
                    }

                    booksWrap.innerHTML = '<div class="completed-book-grid">' + books.map(cardHtml).join("") + "</div>";
                };

                renderBooks();
                root.hidden = false;
                root.classList.add("is-ready");
            })
            .catch(function (err) {
                fail(err && err.message ? err.message : "Could not load reader profile.");
            });
    };

    const renderReaderSearch = function () {
        const form = document.getElementById("reader-search-form");
        if (!form) return;

        const input = document.getElementById("reader-search-input");
        const note = document.getElementById("reader-search-note");
        const result = document.getElementById("reader-search-result");
        const button = form.querySelector("button[type=submit]");

        const say = function (message, isError) {
            if (!note) return;
            note.hidden = !message;
            note.textContent = message || "";
            note.classList.toggle("is-error", !!isError);
        };

        const openButton = document.getElementById("reader-search-open");
        const row = document.getElementById("reader-search-row");
        const label = form.querySelector(".reader-search-label");

        const reveal = function () {
            if (!row) return;
            if (openButton) openButton.hidden = true;
            row.hidden = false;
            if (input) input.focus();
        };

        if (openButton) {
            openButton.addEventListener("click", reveal);
        }

        if (label) {
            label.addEventListener("click", function (event) {
                event.preventDefault();
                reveal();
            });
        }

        if (input && row) {
            input.addEventListener("keydown", function (event) {
                if (event.key !== "Escape" || input.value.trim()) return;
                row.hidden = true;
                if (openButton) {
                    openButton.hidden = false;
                    openButton.focus();
                }
            });
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const deviceId = (input && input.value ? input.value : "").trim();

            if (result) {
                result.hidden = true;
                result.innerHTML = "";
            }

            if (deviceId.length < 8) {
                say("Enter your full profile ID - it is at least 8 characters.", true);
                return;
            }

            say("Searching...");
            if (button) button.disabled = true;

            fetchJsonStrict(API_BASE + "/v2/public/readers/search?device_id=" + encodeURIComponent(deviceId))
                .then(function (data) {
                    const reader = data && data.reader;
                    if (!reader) {
                        say("No public reader profile found for that profile ID.", true);
                        return;
                    }
                    say("");
                    if (result) {
                        result.innerHTML = readerCardHtml(reader,
                            '<span class="reader-rank reader-rank-top">You</span>');
                        result.hidden = false;
                    }
                })
                .catch(function (err) {
                    const raw = err && err.message ? err.message : "";
                    const message = raw.replace(/device\s*ID/gi, "profile ID");
                    say(/route/i.test(message)
                        ? "Search is not available right now. Please try again later."
                        : (message || "Could not search right now."), true);
                })
                .finally(function () {
                    if (button) button.disabled = false;
                });
        });
    };

    const initShowcaseSlider = function () {
        const track = document.getElementById("showcase-track");
        if (!track) return;

        const prev = document.getElementById("showcase-prev");
        const next = document.getElementById("showcase-next");
        const originals = Array.prototype.slice.call(track.querySelectorAll(".shot-card"));
        if (!originals.length) return;

        if (track.scrollWidth <= track.clientWidth + 2) {
            if (prev) prev.hidden = true;
            if (next) next.hidden = true;
            return;
        }

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const easing = function () {
            return reduced.matches ? "auto" : "smooth";
        };

        const stepSize = function () {
            const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
            return originals[0].getBoundingClientRect().width + gap;
        };

        const maxScroll = function () {
            return Math.max(0, track.scrollWidth - track.clientWidth);
        };

        const sync = function () {
            const max = maxScroll();
            if (prev) prev.disabled = track.scrollLeft <= 2;
            if (next) next.disabled = track.scrollLeft >= max - 2;
        };

        let rewindTimer = 0;
        const slide = function (direction, isAuto) {
            window.clearTimeout(rewindTimer);
            const max = maxScroll();

            if (direction > 0 && track.scrollLeft >= max - 2) {
                if (isAuto) {
                    rewindTimer = window.setTimeout(function () {
                        track.scrollTo({ left: 0, behavior: easing() });
                    }, 1300);
                }
                return;
            }

            let target = track.scrollLeft + direction * Math.round(stepSize());
            if (target > max) target = max;
            if (target < 0) target = 0;
            track.scrollTo({ left: target, behavior: easing() });
        };

        let resumeAt = 0;
        const holdOff = function () {
            resumeAt = Date.now() + 4000;
        };

        if (prev) prev.addEventListener("click", function () { holdOff(); slide(-1, false); });
        if (next) next.addEventListener("click", function () { holdOff(); slide(1, false); });
        track.addEventListener("pointerdown", holdOff, { passive: true });
        track.addEventListener("wheel", holdOff, { passive: true });

        let syncTimer = 0;
        track.addEventListener("scroll", function () {
            window.clearTimeout(syncTimer);
            syncTimer = window.setTimeout(sync, 80);
        }, { passive: true });

        window.setInterval(function () {
            if (document.hidden || reduced.matches) return;
            if (Date.now() < resumeAt) return;
            slide(1, true);
        }, 3200);

        let resizeTimer = 0;
        window.addEventListener("resize", function () {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(function () {
                track.scrollTo({ left: 0, behavior: "auto" });
                sync();
            }, 180);
        });

        sync();
    };

    renderReadersPage();
    renderUserProfilePage();
    renderReaderSearch();
    initShowcaseSlider();
});


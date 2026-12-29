(function () {
    'use strict';

    var root = document.documentElement;
    var DROPDOWN_SELECTOR = '.lang-selector, .theme-selector, .has-dropdown';
    var TOGGLE_SELECTOR = '.lang-btn, .theme-btn, .dropdown-toggle';

    try {

    // ---- Theme selector dropdown (auto / light / dark) --------------------
    var toggle = document.getElementById('theme-toggle');
    var themeLabelEl = toggle ? toggle.querySelector('.theme-label') : null;
    var themeSelector = toggle ? toggle.closest('.theme-selector') : null;
    var themeOptions = themeSelector ? themeSelector.querySelectorAll('.theme-option[data-theme-value]') : [];
    var osThemeMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function getOsTheme() {
        return (osThemeMql && osThemeMql.matches) ? 'dark' : 'light';
    }

    function syncThemeUI() {
        var mode = root.getAttribute('data-theme-mode') || 'auto';
        if (toggle) {
            var label = toggle.getAttribute('data-label-' + mode) || toggle.getAttribute('data-label-auto') || '';
            if (label) {
                toggle.setAttribute('aria-label', label);
                toggle.setAttribute('title', label);
            }
        }
        Array.prototype.forEach.call(themeOptions, function (opt) {
            var isCurrent = opt.getAttribute('data-theme-value') === mode;
            opt.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
            if (isCurrent && themeLabelEl) {
                var span = opt.querySelector('span');
                if (span) { themeLabelEl.textContent = span.textContent; }
            }
        });
    }

    // Keep the browser UI color (mobile address bar) in step with the active theme
    function syncThemeColor() {
        var attr = root.getAttribute('data-theme') === 'dark' ? 'data-dark' : 'data-light';
        Array.prototype.forEach.call(document.querySelectorAll('meta[name="theme-color"]'), function (meta) {
            var color = meta.getAttribute(attr);
            if (color) { meta.setAttribute('content', color); }
        });
    }

    function applyThemeMode(nextMode) {
        var defaultMode = root.getAttribute('data-default-theme') || 'auto';
        var nextTheme = nextMode === 'auto' ? getOsTheme() : nextMode;
        root.setAttribute('data-theme', nextTheme);
        root.setAttribute('data-theme-mode', nextMode);
        try {
            if (nextMode === defaultMode) {
                localStorage.removeItem('theme');
            } else {
                localStorage.setItem('theme', nextMode);
            }
        } catch (e) { /* storage unavailable */ }
        syncThemeUI();
        syncThemeColor();
    }

    syncThemeUI();

    if (osThemeMql) {
        var onOsThemeChange = function (e) {
            if ((root.getAttribute('data-theme-mode') || 'auto') === 'auto') {
                root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
                syncThemeColor();
            }
        };
        if (osThemeMql.addEventListener) {
            osThemeMql.addEventListener('change', onOsThemeChange);
        } else if (osThemeMql.addListener) {
            osThemeMql.addListener(onOsThemeChange);
        }
    }

    // ---- Mobile menu toggle & Dropdowns -----------------------------------
    var siteHeader = document.querySelector('.site-header');
    var menuToggle = document.getElementById('menu-toggle');
    var dropdowns = document.querySelectorAll(DROPDOWN_SELECTOR);

    function setOpen(dropdown, open) {
        var btn = dropdown.querySelector(TOGGLE_SELECTOR);
        dropdown.classList.toggle('active', open);
        if (btn) {
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
    }

    Array.prototype.forEach.call(themeOptions, function (opt) {
        opt.addEventListener('click', function (e) {
            var mode = opt.getAttribute('data-theme-value') || 'auto';
            applyThemeMode(mode);
            if (themeSelector) { setOpen(themeSelector, false); }
            if (e.detail === 0 && toggle) { toggle.focus(); }
        });
    });

    function canHoverDropdown(dropdown) {
        if (!window.matchMedia || dropdown.classList.contains('theme-selector')) { return false; }
        return window.matchMedia('(min-width: 641px) and (hover: hover) and (pointer: fine)').matches;
    }

    function setMenuOpen(open) {
        if (!siteHeader || !menuToggle) { return; }
        siteHeader.classList.toggle('nav-open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) {
            Array.prototype.forEach.call(dropdowns, function (dropdown) {
                setOpen(dropdown, false);
            });
        }
    }

    if (menuToggle && siteHeader) {
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = siteHeader.classList.contains('nav-open');
            // Close language and theme dropdowns when toggling mobile menu
            Array.prototype.forEach.call(dropdowns, function (dropdown) {
                if (dropdown.classList.contains('lang-selector') || dropdown.classList.contains('theme-selector')) {
                    setOpen(dropdown, false);
                }
            });
            setMenuOpen(!isOpen);
        });

        if (window.matchMedia) {
            var mobileNavMql = window.matchMedia('(max-width: 640px)');
            var onMobileNavChange = function (e) {
                if (!e.matches) { setMenuOpen(false); }
            };
            if (mobileNavMql.addEventListener) {
                mobileNavMql.addEventListener('change', onMobileNavChange);
            } else if (mobileNavMql.addListener) {
                mobileNavMql.addListener(onMobileNavChange);
            }
        }
    }

    Array.prototype.forEach.call(dropdowns, function (dropdown) {
        var btn = dropdown.querySelector(TOGGLE_SELECTOR);
        if (!btn) { return; }

        var toggleHandler = function (e) {
            e.preventDefault();
            e.stopPropagation();
            
            var isOpen = dropdown.classList.contains('active');
            
            // Close all other dropdowns
            Array.prototype.forEach.call(dropdowns, function (other) {
                if (other !== dropdown) { setOpen(other, false); }
            });
            
            // Toggle current
            setOpen(dropdown, !isOpen);
        };

        btn.addEventListener('click', toggleHandler);

        // Best Practice: If the text link is just a placeholder (href="#"),
        // tapping it should also toggle the menu (especially for mobile users).
        // If it's a real link, it will naturally navigate to that URL (Split-button pattern).
        var headingLink = dropdown.querySelector('.menu-item-heading > a');
        if (headingLink && headingLink.getAttribute('href') === '#') {
            headingLink.addEventListener('click', toggleHandler);
        }

        dropdown.addEventListener('mouseenter', function () {
            if (canHoverDropdown(dropdown)) {
                Array.prototype.forEach.call(dropdowns, function (other) {
                    if (other !== dropdown) { setOpen(other, false); }
                });
                setOpen(dropdown, true);
            }
        });

        dropdown.addEventListener('mouseleave', function () {
            if (canHoverDropdown(dropdown)) {
                setOpen(dropdown, false);
            }
        });

        dropdown.addEventListener('focusout', function (e) {
            if (e.relatedTarget && !dropdown.contains(e.relatedTarget)) {
                setOpen(dropdown, false);
            }
        });
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
        Array.prototype.forEach.call(dropdowns, function (dropdown) {
            if (!dropdown.contains(e.target)) { setOpen(dropdown, false); }
        });
        if (siteHeader && siteHeader.classList.contains('nav-open') && !siteHeader.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    // Close on Escape and return focus
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            var activeSearchDialog = document.getElementById('search-dialog');
            if (activeSearchDialog && activeSearchDialog.open) { return; }
            var closedDropdown = false;
            Array.prototype.forEach.call(dropdowns, function (dropdown) {
                // If it's active via JS, close it and return focus
                if (dropdown.classList.contains('active')) {
                    setOpen(dropdown, false);
                    closedDropdown = true;
                    var btn = dropdown.querySelector(TOGGLE_SELECTOR);
                    if (btn) { btn.focus(); }
                }
            });
            if (!closedDropdown && siteHeader && siteHeader.classList.contains('nav-open')) {
                setMenuOpen(false);
                if (menuToggle) { menuToggle.focus(); }
            }
        }
    });

    root.setAttribute('data-js', '');
    } catch (err) {
        root.removeAttribute('data-js');
    }

    // ---- Table of Contents (Scrollspy & Mobile Collapsible) ---------------
    var postToc = document.querySelector('.post-toc');
    if (postToc) {
        var tocDetails = postToc.querySelector('.post-toc-details');
        if (tocDetails && window.matchMedia) {
            var desktopMql = window.matchMedia('(min-width: 80rem)');
            var tocSummary = tocDetails.querySelector('summary');

            var syncTocState = function (isDesktop) {
                if (isDesktop) {
                    tocDetails.setAttribute('open', '');
                } else {
                    tocDetails.removeAttribute('open');
                }
                // On desktop the sidebar is always open: take the summary out of the tab order
                if (tocSummary) {
                    if (isDesktop) {
                        tocSummary.setAttribute('tabindex', '-1');
                    } else {
                        tocSummary.removeAttribute('tabindex');
                    }
                }
            };

            // Enter/Space on a focused summary fires a click; block collapsing on desktop
            if (tocSummary) {
                tocSummary.addEventListener('click', function (e) {
                    if (desktopMql.matches) { e.preventDefault(); }
                });
            }

            // Set initial state based on current viewport width
            syncTocState(desktopMql.matches);

            // Dynamically sync open state when resizing across breakpoints
            var onBreakpointChange = function (e) {
                syncTocState(e.matches);
            };

            if (desktopMql.addEventListener) {
                desktopMql.addEventListener('change', onBreakpointChange);
            } else if (desktopMql.addListener) {
                desktopMql.addListener(onBreakpointChange);
            }
        }

        var tocLinks = postToc.querySelectorAll('nav a');
        var contentHeadings = document.querySelectorAll('.post-content h2, .post-content h3, .post-content h4');

        if (tocLinks.length > 0 && contentHeadings.length > 0 && 'IntersectionObserver' in window) {
            var setActiveTocLink = function (activeId) {
                Array.prototype.forEach.call(tocLinks, function (link) {
                    var href = link.getAttribute('href') || '';
                    var decodedHref = href;
                    try { decodedHref = decodeURIComponent(href); } catch (e) { /* ignore malformed URI */ }
                    var targetHash = '#' + activeId;
                    var isActive = Boolean(activeId) && (href === targetHash || decodedHref === targetHash);
                    link.classList.toggle('active', isActive);
                    if (isActive) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            };

            var intersecting = {};
            var headingObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.target.id) {
                        intersecting[entry.target.id] = entry.isIntersecting;
                    }
                });

                var activeId = '';
                var thresholdY = window.innerHeight * 0.30;

                for (var i = 0; i < contentHeadings.length; i++) {
                    var h = contentHeadings[i];
                    if (h.id && (intersecting[h.id] || h.getBoundingClientRect().top < thresholdY)) {
                        activeId = h.id;
                    }
                }

                setActiveTocLink(activeId);
            }, {
                rootMargin: '0px 0px -70% 0px',
                threshold: 0
            });

            Array.prototype.forEach.call(contentHeadings, function (heading) {
                if (heading.id) {
                    headingObserver.observe(heading);
                }
            });
        }
    }

    // ---- Clipboard Helper -------------------------------------------------
    function copyToClipboard(text, fallbackInput, onSuccess) {
        var fallbackCopy = function () {
            try {
                if (fallbackInput) {
                    fallbackInput.select();
                    fallbackInput.setSelectionRange(0, text.length);
                    if (document.execCommand('copy')) {
                        onSuccess();
                    }
                } else {
                    var activeEl = document.activeElement;
                    var ta = document.createElement('textarea');
                    ta.value = text;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.left = '-9999px';
                    document.body.appendChild(ta);
                    ta.select();
                    if (document.execCommand('copy')) {
                        onSuccess();
                    }
                    document.body.removeChild(ta);
                    if (activeEl && activeEl.focus) {
                        activeEl.focus();
                    }
                }
            } catch (err) { /* ignore */ }
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(onSuccess, fallbackCopy);
        } else {
            fallbackCopy();
        }
    }

    // ---- Copy Page Link ---------------------------------------------------
    var copyContainers = document.querySelectorAll('.share-copy');
    Array.prototype.forEach.call(copyContainers, function (container) {
        var input = container.querySelector('.share-copy-input');
        var btn = container.querySelector('.share-copy-btn');
        var label = container.querySelector('.share-copy-label');
        var status = container.querySelector('.share-copy-status');
        var copyTimer = null;

        if (input) {
            input.addEventListener('click', function () {
                input.select();
            });
        }

        if (btn && input) {
            btn.addEventListener('click', function () {
                var url = input.value;
                var showCopiedFeedback = function () {
                    var copiedText = btn.getAttribute('data-copied-text');
                    btn.classList.add('copied');
                    if (label && copiedText) {
                        label.textContent = copiedText;
                    }
                    if (status && copiedText) {
                        status.textContent = copiedText;
                    }
                    if (copyTimer) { clearTimeout(copyTimer); }
                    copyTimer = setTimeout(function () {
                        btn.classList.remove('copied');
                        if (label) {
                            var copyText = btn.getAttribute('data-copy-text');
                            if (copyText) { label.textContent = copyText; }
                        }
                        if (status) {
                            status.textContent = '';
                        }
                    }, 2000);
                };

                copyToClipboard(url, input, showCopiedFeedback);
            });
        }
    });

    // ---- Code Block Copy Buttons ------------------------------------------
    var mainEl = document.getElementById('main-content');
    var codeCopyText = mainEl ? mainEl.getAttribute('data-copy-code') : '';
    var codeCopiedText = mainEl ? mainEl.getAttribute('data-code-copied') : '';
    if (mainEl && codeCopyText && codeCopiedText) {
        var codeTargets = [];
        Array.prototype.forEach.call(mainEl.querySelectorAll('.highlight'), function (el) {
            codeTargets.push(el);
        });
        Array.prototype.forEach.call(mainEl.querySelectorAll('.post-content pre, .list-content pre'), function (pre) {
            if (pre.closest('.highlight')) { return; }
            var wrapper = document.createElement('div');
            wrapper.className = 'code-block';
            pre.parentNode.insertBefore(wrapper, pre);
            wrapper.appendChild(pre);
            codeTargets.push(wrapper);
        });

        if (codeTargets.length > 0) {
            var codeStatus = document.createElement('span');
            codeStatus.className = 'visually-hidden';
            codeStatus.setAttribute('role', 'status');
            codeStatus.setAttribute('aria-live', 'polite');
            mainEl.appendChild(codeStatus);
            var codeStatusTimer = null;

            Array.prototype.forEach.call(codeTargets, function (container) {
                var codeNodes = container.querySelectorAll('pre code');
                var codeEl = codeNodes.length > 0 ? codeNodes[codeNodes.length - 1] : container.querySelector('pre');
                if (!codeEl) { return; }

                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'code-copy-btn';
                btn.textContent = codeCopyText;
                var timer = null;

                btn.addEventListener('click', function () {
                    var clone = codeEl.cloneNode(true);
                    Array.prototype.forEach.call(clone.querySelectorAll('.ln'), function (ln) {
                        ln.parentNode.removeChild(ln);
                    });
                    var text = (clone.textContent || '').replace(/\n$/, '');

                    copyToClipboard(text, null, function () {
                        btn.classList.add('copied');
                        btn.textContent = codeCopiedText;
                        codeStatus.textContent = '';
                        codeStatus.textContent = codeCopiedText;
                        if (timer) { clearTimeout(timer); }
                        timer = setTimeout(function () {
                            btn.classList.remove('copied');
                            btn.textContent = codeCopyText;
                        }, 2000);
                        if (codeStatusTimer) { clearTimeout(codeStatusTimer); }
                        codeStatusTimer = setTimeout(function () {
                            codeStatus.textContent = '';
                        }, 2000);
                    });
                });

                container.appendChild(btn);
            });
        }
    }

    // ---- Back to Top ------------------------------------------------------
    var backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        var scrollTicking = false;
        var updateBackToTop = function () {
            backToTop.classList.toggle('visible', window.scrollY > 300);
            scrollTicking = false;
        };

        window.addEventListener('scroll', function () {
            if (!scrollTicking) {
                window.requestAnimationFrame(updateBackToTop);
                scrollTicking = true;
            }
        }, { passive: true });

        updateBackToTop();

        backToTop.addEventListener('click', function () {
            var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? 'auto' : 'smooth'
            });
            backToTop.blur();
        });
    }

    // ---- Responsive Data Tables (focusable region only when overflowing) ---
    var tableWraps = document.querySelectorAll('.table-wrap[data-region-label]');
    if (tableWraps.length > 0) {
        var syncTableRegions = function () {
            var overflowing = [];
            Array.prototype.forEach.call(tableWraps, function (wrap) {
                if (wrap.scrollWidth > wrap.clientWidth + 1) {
                    overflowing.push(wrap);
                } else {
                    wrap.removeAttribute('tabindex');
                    wrap.removeAttribute('role');
                    wrap.removeAttribute('aria-label');
                }
            });
            var multi = overflowing.length > 1;
            overflowing.forEach(function (wrap, idx) {
                var baseLabel = wrap.getAttribute('data-region-label') || '';
                wrap.setAttribute('tabindex', '0');
                wrap.setAttribute('role', 'region');
                if (baseLabel) {
                    wrap.setAttribute('aria-label', multi ? (baseLabel + ' ' + (idx + 1)) : baseLabel);
                }
            });
        };

        syncTableRegions();

        if ('ResizeObserver' in window) {
            var tableRo = new ResizeObserver(syncTableRegions);
            Array.prototype.forEach.call(tableWraps, function (wrap) {
                tableRo.observe(wrap);
            });
        } else {
            window.addEventListener('resize', syncTableRegions, { passive: true });
        }
    }

    // ---- Click-to-load video embeds (youtube / vimeo shortcodes) -----------
    // The provider's player is only requested after the visitor clicks.
    // Without JS the link simply opens the video on the provider's site.
    Array.prototype.forEach.call(document.querySelectorAll('.embed-consent-link[data-embed-src]'), function (link) {
        link.setAttribute('role', 'button');
        link.addEventListener('keydown', function (event) {
            if (event.key === ' ') {
                event.preventDefault();
                link.click();
            }
        });
        link.addEventListener('click', function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1) { return; }
            event.preventDefault();
            var iframe = document.createElement('iframe');
            iframe.src = link.getAttribute('data-embed-src');
            iframe.title = link.getAttribute('data-embed-title') || '';
            iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share');
            iframe.setAttribute('allowfullscreen', '');
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            link.parentNode.replaceChild(iframe, link);
            iframe.focus();
        });
    });

    // ---- Native Search Modal (Hugo site.SearchClient) --------------------
    var searchDialog = document.getElementById('search-dialog');
    var searchToggle = document.getElementById('search-toggle');
    var searchInput = document.getElementById('search-input');
    var searchClear = document.getElementById('search-clear');
    var searchClose = document.getElementById('search-close');
    var searchStatus = document.getElementById('search-status');
    var searchResults = document.getElementById('search-results');

    if (searchDialog && searchInput && searchStatus && searchResults) {
        var clientUrl = searchDialog.getAttribute('data-search-client');
        var PAGE_SIZE = 12;
        var MAX_FRAGMENTS_PER_PAGE = 4;
        var clientPromise = null;
        var clientReady = false;
        var searchSeq = 0;
        var debounceTimer = null;
        var lastFocused = null;
        var selectedIndex = -1;
        var currentQuery = '';
        var loadedCount = 0;
        var totalCount = 0;
        var backdropPointerDown = false;

        if (searchToggle) {
            var plat = (navigator.platform || navigator.userAgent || '');
            if (/Mac|iPhone|iPad|iPod/i.test(plat)) {
                var shortcutTitle = searchToggle.getAttribute('title');
                if (shortcutTitle) {
                    searchToggle.setAttribute('title', shortcutTitle.replace('Ctrl+K', '\u2318K'));
                }
            }
        }

        function strAttr(name, fallback) {
            return searchDialog.getAttribute(name) || fallback || '';
        }

        function setStatus(text, isError) {
            searchStatus.textContent = text;
            searchStatus.classList.toggle('is-error', Boolean(isError));
        }

        function foldWithMap(str) {
            var folded = '';
            var starts = [];
            var ends = [];
            for (var i = 0; i < str.length; ) {
                var cp = str.codePointAt(i);
                var len = cp > 0xFFFF ? 2 : 1;
                var ch = str.slice(i, i + len);
                var norm = ch.toLowerCase();
                if (norm.normalize) {
                    norm = norm.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                }
                norm = norm.replace(/\u0131/g, 'i');
                for (var j = 0; j < norm.length; j++) {
                    folded += norm[j];
                    starts.push(i);
                    ends.push(i + len);
                }
                i += len;
            }
            return { folded: folded, starts: starts, ends: ends };
        }

        function parseHighlightTerms(query) {
            var raw = foldWithMap(query).folded.replace(/["']/g, ' ');
            var parts = raw.split(/\s+/);
            var seen = {};
            var out = [];
            for (var i = 0; i < parts.length; i++) {
                var w = parts[i].replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
                if (w.length >= 2 && !seen[w]) {
                    seen[w] = true;
                    out.push(w);
                }
            }
            out.sort(function (a, b) { return b.length - a.length; });
            return out;
        }

        function appendHighlighted(parent, text, terms) {
            if (!text) { return; }
            if (!terms || terms.length === 0) {
                parent.appendChild(document.createTextNode(text));
                return;
            }
            var mapped = foldWithMap(text);
            var folded = mapped.folded;
            var ranges = [];
            var pos = 0;
            while (pos < folded.length) {
                var bestTermLen = 0;
                for (var t = 0; t < terms.length; t++) {
                    var term = terms[t];
                    if (folded.startsWith(term, pos)) {
                        bestTermLen = term.length;
                        break;
                    }
                }
                if (bestTermLen > 0) {
                    var origStart = mapped.starts[pos];
                    var origEnd = mapped.ends[pos + bestTermLen - 1];
                    if (ranges.length > 0 && origStart <= ranges[ranges.length - 1][1]) {
                        if (origEnd > ranges[ranges.length - 1][1]) {
                            ranges[ranges.length - 1][1] = origEnd;
                        }
                    } else {
                        ranges.push([origStart, origEnd]);
                    }
                    pos += bestTermLen;
                } else {
                    pos++;
                }
            }

            var cursor = 0;
            for (var r = 0; r < ranges.length; r++) {
                var rs = ranges[r][0];
                var re = ranges[r][1];
                if (rs > cursor) {
                    parent.appendChild(document.createTextNode(text.slice(cursor, rs)));
                }
                var mark = document.createElement('mark');
                mark.appendChild(document.createTextNode(text.slice(rs, re)));
                parent.appendChild(mark);
                cursor = re;
            }
            if (cursor < text.length) {
                parent.appendChild(document.createTextNode(text.slice(cursor)));
            }
        }

        function ensureClient() {
            if (!clientPromise) {
                clientPromise = import(clientUrl).then(function (mod) {
                    var client = mod.createSearch();
                    return client.init().then(function () {
                        clientReady = true;
                        return client;
                    });
                }).catch(function (err) {
                    clientPromise = null;
                    clientReady = false;
                    throw err;
                });
            }
            return clientPromise;
        }

        function getItemLinks() {
            return searchResults.querySelectorAll('.search-item-link');
        }

        function setSelected(nextIndex) {
            var links = getItemLinks();
            Array.prototype.forEach.call(links, function (el, idx) {
                el.classList.toggle('is-selected', idx === nextIndex);
            });
            selectedIndex = nextIndex;
            if (nextIndex >= 0 && links[nextIndex]) {
                links[nextIndex].scrollIntoView({ block: 'nearest' });
            }
        }

        function createGroupElement(group, terms) {
            var hits = group.hits || [];
            var pageHit = null;
            var fragHits = [];
            for (var i = 0; i < hits.length; i++) {
                if (!hits[i].anchor) {
                    if (!pageHit) { pageHit = hits[i]; }
                } else if (fragHits.length < MAX_FRAGMENTS_PER_PAGE) {
                    fragHits.push(hits[i]);
                }
            }

            var article = document.createElement('article');
            article.className = 'search-group';

            var pageLink = document.createElement('a');
            pageLink.className = 'search-page-link search-item-link';
            pageLink.href = group.url;

            var titleEl = document.createElement('span');
            titleEl.className = 'search-page-title';
            var pageTitle = pageHit ? pageHit.title : (group.hierarchy && group.hierarchy.length ? group.hierarchy[group.hierarchy.length - 1] : group.url);
            appendHighlighted(titleEl, pageTitle, terms);
            pageLink.appendChild(titleEl);

            if (pageHit && pageHit.snippet) {
                var pageSnip = document.createElement('span');
                pageSnip.className = 'search-snippet';
                appendHighlighted(pageSnip, pageHit.snippet, terms);
                pageLink.appendChild(pageSnip);
            }

            article.appendChild(pageLink);

            if (fragHits.length > 0) {
                var fragList = document.createElement('ul');
                fragList.className = 'search-fragments';
                for (var f = 0; f < fragHits.length; f++) {
                    var hit = fragHits[f];
                    var li = document.createElement('li');
                    var fragLink = document.createElement('a');
                    fragLink.className = 'search-fragment-link search-item-link';
                    fragLink.href = hit.url;

                    var fragTitle = document.createElement('span');
                    fragTitle.className = 'search-fragment-title';
                    var headingLabel = (hit.localCrumbs && hit.localCrumbs.length > 1) ? hit.localCrumbs.join(' \u203a ') : hit.title;
                    appendHighlighted(fragTitle, headingLabel, terms);
                    fragLink.appendChild(fragTitle);

                    if (hit.snippet) {
                        var fragSnip = document.createElement('span');
                        fragSnip.className = 'search-snippet';
                        appendHighlighted(fragSnip, hit.snippet, terms);
                        fragLink.appendChild(fragSnip);
                    }

                    li.appendChild(fragLink);
                    fragList.appendChild(li);
                }
                article.appendChild(fragList);
            }

            return article;
        }

        function appendLoadMoreButton() {
            if (loadedCount >= totalCount) { return; }
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'search-load-more';
            btn.textContent = strAttr('data-load-more', 'Show more results');
            btn.addEventListener('click', function () {
                btn.disabled = true;
                var seq = searchSeq;
                var query = currentQuery;
                var offset = loadedCount;
                ensureClient().then(function (client) {
                    return client.search(query, { limit: PAGE_SIZE, offset: offset, groupByPage: true });
                }).then(function (res) {
                    if (seq !== searchSeq) { return; }
                    if (btn.parentNode) { btn.parentNode.removeChild(btn); }
                    var terms = parseHighlightTerms(query);
                    var groups = res.results || [];
                    for (var i = 0; i < groups.length; i++) {
                        searchResults.appendChild(createGroupElement(groups[i], terms));
                    }
                    loadedCount += groups.length;
                    appendLoadMoreButton();
                }).catch(function () {
                    if (seq !== searchSeq) { return; }
                    btn.disabled = false;
                    setStatus(strAttr('data-error', 'Could not load the search index.'), true);
                });
            });
            searchResults.appendChild(btn);
        }

        function showEmptyState() {
            searchSeq++;
            currentQuery = '';
            loadedCount = 0;
            totalCount = 0;
            selectedIndex = -1;
            searchResults.textContent = '';
            if (searchClear) { searchClear.hidden = true; }
            setStatus(strAttr('data-empty', 'Type a word or phrase to search.'), false);
        }

        function runSearch(query) {
            var trimmed = query.trim();
            if (searchClear) { searchClear.hidden = !query.length; }
            if (!trimmed) {
                showEmptyState();
                return;
            }

            var seq = ++searchSeq;
            currentQuery = trimmed;
            if (!clientReady) {
                setStatus(strAttr('data-loading', 'Loading search index\u2026'), false);
            }

            ensureClient().then(function (client) {
                if (seq !== searchSeq) { return; }
                return client.search(trimmed, { limit: PAGE_SIZE, offset: 0, groupByPage: true });
            }).then(function (res) {
                if (!res || seq !== searchSeq) { return; }
                searchResults.textContent = '';
                selectedIndex = -1;
                totalCount = res.total || 0;
                var groups = res.results || [];
                loadedCount = groups.length;

                if (totalCount === 0 || groups.length === 0) {
                    setStatus(strAttr('data-no-results', 'No results found.'), false);
                    return;
                }

                var statusMsg = totalCount === 1
                    ? strAttr('data-results-one', '1 result')
                    : strAttr('data-results-other', '{count} results').replace('{count}', String(totalCount));
                setStatus(statusMsg, false);

                var terms = parseHighlightTerms(trimmed);
                for (var i = 0; i < groups.length; i++) {
                    searchResults.appendChild(createGroupElement(groups[i], terms));
                }
                appendLoadMoreButton();
            }).catch(function () {
                if (seq !== searchSeq) { return; }
                searchResults.textContent = '';
                setStatus(strAttr('data-error', 'Could not load the search index.'), true);
            });
        }

        function openSearch() {
            if (searchDialog.open) { return; }
            lastFocused = document.activeElement;
            Array.prototype.forEach.call(document.querySelectorAll('.lang-selector.active, .theme-selector.active, .has-dropdown.active'), function (dd) {
                dd.classList.remove('active');
                var btn = dd.querySelector('.lang-btn, .theme-btn, .dropdown-toggle');
                if (btn) { btn.setAttribute('aria-expanded', 'false'); }
            });
            var headerEl = document.querySelector('.site-header');
            var menuBtn = document.getElementById('menu-toggle');
            if (headerEl && headerEl.classList.contains('nav-open')) {
                headerEl.classList.remove('nav-open');
                if (menuBtn) { menuBtn.setAttribute('aria-expanded', 'false'); }
            }

            if (typeof searchDialog.showModal === 'function') {
                searchDialog.showModal();
            } else {
                searchDialog.setAttribute('open', '');
            }
            if (!searchInput.value.trim()) {
                showEmptyState();
                searchInput.focus();
                ensureClient().then(function () {
                    if (searchDialog.open && !searchInput.value.trim()) {
                        setStatus(strAttr('data-empty', 'Type a word or phrase to search.'), false);
                    }
                }).catch(function () {
                    if (searchDialog.open) {
                        setStatus(strAttr('data-error', 'Could not load the search index.'), true);
                    }
                });
            } else {
                searchInput.focus();
                searchInput.select();
                if (searchStatus.classList.contains('is-error')) {
                    runSearch(searchInput.value);
                }
            }
        }

        function closeSearch() {
            if (searchDialog.open) {
                if (typeof searchDialog.close === 'function') {
                    searchDialog.close();
                } else {
                    searchDialog.removeAttribute('open');
                }
            }
        }

        if (searchToggle) {
            searchToggle.addEventListener('click', function () {
                openSearch();
            });
        }

        if (searchClose) {
            searchClose.addEventListener('click', closeSearch);
        }

        if (searchClear) {
            searchClear.addEventListener('click', function () {
                searchInput.value = '';
                showEmptyState();
                searchInput.focus();
            });
        }

        searchDialog.addEventListener('mousedown', function (e) {
            backdropPointerDown = (e.target === searchDialog);
        });

        searchDialog.addEventListener('click', function (e) {
            var wasBackdrop = backdropPointerDown;
            backdropPointerDown = false;
            if (e.target === searchDialog && wasBackdrop) {
                closeSearch();
            }
        });

        searchResults.addEventListener('click', function (e) {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) { return; }
            var link = e.target && e.target.closest ? e.target.closest('a.search-item-link') : null;
            if (link) {
                closeSearch();
            }
        });

        searchDialog.addEventListener('close', function () {
            if (lastFocused && lastFocused.isConnected && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            } else if (searchToggle) {
                searchToggle.focus();
            }
            lastFocused = null;
        });

        searchInput.addEventListener('input', function () {
            if (debounceTimer) { clearTimeout(debounceTimer); }
            var val = searchInput.value;
            if (searchClear) { searchClear.hidden = !val.length; }
            if (!val.trim()) {
                showEmptyState();
                return;
            }
            debounceTimer = setTimeout(function () {
                runSearch(val);
            }, 150);
        });

        searchDialog.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                var links = getItemLinks();
                if (!links.length) { return; }
                e.preventDefault();
                var next;
                if (e.key === 'ArrowDown') {
                    next = selectedIndex < 0 ? 0 : (selectedIndex + 1) % links.length;
                } else {
                    next = selectedIndex <= 0 ? links.length - 1 : selectedIndex - 1;
                }
                setSelected(next);
            } else if (e.key === 'Enter' && document.activeElement === searchInput) {
                var linksForEnter = getItemLinks();
                if (!linksForEnter.length) { return; }
                var target = (selectedIndex >= 0 && linksForEnter[selectedIndex]) ? linksForEnter[selectedIndex] : linksForEnter[0];
                if (target) {
                    e.preventDefault();
                    closeSearch();
                    window.location.href = target.href;
                }
            }
        });

        document.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (searchDialog.open) {
                    closeSearch();
                } else {
                    openSearch();
                }
            } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && !searchDialog.open) {
                var active = document.activeElement;
                var tag = active ? active.tagName : '';
                if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (active && active.isContentEditable)) {
                    return;
                }
                e.preventDefault();
                openSearch();
            }
        });
    }
})();

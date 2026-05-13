// ==UserScript==
// @name         WOS - Title & Abstract Copy
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Adds a one-click button to copy the title and abstract on Web of Science article pages
// @author       MustafaKaramn
// @match        https://www.webofscience.com/wos/woscc/full-record/WOS:*
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    function copyToClipboard(text) {
        try { GM_setClipboard(text); return; } catch (e) {}
        try { navigator.clipboard.writeText(text); return; } catch (e) {}
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
    }

    function createButton() {
        const btn = document.createElement('button');
        btn.id = 'wos-copy-btn';
        btn.textContent = '📋 Copy';
        btn.title = 'Copy title and abstract to clipboard';
        btn.style.cssText = `
            position: fixed !important;
            top: 16px !important;
            right: 20px !important;
            z-index: 2147483647 !important;
            padding: 8px 16px !important;
            background: #1a73e8 !important;
            color: #fff !important;
            border: none !important;
            border-radius: 6px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            box-shadow: 0 2px 8px rgba(0,0,0,0.35) !important;
            font-family: sans-serif !important;
            line-height: 1.4 !important;
        `;

        btn.addEventListener('mouseenter', () => btn.style.setProperty('background', '#1558b0', 'important'));
        btn.addEventListener('mouseleave', () => btn.style.setProperty('background', '#1a73e8', 'important'));

        btn.addEventListener('click', () => {
            const titleEl    = document.querySelector('[data-ta="FullRTa-fullRecordtitle-0"]') || document.querySelector('#FullRTa-fullRecordtitle-0');
            const abstractEl = document.querySelector('[data-ta="FullRTa-abstract-basic"]')    || document.querySelector('#FullRTa-abstract-basic');

            const title    = titleEl    ? titleEl.innerText.trim()    : '';
            const abstract = abstractEl ? abstractEl.innerText.trim() : '';

            if (!title && !abstract) {
                btn.textContent = '❌ Not found';
                btn.style.setProperty('background', '#c0392b', 'important');
                setTimeout(() => { btn.textContent = '📋 Copy'; btn.style.setProperty('background', '#1a73e8', 'important'); }, 2500);
                return;
            }

            copyToClipboard([title, abstract].filter(Boolean).join('\n\n'));
            btn.textContent = '✅ Copied!';
            btn.style.setProperty('background', '#2e7d32', 'important');
            setTimeout(() => { btn.textContent = '📋 Copy'; btn.style.setProperty('background', '#1a73e8', 'important'); }, 2500);
        });

        return btn;
    }

    // Every 800ms: if on a full-record page and the button is missing, re-add it
    setInterval(() => {
        if (!window.location.href.includes('full-record')) return;
        if (!document.getElementById('wos-copy-btn')) {
            document.body.appendChild(createButton());
        }
    }, 800);

})();

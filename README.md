# WOS Title & Abstract Copy

A lightweight Tampermonkey userscript that adds a one-click **Copy** button to every Web of Science article page, instantly copying the title and abstract to your clipboard.

---

## The Problem

When reviewing a large batch of papers on Web of Science, you often need to collect titles and abstracts across dozens of open tabs. Manually selecting and copying text from each page is slow and repetitive.

## The Solution

This script places a persistent **📋 Copy** button in the top-right corner of every WOS full-record page. One click copies the title and abstract (separated by a blank line) — ready to paste anywhere.

---

## Installation

### 1. Install Tampermonkey

Install the Tampermonkey extension for your browser:

- [Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

### 2. Install the Script

1. Click the Tampermonkey icon in your browser toolbar
2. Select **"Create a new script"**
3. Delete all placeholder content in the editor
4. Paste the contents of [`wos-copy-button.user.js`](./wos-copy-button.user.js)
5. Press `Ctrl+S` (or `Cmd+S`) to save

### 3. Grant Permissions

Make sure Tampermonkey has permission to run on Web of Science:

1. Navigate to any WOS article page
2. Click the Tampermonkey icon
3. If you see a warning about site access, click **"Always allow on this domain"**

---

## Usage

1. Open any Web of Science article page  
   *(URL pattern: `https://www.webofscience.com/wos/woscc/full-record/WOS:*`)*
2. Wait 1–2 seconds for the page to load
3. Click the **📋 Copy** button in the top-right corner
4. Paste anywhere — you'll get:

```
Article Title Here

Abstract text goes here. The full paragraph is included exactly
as it appears on the page.
```

### Button States

| State | Meaning |
|---|---|
| 📋 Copy | Ready |
| ✅ Copied! | Successfully copied to clipboard |
| ❌ Not found | Title/abstract elements not detected on this page |

---

## How It Works

Web of Science is an Angular single-page application, which means the DOM is dynamically rendered and can be re-rendered at any time. The script uses a lightweight polling loop (every 800ms) to ensure the button is always present on full-record pages — if Angular removes it during a re-render, it gets re-added automatically.

Clipboard copying uses three fallback methods in order:
1. `GM_setClipboard` (Tampermonkey native)
2. `navigator.clipboard.writeText` (modern browser API)
3. `document.execCommand('copy')` (legacy fallback)

---

## License

MIT
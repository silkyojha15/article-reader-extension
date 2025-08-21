# Article Reader (Text-to-Speech)

A Chrome extension that extracts the main text from any webpage and reads it aloud.

## ✨ Features
- Extracts article text (prioritizes `<article>`, `<main>`, then paragraphs)
- Cleans common boilerplate text
- Reads aloud with Play / Pause / Resume / Stop controls
- Voice and speed selection

## 📦 Install (Developer Mode)
1. Download/clone this repo.
2. Open Chrome → `chrome://extensions/`
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked** and select this folder.
5. Pin the extension (puzzle icon → pin).

## ▶ How to Use
1. Open any article page.
2. Click the extension icon.
3. Click **Get Text**.
4. Optionally choose a **voice** and **speed**.
5. Click **Play**.

## 🗂 Project Structure

- manifest.json
- popup.html
- popup.js
- content.js
- README.md
- PRIVACY.md
- LICENSE

## 🔐 Permissions
| Permission  | Why it’s needed |
|-------------|------------------|
| `activeTab` | Lets the popup talk to the current tab and request text. |
| `scripting` | Used by MV3 for messaging/injection patterns. |
| Content script | Injects `content.js` to read text from the page. |

## 🧠 How it works (short)
- `content.js` extracts text from `<article>`, `<main>`, or falls back to paragraphs/body.
- `popup.js` asks `content.js` for text, **cleans it**, and uses the Web Speech API to read it aloud.

## 🧪 Tested On
Chrome **Version 139.0.7258.128 ** on **WINDOWS 10**.

## 🐞 Troubleshooting
- **Nothing is extracted**: Some sites block content scripts; try another page.
- **Weird symbols**: We clean most; adjust `cleanText()` in `popup.js` if needed.
- **No voices shown**: Wait a moment—voices load asynchronously.

## 📄 License
MIT — see `LICENSE`.


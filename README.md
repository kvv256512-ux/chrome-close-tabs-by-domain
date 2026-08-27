# Close Other Tabs by Active Domain 🚀

A lightweight, privacy-focused Chrome Extension (Manifest V3) that closes all other open tabs matching the domain of your currently active tab with a single click.

![Extension Icon](icon128.png)

## ✨ Features

- **⚡ 1-Click Action:** Instantly declutters your browser by closing redundant tabs from the same website.
- **🔒 Privacy First:** 100% local execution, zero analytics, zero external network requests.
- **📌 Pinned Tab Protection:** Never accidentally closes your pinned tabs.
- **🌐 Cross-Window Support:** Closes matching tabs across all browser windows.
- **⚡ Manifest V3 Native:** Built using modern asynchronous service workers.

---

## 📥 Installation

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/chrome-close-tabs-by-domain.git
   ```
2. Open Google Chrome (or any Chromium browser like Brave, Edge, Opera, Vivaldi).
3. Navigate to `chrome://extensions/`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** (*Загрузить распакованное расширение*).
6. Select the folder containing these files.

---

## 📂 Project Structure

```
├── manifest.json   # Chrome Extension configuration (MV3)
├── background.js   # Service worker handling tab queries and closure
├── icon16.png      # 16x16 toolbar icon
├── icon32.png      # 32x32 HiDPI icon
├── icon48.png      # 48x48 extensions management icon
├── icon128.png     # 128x128 store/display icon
├── README.md       # Project documentation
└── LICENSE         # MIT License
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

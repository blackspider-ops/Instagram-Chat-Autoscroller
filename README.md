# Instagram Chat Auto-Scroller 🔄

A Chrome Manifest V3 extension that automatically scrolls Instagram chat messages up or down, with smart manual override detection.

![Extension Icon](icon128.png)

## ✨ Features

- **Bidirectional Scrolling**: Choose to scroll up (load older messages) or down (stay at newest)
- **Adjustable Speed**: Control scroll speed with slider or manual input (1ms - unlimited)
- **Smart Manual Override**: Automatically disables when you manually scroll in the opposite direction twice (with audio beep)
- **Toggleable**: Easy on/off switch via popup
- **Tab Management**: Clicking the extension automatically opens or focuses Instagram Direct inbox
- **Auto Chat Detection**: Automatically works when switching between different chats
- **Persistent Settings**: Remembers your preferences across sessions
- **Audio Feedback**: Plays a beep sound when auto-scroll is disabled by manual scrolling

## 📦 Installation

### From Source

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right corner)
4. Click **Load unpacked**
5. Select the extension folder

## 🚀 Usage

1. Click the extension icon in your Chrome toolbar
2. The extension will automatically open Instagram Direct inbox (or focus if already open)
3. Toggle auto-scroll on/off using the switch
4. Select scroll direction:
   - **Up ↑**: Scrolls to top (loads older messages)
   - **Down ↓**: Scrolls to bottom (stays at newest messages)
5. Adjust scroll speed:
   - Use the **slider** for quick adjustments (100-2000ms)
   - Or enter **exact milliseconds** in the input field (any value ≥1ms)
   - **Lower values = Faster scrolling** (e.g., 50ms is very fast, 2000ms is very slow)
6. Manual override: Scroll twice in the opposite direction within 3 seconds to auto-disable (you'll hear a beep)

## 🎯 How It Works

- The extension monitors Instagram chat containers for new messages
- Automatically scrolls in your chosen direction at your selected speed interval
- Detects manual scrolling and disables if you scroll opposite direction twice within 3 seconds
- Plays an audio beep when auto-disabled by manual scrolling
- Automatically detects when you switch to a different chat and continues working
- Works seamlessly with Instagram's dynamic chat interface
- Speed adjustments take effect immediately without needing to toggle off/on

## 🛠️ Technical Details

- **Manifest Version**: 3
- **Permissions**: `storage`, `activeTab`, `tabs`
- **Content Script**: Runs on `*.instagram.com/*`
- **Storage**: Uses `chrome.storage.sync` for cross-device settings

## 📁 Project Structure

```
instagram-chat-autoscroller/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic and tab management
├── content.js            # Main auto-scroll functionality
├── icon16.png            # 16x16 icon
├── icon48.png            # 48x48 icon
├── icon128.png           # 128x128 icon
├── README.md             # This file
└── LICENSE               # MIT License
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use and modify as needed.

## ⚠️ Disclaimer

This extension is not affiliated with, endorsed by, or connected to Instagram or Meta Platforms, Inc. Use at your own discretion.

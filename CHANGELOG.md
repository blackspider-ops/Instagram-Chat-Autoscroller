# Changelog

All notable changes to Instagram Chat Auto-Scroller will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-03

### Added
- Initial release of Instagram Chat Auto-Scroller
- Auto-scroll functionality for Instagram Direct messages
- Bidirectional scrolling (up/down)
- Toggleable on/off switch via popup
- Smart manual override detection (disables after 2 opposite scrolls within 3 seconds)
- Adjustable scroll speed with dual controls:
  - Slider for quick adjustments (100-2000ms)
  - Manual input field for precise values (1ms - unlimited)
- Audio beep notification when auto-scroll is disabled by manual scrolling
- Automatic chat switching detection (works seamlessly when changing conversations)
- Automatic tab management (opens/focuses Instagram Direct inbox)
- Persistent settings across browser sessions
- Instagram gradient themed icons (16x16, 48x48, 128x128)
- Chrome Manifest V3 compliance

### Features
- **Auto-Scroll**: Automatically scrolls chat in chosen direction with incremental scrolling
- **Direction Control**: Choose between scrolling up (older messages) or down (newest messages)
- **Speed Control**: 
  - Slider: 100ms (Very Fast) to 2000ms (Very Slow)
  - Manual input: Any value from 1ms to unlimited
  - Lower values = faster scrolling
- **Manual Override**: 
  - Automatically disables when user manually scrolls opposite direction twice within 3 seconds
  - Plays audio beep on auto-disable
  - Only counts user-initiated scrolls (not programmatic)
- **Smart Chat Detection**:
  - Automatically detects when switching to different chats
  - Continues working without needing page refresh
  - Resets manual scroll counter on chat switch
- **Smart Tab Handling**: 
  - Opens Instagram Direct inbox if not open
  - Focuses existing Instagram Direct tab instead of creating duplicates
  - Navigates to Direct inbox if on Instagram but not in messages
- **Settings Persistence**: All preferences saved using chrome.storage.sync

### Technical Details
- Manifest Version: 3
- Permissions: storage, activeTab, tabs
- Content script runs on all Instagram pages
- Uses MutationObserver for real-time message and chat detection
- Scroll detection with 100px threshold and event.isTrusted validation
- Web Audio API for beep notification (800Hz sine wave)
- Incremental scrolling algorithm for noticeable speed differences

### Known Issues
- None reported

---

## Future Considerations

### Potential Features
- Custom scroll speed presets (save favorite speeds)
- Per-chat settings (different speeds for different conversations)
- Keyboard shortcuts (toggle with hotkey)
- Dark mode for popup
- Statistics (messages scrolled, time saved)
- Export/import settings
- Pause on hover (stop scrolling when mouse over chat)
- Custom beep sounds or volume control
- Visual indicator on page showing active status

### Improvements
- Enhanced chat container detection for Instagram UI updates
- Reduced memory footprint
- Better performance optimization

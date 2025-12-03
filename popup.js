const toggle = document.getElementById('toggleScroll');
const status = document.getElementById('status');
const direction = document.getElementById('direction');
const speed = document.getElementById('speed');
const speedValue = document.getElementById('speedValue');
const speedInput = document.getElementById('speedInput');

chrome.storage.sync.get(['autoScrollEnabled', 'scrollDirection', 'scrollSpeed'], (result) => {
  const enabled = result.autoScrollEnabled !== false;
  const speedMs = result.scrollSpeed || 500;
  toggle.checked = enabled;
  direction.value = result.scrollDirection || 'up';
  speed.value = msToSlider(speedMs);
  speedInput.value = speedMs;
  updateStatus(enabled);
  updateSpeedLabel(speedMs);
});

function msToSlider(ms) {
  return Math.round((2000 - ms) / 100);
}

function sliderToMs(value) {
  return 2000 - (value * 100);
}

function updateSpeedControls(speedMs) {
  speed.value = msToSlider(speedMs);
  speedInput.value = speedMs;
  updateSpeedLabel(speedMs);
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'scrollDisabled') {
    toggle.checked = false;
    updateStatus(false);
  }
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ autoScrollEnabled: enabled }, () => {
    updateStatus(enabled);
    if (enabled) {
      chrome.storage.sync.get(['scrollDirection', 'scrollSpeed'], (result) => {
        sendMessageToInstagram({ 
          action: 'toggleScroll', 
          enabled,
          direction: result.scrollDirection || 'up',
          speed: result.scrollSpeed || 500
        });
      });
    } else {
      sendMessageToInstagram({ action: 'toggleScroll', enabled });
    }
  });
});

direction.addEventListener('change', () => {
  const dir = direction.value;
  chrome.storage.sync.set({ scrollDirection: dir }, () => {
    sendMessageToInstagram({ action: 'setDirection', direction: dir });
  });
});

speed.addEventListener('input', () => {
  const sliderValue = parseInt(speed.value);
  const speedMs = sliderToMs(sliderValue);
  speedInput.value = speedMs;
  updateSpeedLabel(speedMs);
  chrome.storage.sync.set({ scrollSpeed: speedMs }, () => {
    sendMessageToInstagram({ action: 'setSpeed', speed: speedMs });
  });
});

speedInput.addEventListener('input', () => {
  let speedMs = parseInt(speedInput.value);
  if (isNaN(speedMs) || speedMs < 1) speedMs = 1;
  speedInput.value = speedMs;
  if (speedMs >= 100 && speedMs <= 2000) {
    speed.value = msToSlider(speedMs);
  }
  updateSpeedLabel(speedMs);
  chrome.storage.sync.set({ scrollSpeed: speedMs }, () => {
    sendMessageToInstagram({ action: 'setSpeed', speed: speedMs });
  });
});

function updateSpeedLabel(ms) {
  if (ms <= 200) speedValue.textContent = 'Very Fast';
  else if (ms <= 400) speedValue.textContent = 'Fast';
  else if (ms <= 700) speedValue.textContent = 'Normal';
  else if (ms <= 1200) speedValue.textContent = 'Slow';
  else speedValue.textContent = 'Very Slow';
}

function sendMessageToInstagram(message) {
  chrome.tabs.query({ url: '*://*.instagram.com/*' }, (tabs) => {
    if (tabs.length > 0) {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, message).catch(() => {});
      });
    }
  });
}

function updateStatus(enabled) {
  status.textContent = enabled ? 'Active' : 'Inactive';
  status.style.color = enabled ? '#0095f6' : '#666';
}

chrome.tabs.query({ url: '*://*.instagram.com/direct/*' }, (tabs) => {
  if (tabs.length > 0) {
    chrome.tabs.update(tabs[0].id, { active: true });
    chrome.windows.update(tabs[0].windowId, { focused: true });
  } else {
    chrome.tabs.query({ url: '*://*.instagram.com/*' }, (instaTabs) => {
      if (instaTabs.length > 0) {
        chrome.tabs.update(instaTabs[0].id, { 
          url: 'https://www.instagram.com/direct/inbox/',
          active: true 
        });
        chrome.windows.update(instaTabs[0].windowId, { focused: true });
      } else {
        chrome.tabs.create({ url: 'https://www.instagram.com/direct/inbox/' });
      }
    });
  }
});

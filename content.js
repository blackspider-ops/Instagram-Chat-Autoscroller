let autoScrollEnabled = true;
let scrollInterval = null;
let chatContainer = null;
let lastScrollTop = 0;
let manualScrollCount = 0;
let scrollDirection = 'up'; // 'up' or 'down'
let isUserScrolling = false;
let scrollSpeed = 500; // milliseconds
let mutationObserver = null;
let lastManualScrollTime = 0;

chrome.storage.sync.get(['autoScrollEnabled', 'scrollDirection', 'scrollSpeed'], (result) => {
  autoScrollEnabled = result.autoScrollEnabled !== false;
  scrollDirection = result.scrollDirection || 'up';
  scrollSpeed = result.scrollSpeed || 500;
  if (autoScrollEnabled) {
    startAutoScroll();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'toggleScroll') {
    autoScrollEnabled = message.enabled;
    if (autoScrollEnabled) {
      manualScrollCount = 0;
      isUserScrolling = false;
      if (message.direction) scrollDirection = message.direction;
      if (message.speed) scrollSpeed = message.speed;
      startAutoScroll();
    } else {
      stopAutoScroll();
    }
  } else if (message.action === 'setDirection') {
    scrollDirection = message.direction;
    chrome.storage.sync.set({ scrollDirection: message.direction });
  } else if (message.action === 'setSpeed') {
    scrollSpeed = message.speed;
    chrome.storage.sync.set({ scrollSpeed: message.speed });
    if (autoScrollEnabled) {
      stopAutoScroll();
      startAutoScroll();
    }
  }
});

function findChatContainer() {
  const selectors = [
    '[role="dialog"] [style*="overflow"]',
    'div[class*="x9f619"][class*="xzsf02u"]',
    'div[class*="x78zum5"][class*="x1iyjqo2"]'
  ];
  
  for (const selector of selectors) {
    const elements = document.querySelectorAll(selector);
    for (const el of elements) {
      if (el.scrollHeight > el.clientHeight) {
        return el;
      }
    }
  }
  return null;
}

function autoScroll() {
  if (!chatContainer) {
    chatContainer = findChatContainer();
  }
  
  if (chatContainer && !isUserScrolling) {
    const scrollAmount = Math.max(50, Math.floor(2000 / scrollSpeed) * 20);
    
    if (scrollDirection === 'up') {
      const targetScroll = Math.max(0, chatContainer.scrollTop - scrollAmount);
      chatContainer.scrollTo({
        top: targetScroll,
        behavior: 'auto'
      });
    } else {
      const targetScroll = Math.min(chatContainer.scrollHeight, chatContainer.scrollTop + scrollAmount);
      chatContainer.scrollTo({
        top: targetScroll,
        behavior: 'auto'
      });
    }
  }
}

function detectManualScroll(event) {
  if (!chatContainer || !autoScrollEnabled) return;
  
  const currentScrollTop = chatContainer.scrollTop;
  const scrollDiff = currentScrollTop - lastScrollTop;
  const now = Date.now();
  
  if (Math.abs(scrollDiff) > 100 && event && event.isTrusted) {
    const userScrollingOpposite = 
      (scrollDirection === 'up' && scrollDiff > 0) ||
      (scrollDirection === 'down' && scrollDiff < 0);
    
    if (userScrollingOpposite) {
      isUserScrolling = true;
      
      if (now - lastManualScrollTime < 3000) {
        manualScrollCount++;
      } else {
        manualScrollCount = 1;
      }
      
      lastManualScrollTime = now;
      
      if (manualScrollCount >= 2) {
        autoScrollEnabled = false;
        chrome.storage.sync.set({ autoScrollEnabled: false });
        chrome.runtime.sendMessage({ action: 'scrollDisabled' }).catch(() => {});
        playBeep();
        stopAutoScroll();
        manualScrollCount = 0;
      }
      
      setTimeout(() => {
        isUserScrolling = false;
      }, 1500);
    } else {
      manualScrollCount = 0;
    }
  }
  
  lastScrollTop = currentScrollTop;
}

function startAutoScroll() {
  stopAutoScroll();
  
  manualScrollCount = 0;
  lastManualScrollTime = 0;
  
  scrollInterval = setInterval(() => {
    if (autoScrollEnabled && !isUserScrolling) {
      const newContainer = findChatContainer();
      if (newContainer && newContainer !== chatContainer) {
        chatContainer = newContainer;
        setupChatObserver();
      }
      autoScroll();
    }
  }, scrollSpeed);
  
  mutationObserver = new MutationObserver(() => {
    if (autoScrollEnabled && !isUserScrolling) {
      autoScroll();
    }
  });
  
  const pageObserver = new MutationObserver(() => {
    const newContainer = findChatContainer();
    if (newContainer && newContainer !== chatContainer) {
      chatContainer = newContainer;
      setupChatObserver();
    }
  });
  
  pageObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  const observeChat = () => {
    chatContainer = findChatContainer();
    if (chatContainer) {
      setupChatObserver();
      if (autoScrollEnabled) {
        autoScroll();
      }
    } else {
      setTimeout(observeChat, 1000);
    }
  };
  
  observeChat();
}

function setupChatObserver() {
  if (!chatContainer) return;
  
  if (mutationObserver) {
    mutationObserver.disconnect();
  }
  
  mutationObserver.observe(chatContainer, {
    childList: true,
    subtree: true
  });
  
  chatContainer.removeEventListener('scroll', detectManualScroll);
  chatContainer.addEventListener('scroll', detectManualScroll, { passive: true });
  
  setTimeout(() => {
    lastScrollTop = chatContainer.scrollTop;
    manualScrollCount = 0;
    isUserScrolling = false;
  }, 500);
}

function stopAutoScroll() {
  if (scrollInterval) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }
  if (chatContainer) {
    chatContainer.removeEventListener('scroll', detectManualScroll);
  }
}

function playBeep() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.2);
}

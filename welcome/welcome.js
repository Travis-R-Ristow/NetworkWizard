const getPlatform = () => {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) {
    return 'mac';
  }
  if (ua.includes('linux') || ua.includes('cros')) {
    return 'linux';
  }
  return 'windows';
};

const SHORTCUTS = {
  mac: '⌘ ⌥ I',
  windows: 'F12',
  linux: 'F12',
};

document.getElementById('shortcutKey').textContent = SHORTCUTS[getPlatform()];

const extensionId = chrome.runtime.id;
document.getElementById('reviewLink').href =
  `https://chromewebstore.google.com/detail/${extensionId}/reviews`;

document.getElementById('feedbackLink').href =
  `https://chromewebstore.google.com/detail/${extensionId}/support`;

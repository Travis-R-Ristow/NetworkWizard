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

document.getElementById('reviewLink').href =
  `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`;

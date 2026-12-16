const RESTRICTED_PATTERNS = [
  /^chrome:\/\//,
  /^chrome-extension:\/\//,
  /^https:\/\/chromewebstore\.google\.com/,
  /^https:\/\/chrome\.google\.com\/webstore/,
  /^edge:\/\//,
  /^about:/,
  /^devtools:\/\//,
  /^view-source:/,
];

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

const platform = getPlatform();
const shortcutText = SHORTCUTS[platform];
document.getElementById('shortcutKey').textContent = shortcutText;
document.getElementById('shortcutInline').textContent = shortcutText;

document.getElementById('welcomeLink').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.tabs.create({ url: chrome.runtime.getURL('welcome/welcome.html') });
  window.close();
});

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0]?.url || '';
  const restricted = !url || RESTRICTED_PATTERNS.some((p) => p.test(url));

  document.getElementById('statusRestricted').classList.toggle('hidden', !restricted);
  document.getElementById('statusReady').classList.toggle('hidden', restricted);
});

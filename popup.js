const statusEl = document.getElementById('status');
const showOverlayBtn = document.getElementById('showOverlayBtn');

function setStatus(text) {
  statusEl.textContent = text;
}

async function showOverlay() {
  setStatus('Sending request...');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) {
    setStatus('No active tab found.');
    return;
  }

  try {
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'SHOW_SIGN_OVERLAY' });
    if (response && response.ok) {
      setStatus('Sign box enabled.');
    } else {
      setStatus('Could not enable sign box on this tab.');
    }
  } catch (_err) {
    setStatus('Open Google Meet tab first.');
  }
}

showOverlayBtn.addEventListener('click', showOverlay);

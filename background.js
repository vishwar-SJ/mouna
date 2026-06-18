// Proxy Whisper API calls through the extension service worker to avoid Meet-page CORS issues.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== 'WHISPER_FETCH') {
    return false;
  }

  const { url, method = 'GET', body, isFormData = false } = message;
  const init = { method };

  if (body !== undefined && body !== null) {
    if (isFormData) {
      const formData = new FormData();
      const fileName = body.fileName || 'audio.wav';
      const mimeType = body.mimeType || 'audio/wav';
      const bytes = Array.isArray(body.bytes) ? body.bytes : [];
      const blob = new Blob([new Uint8Array(bytes)], { type: mimeType });
      formData.append('audio', blob, fileName);
      init.body = formData;
    } else {
      init.body = body;
    }
  }

  fetch(url, init)
    .then(async (response) => {
      let data = null;
      try {
        data = await response.json();
      } catch (_err) {
        data = null;
      }

      sendResponse({
        ok: response.ok,
        status: response.status,
        data
      });
    })
    .catch((error) => {
      sendResponse({
        ok: false,
        status: 0,
        error: error && error.message ? error.message : 'Background fetch failed'
      });
    });

  return true;
});

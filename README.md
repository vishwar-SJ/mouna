# GMeet Sign Language Extension

This Chrome extension displays sign language videos in the bottom-right corner during Google Meet calls. It now integrates with the MOUNA backend's Whisper service to transcribe **ALL speakers** in the call (not just the user's own speech) and displays corresponding sign language videos.

## Features

- Real-time transcription of **ALL speakers** in Google Meet (when Whisper backend is running)
- Plays sign language videos for recognized words from all speakers
- **Always-visible overlay**: The sign video rectangle stays in the corner throughout the call
- **Auto-spelling**: Spells out unrecognized words letter by letter
- 190+ sign videos covering numbers, letters, and common words
- Fallback to local microphone speech recognition if Whisper is unavailable

## Features

- Real-time speech recognition of the user's speech
- Plays sign language videos for recognized words
- **Always-visible overlay**: The sign video rectangle stays in the corner throughout the call
- **Auto-spelling**: Spells out unrecognized words letter by letter
- 190+ sign videos covering numbers, letters, and common words

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select the `GMeetSignExtension` folder

## Setup: Start the Whisper Backend

To enable multi-speaker transcription, you need to run the MOUNA Whisper service:

### Prerequisites
- Python 3.10+
- FFmpeg installed and on PATH

### Step 1: Install Whisper Dependencies
```bash
cd mouna
pip install -r backend/requirements-whisper.txt
```

### Step 2: Start Whisper Service
```bash
python -m uvicorn backend.whisper_service:app --port 8000
```

You should see:
```
✅ Whisper model loaded
Uvicorn running on http://127.0.0.1:8000
```

### Step 3: Use the Extension
- Join a Google Meet call
- The extension will auto-detect the Whisper service
- Speak or have others speak - signs will appear for all words
- If Whisper is not available, it falls back to local microphone speech recognition

## Supported Signs

Supports **190+ videos** from the A2SL (Auslan to Sign Language) collection, including:

**Numbers**: 0-9  
**Letters**: A-Z (for spelling out words)  
**Common Words**: hello, thank, you, good, welcome, help, bye, and many more (see complete list in signVideoMap in content.js)

### Word Spelling Feature
If a word is not directly available (e.g., "father"), the extension automatically spells it out letter by letter:
- "father" → F, A, T, H, E, R (each letter's sign video plays sequentially)

Videos are sourced from the MOUNA app's static/videos folder and include comprehensive sign language vocabulary.

- Update `signVideoMap` in `content.js` with real video URLs
- Add more words and videos as needed

## Note

For full functionality with other users' speech, integrate with a local STT service like Whisper (as in MOUNA app).
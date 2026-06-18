# GMeet Sign Language Extension

This Chrome extension displays sign language videos in the bottom-right corner during Google Meet calls. It integrates with the MOUNA backend's Whisper service to transcribe **ALL speakers** in the call (including other participants) and displays corresponding sign language videos.

## ✨ Features

- Real-time transcription of **ALL speakers** in Google Meet (when Whisper backend is running)
- Plays sign language videos for recognized words from all speakers
- **Draggable overlay**: Click and drag the sign video window to reposition it anywhere on screen
- **Word label**: Displays the current word being signed just below the video (letters spelled out when necessary)
- **Auto-spelling**: Spells out unrecognized words letter by letter
- 190+ sign videos covering numbers, letters, and common words
- Fallback to local microphone speech recognition if Whisper is unavailable

## 📦 Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select the `GMeetSignExtension` folder

## 🚀 Setup: Start the Whisper Backend

To enable multi-speaker transcription, run the MOUNA Whisper service:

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

## 📹 Supported Signs

Supports **190+ videos** from the A2SL (Auslan to Sign Language) collection:

- **Numbers**: 0-9
- **Letters**: A-Z (for spelling out unknown words)
- **Common Words**: hello, thank, you, good, welcome, help, bye, computer, engineer, happy, etc.

### Auto-Spelling Feature
If a word is not in the direct video list (e.g., "father"), the extension automatically spells it letter by letter:
- "father" → F → A → T → H → E → R

## 🔄 How It Works

### With Whisper Backend (Multi-Speaker Mode) ✅
1. Extension captures all audio from GMeet call
2. Sends audio chunks to local Whisper service
3. Whisper transcribes all speakers' speech in real-time
4. Extension displays signs for all words from all speakers, and shows the word text below the video

### Without Whisper Backend (Local Microphone Only) ⚠️
1. Uses Web Speech API to recognize user's speech only
2. Shows signs for what the user says
3. Does NOT show signs for other speakers

### Auto-Fallback
If Whisper service is unavailable, extension automatically switches to local speech recognition. Check the Chrome Console (F12) for status messages.

## 🐛 Troubleshooting

### "Whisper server unavailable"
```bash
# Make sure to run the Whisper service:
python -m uvicorn backend.whisper_service:app --port 8000
```
- Check that port 8000 is not already in use
- Ensure FFmpeg is installed

### No signs appearing
- Open browser console: Press F12 > Console tab
- Look for: `✅ CONNECTED` or `❌ FAILED`
- Verify `videos/` folder exists in extension directory
- Check that videos folder has .mp4 files

### Audio capture not working
- Refresh the page and try again
- Grant permission when the extension prompts
- Note: Some browsers may not support audio capture

### Console Debug Messages
Look for these messages to understand what's happening:
- `🎬 Playing video: [url] label: [word]` - Video queued for playback
- `🎥 Using video element: [id]` - Which video element is being used
- `✅ Video loaded successfully` - Video file loaded
- `▶️ Video started playing (crossfade)` - Video playing successfully
- `❌ Video play failed: NotAllowedError` - **Autoplay blocked** (see below)
- `🎯 Autoplay blocked - waiting for user interaction` - Extension waiting for click

### Autoplay Issues
Modern browsers block autoplay to prevent unwanted media. If you see "NotAllowedError":
1. **Click anywhere on the page** to enable videos
2. The overlay will show "Click to enable videos"
3. Videos will start playing after your click

This is normal browser behavior for security.

## 🔑 How to Test

### Test on Any Page (without Google Meet)
1. Open the extension's `test.html` file in Chrome
2. **Important**: Click anywhere on the page first (to enable autoplay)
3. Speak into your microphone
4. Watch the green-bordered video box in the bottom-right corner
5. Check console for logs

### Test on Google Meet
1. Join a real meeting
2. Allow audio capture when prompted
3. Open Console (F12) to see transcription logs
4. Speak or listen for others' speech
5. Signs should play for detected words and the corresponding word text will appear just below the video

## ⚙️ Configuration

Edit `content.js` to change:
- `WHISPER_SERVER`: Change the Whisper backend URL (default: `http://localhost:8000`)
- `signVideoMap`: Add more word-to-video mappings
- CSS in `content.css`: Customize the overlay size, position, colors

## 📝 License

Part of the MOUNA project for making speech accessible through sign language translation.
# J.A.R.V.I.S. Desktop

A small desktop AI assistant inspired by the J.A.R.V.I.S. interface from Iron Man. This project runs on Windows, macOS, and Linux using Electron. It includes a sci-fi dashboard, a chat interface powered by Google Gemini when configured, optional speech input, and spoken replies.

> This is an independent fan-inspired project. It is not affiliated with Marvel or Disney, and it does not include or reproduce the fictional assistant's capabilities.

## Features

- Desktop app with a responsive J.A.R.V.I.S.-inspired interface
- Gemini AI chat (optional; requires your own API key)
- Voice input where supported by Electron/your system
- Spoken assistant replies using built-in speech synthesis
- Local date/time greeting and suggested prompts
- Secure Electron defaults: context isolation, sandboxing, and no Node.js access in the page

Without a Gemini API key, the app opens in local mode and explains how to enable AI chat. Voice recognition may require an internet connection and can vary by operating system.

## Requirements

- Node.js 20 or newer (LTS recommended)
- npm
- A Google Gemini API key for AI responses (optional)

## Run on your PC

1. Download or clone this repository and open a terminal in its folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. (Optional) Set your Gemini API key in the terminal before starting the app.

   **Windows PowerShell** — replace the example with your key:

   ```powershell
   $env:GEMINI_API_KEY="your-gemini-api-key"
   npm start
   ```

   **Windows Command Prompt:**

   ```bat
   set GEMINI_API_KEY=your-gemini-api-key
   npm start
   ```

   **macOS / Linux:**

   ```bash
   GEMINI_API_KEY="your-gemini-api-key" npm start
   ```

The key is read from the environment by the desktop main process and is not saved by this app. Keep it private; do not commit it to the repository. You can optionally set `GEMINI_MODEL` to choose another model available to your API key. The default is `gemini-2.5-flash`.

## Development

```bash
npm run check
npm start
```

`npm run check` performs JavaScript syntax checks. `npm start` launches the desktop window.

## Troubleshooting

- **AI replies say local mode:** Set `GEMINI_API_KEY` in the same terminal session where you run `npm start`.
- **Gemini request fails:** Check that the key is valid, the selected model is available to your account, and the computer is online. API usage may be subject to Google's limits and billing terms.
- **Microphone does not work:** Check your OS microphone permissions. Voice input support can differ across platforms; the text chat remains available.
- **No spoken reply:** Check system volume and speech settings. Speech output uses the operating system's available voices.

## License

MIT. See [LICENSE](LICENSE).

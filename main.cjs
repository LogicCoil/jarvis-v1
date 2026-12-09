const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

function createWindow() {
  const window = new BrowserWindow({
    width: 1180,
    height: 800,
    minWidth: 760,
    minHeight: 600,
    backgroundColor: '#07111b',
    title: 'J.A.R.V.I.S.',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.loadFile('index.html');
}

ipcMain.handle('jarvis:ask', async (_event, message) => {
  if (typeof message !== 'string' || !message.trim() || message.length > 8000) {
    throw new Error('Please enter a message under 8,000 characters.');
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return 'I am online in local mode. Add a Gemini API key to GEMINI_API_KEY and restart me to enable AI conversations. I can still tell you the time and date, and you can try the voice controls.';
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: 'You are J.A.R.V.I.S., a helpful, calm, concise desktop assistant inspired by the fictional Iron Man assistant. Be transparent that you are an AI, not the movie character. Never claim to control the computer or perform actions you cannot actually perform.' }]
      },
      contents: [{ role: 'user', parts: [{ text: message.trim() }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data?.error?.message || `Gemini returned HTTP ${response.status}.`;
    throw new Error(detail);
  }

  const answer = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();
  if (!answer) throw new Error('I did not receive a response. Please try again.');
  return answer;
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

# Screenshot Vault — Capture Agent (Windows)

A tiny background script — no Electron, no installer. Presses a global hotkey,
grabs your primary monitor, uploads it to the web app, shows a Windows toast.

## Setup

1. Install Python 3.10+ from python.org (check "Add to PATH" during install).
2. Open a terminal in this folder and run:
   ```
   pip install -r requirements.txt
   ```
3. Copy `.env.example` to `.env` and fill in:
   - `API_URL` — your deployed web app's `/api/screenshots` endpoint
   - `SCREENSHOT_API_KEY` — must exactly match `SCREENSHOT_API_KEY` in the web app's `.env`
   - `HOTKEY` — optional, defaults to `<ctrl>+<shift>+s`

## Run it

**Foreground (see logs / errors):**
```
python capture_agent.py
```

**Silent background (no console window):**
Double-click `run_silent.vbs`, or run:
```
pythonw.exe capture_agent.py
```

## Auto-start on login

1. Press `Win+R`, type `shell:startup`, hit Enter.
2. Create a shortcut to `run_silent.vbs` inside that folder.
3. It'll now launch quietly every time you log in.

## Usage

Press the hotkey (default `Ctrl+Shift+S`) anywhere in Windows. Your primary
monitor is captured and uploaded; a toast confirms success or shows the error
if the upload failed (e.g. web app is down, wrong API key).

## Notes

- `win10toast` occasionally logs a harmless `WNDPROC` warning on exit — it
  doesn't affect functionality. Swap to `win11toast` or `plyer` if it bothers you.
- To change which monitor is captured, edit `sct.monitors[1]` in
  `capture_agent.py` — index `0` is all monitors combined, `1` is primary,
  `2+` are additional monitors in order.

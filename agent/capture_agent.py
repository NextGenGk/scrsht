import io
import os
import threading

import requests
from dotenv import load_dotenv
from mss import mss
from PIL import Image
from pynput import keyboard
from win10toast import ToastNotifier

load_dotenv()

API_URL = os.environ.get("API_URL", "https://your-app.vercel.app/api/screenshots")
API_KEY = os.environ.get("SCREENSHOT_API_KEY", "")
HOTKEY = os.environ.get("HOTKEY", "<ctrl>+<shift>+s")

toaster = ToastNotifier()


def capture_and_upload():
    try:
        with mss() as sct:
            monitor = sct.monitors[1]  # index 1 = primary monitor only
            shot = sct.grab(monitor)
            img = Image.frombytes("RGB", shot.size, shot.bgra, "raw", "BGRX")

        buf = io.BytesIO()
        img.save(buf, format="PNG")
        buf.seek(0)

        resp = requests.post(
            API_URL,
            headers={"x-api-key": API_KEY},
            files={"file": ("screenshot.png", buf, "image/png")},
            timeout=15,
        )
        resp.raise_for_status()

        toaster.show_toast(
            "Screenshot saved",
            "Uploaded to your vault.",
            duration=3,
            threaded=True,
        )
    except Exception as e:
        toaster.show_toast(
            "Upload failed",
            str(e)[:80],
            duration=4,
            threaded=True,
        )


def on_activate():
    threading.Thread(target=capture_and_upload, daemon=True).start()


def main():
    if not API_KEY:
        print("ERROR: SCREENSHOT_API_KEY is not set. Copy .env.example to .env and fill it in.")
        return

    print(f"Screenshot agent running. Press {HOTKEY} to capture. Ctrl+C to quit.")
    hotkey_map = keyboard.GlobalHotKeys({HOTKEY: on_activate})
    hotkey_map.start()
    hotkey_map.join()


if __name__ == "__main__":
    main()

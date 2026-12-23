# A Little Something for You ♡

A small, responsive love-letter website built with Python Flask, HTML, CSS and JavaScript.

## Features
- Welcome screen and personal details form (name, call sign, favorite color)
- Personalized surprise screen
- Click-to-open animated envelope
- Your love letter displayed in a scrapbook-inspired reading view
- Floating heart animations
- Optional background music button
- Form details are used in the browser only and are not stored in a database

## 1. Requirements
- Python 3.10 or newer
- Internet connection for Google Fonts (the site still works if fonts cannot load)

## 2. Run on your computer

Open a terminal in this project folder:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\\Scripts\\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run:

```bash
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## 3. Add background music

The website includes a music button, but no copyrighted music is bundled.

1. Choose an MP3 you own or are allowed to use (for example, a royalty-free track with a license permitting website use).
2. Rename it to `romantic.mp3`.
3. Put it in `static/audio/romantic.mp3`.
4. Restart or refresh the website and tap **Music off** to start playback.

Browsers generally require a visitor to tap before audio can play. The music button is intentional; music does not autoplay.

## 4. Publish online with Render

You can publish this project as a public website using Render.

1. Create a GitHub account if you do not already have one.
2. Create a new GitHub repository, for example `a-little-something-for-you`.
3. Upload all files and folders from this project to the repository. Include `app.py`, `requirements.txt`, `Procfile`, `render.yaml`, `templates/` and `static/`.
4. Sign in to Render and choose **New +** → **Blueprint** (or create a Web Service).
5. Connect your GitHub repository. If using the included `render.yaml`, Render can read the service settings.
6. Deploy. When deployment finishes, Render will provide a public `onrender.com` URL.
7. Open that URL on your phone to test the full experience, then share it with him.

Free hosting availability, sleep behavior, and account requirements can change; check Render's current plan details before publishing.

## 5. Customize the letter

Edit the letter paragraphs in `templates/index.html` inside:

```html
<div class="letter-body">
  ...
</div>
```

The current letter is the agreed draft. Keep a backup before editing.

## Privacy note
The name, call sign and favorite color are not submitted to Flask or saved to a database. They are held in the visitor's browser while the page is open. Anyone with the public link can visit the site and read the same letter, as requested. Do not add sensitive personal information to the form.

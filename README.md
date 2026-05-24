# Andiswa Makhosini Mdluli — Software Developer Portfolio

> A modern, professional, and responsive portfolio website built with **Python Flask**, **HTML**, **CSS**, and **vanilla JavaScript** — designed for a Computer Science student and aspiring software developer based in Mbabane, Eswatini.

---

## Table of Contents

- [Preview](#preview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Detailed Setup](#detailed-setup)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Development Server](#running-the-development-server)
  - [Running in Production](#running-in-production)
- [Customization Guide](#customization-guide)
  - [Updating Personal Information](#updating-personal-information)
  - [Updating Social Links](#updating-social-links)
  - [Adding or Editing Projects](#adding-or-editing-projects)
  - [Adding a Real CV Download](#adding-a-real-cv-download)
  - [Adding a Profile Photo](#adding-a-profile-photo)
  - [Enabling Real Contact Form Emails](#enabling-real-contact-form-emails)
  - [Customizing Colors](#customizing-colors)
- [Deployment](#deployment)
  - [Deploying to Render](#deploying-to-render)
  - [Deploying to PythonAnywhere](#deploying-to-pythonanywhere)
  - [Deploying to Railway](#deploying-to-railway)
  - [Deploying as Static Site (no Flask needed)](#deploying-as-static-site-no-flask-needed)
- [API Reference](#api-reference)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Preview

| Dark Mode | Light Mode |
|-----------|------------|
| ![Dark Mode](https://via.placeholder.com/600x350/0a0a0a/737373?text=Dark+Mode+Portfolio) | ![Light Mode](https://via.placeholder.com/600x350/ffffff/737373?text=Light+Mode+Portfolio) |

---

## Features

- **Dark mode by default** with smooth light mode toggle (persisted in localStorage)
- **Fully responsive** — mobile-first design that works on all screen sizes
- **Smooth scroll animations** via Intersection Observer (no heavy animation libraries)
- **Contact form** with client-side validation and Flask API endpoint
- **Tabbed skills display** with animated transitions
- **Nine sections**: Hero, About, Skills, Projects, Education, Experience, Learning, Extracurricular, Contact
- **Pure vanilla JavaScript** — no React, no build dependencies for runtime
- **Single HTML file output** available via the Vite build (optional)
- **SEO optimized** with meta tags and semantic HTML

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Python 3](https://www.python.org/) | Backend server language |
| [Flask 3.0](https://flask.palletsprojects.com/) | Web framework for routing & API |
| [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) | Semantic page structure |
| [CSS3 (Custom Properties)](https://developer.mozilla.org/en-US/docs/Web/CSS) | Styling with CSS variables, flexbox, grid |
| [Vanilla JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Theme toggle, animations, form handling |
| [Gunicorn](https://gunicorn.org/) | Production WSGI server |
| [Inter Font](https://fonts.google.com/specimen/Inter) | Clean, modern typography |

---

## Project Structure

```
portfolio/
├── app.py                          # Flask application entry point
├── requirements.txt                # Python dependencies
├── Procfile                        # Production deployment (gunicorn)
├── README.md                       # This file
│
├── static/
│   ├── css/
│   │   └── style.css               # Complete stylesheet (~600 lines)
│   └── js/
│       └── app.js                  # Vanilla JavaScript (~250 lines)
│
├── templates/
│   └── index.html                  # Flask HTML template (all 9 sections)
│
├── index.html                      # Standalone HTML (for static hosting)
├── package.json                    # Optional: Vite build for single-file output
└── src/                            # Optional: legacy React files (can be removed)
```

---

## Quick Start

```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Run the Flask development server
python app.py

# 3. Open http://localhost:5000 in your browser
```

That's it — the portfolio is running locally.

---

## Detailed Setup

### Prerequisites

| Requirement | Version | How to Check |
|---|---|---|
| Python | 3.8 or higher | `python --version` |
| pip | 21.0 or higher | `pip --version` |
| (Optional) Virtual environment | — | `python -m venv --help` |

### Installation

**Option 1 — Direct Install**

```bash
pip install -r requirements.txt
```

**Option 2 — Virtual Environment (Recommended)**

```bash
# Create virtual environment
python -m venv venv

# Activate it
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Running the Development Server

```bash
python app.py
```

This starts Flask's built-in development server at **http://localhost:5000** with:
- Auto-reload on file changes
- Debug mode enabled
- Detailed error pages

Alternatively:

```bash
flask run
```

### Running in Production

```bash
gunicorn app:app --bind 0.0.0.0:5000 --workers 4
```

Or with the Procfile (for platforms like Render, Heroku):

```bash
gunicorn app:app --log-file -
```

---

## Customization Guide

### Updating Personal Information

All content lives in `templates/index.html`. Search and replace these values:

| What to Change | Search For | Location |
|---|---|---|
| Full Name | `Andiswa Makhosini`, `Mdluli` | Hero section |
| Headline | `Computer Science Student` | Hero section |
| Bio paragraph | `Motivated Computer Science student` | Hero section |
| About bio | `I am a Computer Science student at` | About section |
| Email address | `andiswamdluli421@gmail.com` | Contact section (×2), Footer |
| Location | `Mbabane, Eswatini` | About facts, Contact section |
| University | `Eswatini Medical Christian University` | About, Education |
| Graduation year | `2026` | About facts, Education |

### Updating Social Links

Open `templates/index.html` and find these placeholder URLs:

```html
<!-- GitHub -->
href="https://github.com/MakMdluli"

<!-- LinkedIn -->
href="https://linkedin.com/in/makhosini-mdluli-092a66279"
```

Replace with your actual profile URLs. Update in three places:
1. Contact section (social links card)
2. Footer (social icons)
3. The `@MakMdluli` and `/in/makhosini-mdluli-092a66279` handle text

### Adding or Editing Projects

Find the `projects-grid` section in `templates/index.html`. Each project is a `project-card` div:

```html
<div class="project-card fade-in">
  <div class="project-header">
    <!-- Header with gradient background -->
  </div>
  <div class="project-body">
    <div class="project-badge">
      <span class="project-badge-dot"></span>
      Your highlight text here
    </div>
    <h3 class="project-title">Project Name</h3>
    <p class="project-desc">Description text...</p>
    <div class="project-details">
      <div class="project-detail">
        <span class="project-detail-label">Challenge</span>
        <p class="project-detail-text">What was hard...</p>
      </div>
      <div class="project-detail">
        <span class="project-detail-label">What I Learned</span>
        <p class="project-detail-text">Lessons learned...</p>
      </div>
    </div>
    <div class="project-tech">
      <span class="project-tech-tag">Tech1</span>
      <span class="project-tech-tag">Tech2</span>
    </div>
    <div class="project-links">
      <a href="#" class="project-link">Code</a>
      <a href="#" class="project-link">Live Demo</a>
    </div>
  </div>
</div>
```

**To add a new project:** Copy an entire `project-card` div and paste it inside the `projects-grid`. Change the content.

**To add screenshots:** Replace the `.project-header` div with an `<img>` tag or background image.

### Adding a Real CV Download

1. Create a `static/files/` directory
2. Place your PDF there (e.g., `andiswa-mdluli-cv.pdf`)
3. Update the Download CV button in the hero section:

```html
<a href="/cv" class="btn btn-secondary" download>
  <!-- icon -->
  Download CV
</a>
```

The Flask route `/cv` in `app.py` already handles this — it looks for `static/files/andiswa-mdluli-cv.pdf`.

### Adding a Profile Photo

The hero section currently shows the initials "AM" as an avatar. To replace with a photo:

1. Place your image at `static/images/profile.jpg`
2. In the hero section, replace the avatar div:

```html
<div class="hero-avatar-inner">
  <img src="static/images/profile.jpg" alt="Andiswa Makhosini Mdluli"
       style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
</div>
```

### Enabling Real Contact Form Emails

The contact form currently logs submissions to the console. To send real emails:

**Option A — Using Flask-Mail**

1. Install: `pip install Flask-Mail`
2. Update `app.py`:

```python
from flask_mail import Mail, Message

app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'your-email@gmail.com'
app.config['MAIL_PASSWORD'] = 'your-app-password'

mail = Mail(app)

@app.route('/api/contact', methods=['POST'])
def contact():
    # ... validation code ...
    msg = Message(
        subject=f'Portfolio Contact from {name}',
        sender='your-email@gmail.com',
        recipients=['your-email@gmail.com'],
        body=f'Name: {name}\nEmail: {email}\n\nMessage:\n{message}'
    )
    mail.send(msg)
    return jsonify({'success': True})
```

**Option B — Using environment variables**

Create a `.env` file:

```
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
RECIPIENT_EMAIL=your-email@gmail.com
```

Then load with `python-dotenv` in `app.py`.

**Option C — Third-party service**

Integrate with [SendGrid](https://sendgrid.com/), [Resend](https://resend.com/), or [Formspree](https://formspree.io/) by making an HTTP request from the API endpoint.

### Customizing Colors

All colors are CSS custom properties at the top of `static/css/style.css`:

```css
:root {
  --accent: #6366f1;         /* Primary accent color (indigo) */
  --accent-light: #818cf8;   /* Lighter shade for hover states */
  --accent-dark: #4f46e5;    /* Darker shade for active states */
  --accent-glow: rgba(99, 102, 241, 0.15);  /* Glow/shadow effect */

  /* Dark mode colors */
  --bg-primary: #0a0a0a;
  --bg-secondary: #111111;
  --text-primary: #f5f5f5;
  /* ... etc ... */
}

[data-theme="light"] {
  /* Light mode overrides */
  --bg-primary: #ffffff;
  --text-primary: #111827;
  /* ... etc ... */
}
```

**Example: Change to teal accent**

```css
--accent: #14b8a6;
--accent-light: #2dd4bf;
--accent-dark: #0d9488;
--accent-glow: rgba(20, 184, 166, 0.15);
```

---

## Deployment

### Deploying to Render (Recommended)

[Render](https://render.com/) is the easiest way to deploy a Flask app:

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → **New** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Environment:** Python
5. Click **Deploy**

Your site will be live at `https://your-app-name.onrender.com`.

### Deploying to PythonAnywhere

[PythonAnywhere](https://www.pythonanywhere.com/) is great for Flask apps:

1. Sign up at [pythonanywhere.com](https://www.pythonanywhere.com)
2. Open the **Web** tab → **Add a new web app**
3. Choose **Flask** and Python 3.10+
4. Upload your project files or clone from Git
5. Set the WSGI configuration file to point to `app.py`:

```python
import sys
path = '/home/your-account/yourproject'
if path not in sys.path:
    sys.path.append(path)

from app import app as application
```

6. Reload the web app

### Deploying to Railway

[Railway](https://railway.app/) is another excellent option:

1. Push code to GitHub
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub**
3. Railway auto-detects the `requirements.txt` and `Procfile`
4. Click **Deploy**

### Deploying as Static Site (No Flask Needed)

If you don't need the Flask API (contact form), you can deploy the static version:

1. Run `npm run build` (if Node.js is available)
2. The `dist/index.html` file is fully self-contained (CSS + JS inlined)
3. Upload `dist/index.html` to:
   - **GitHub Pages** — Push to a `gh-pages` branch
   - **Netlify** — Drag and drop the `dist/` folder
   - **Vercel** — Connect repository, auto-detects static build
   - **Google Drive / Dropbox** — Share the HTML file directly

**Note:** The static version's contact form will show a success message but won't actually send emails. Use a service like [Formspree](https://formspree.io/) for static form handling.

---

## API Reference

### `GET /`

Serves the main portfolio page.

**Response:** HTML page (the complete portfolio)

---

### `POST /api/contact`

Handles contact form submissions.

**Request Body (JSON):**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I have an internship opportunity..."
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Message sent successfully!"
}
```

**Error Response (400):**

```json
{
  "success": false,
  "errors": {
    "name": "Name is required",
    "email": "Please enter a valid email"
  }
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, must contain `@` and `.`
- `message`: Required, minimum 10 characters

---

### `GET /cv`

Downloads the CV PDF file.

**Expected file:** `static/files/andiswa-mdluli-cv.pdf`

**Response:** File download with `Content-Disposition: attachment`

---

## Troubleshooting

### `pip install` fails

```bash
# Try upgrading pip first
pip install --upgrade pip

# Then install
pip install -r requirements.txt
```

### Port 5000 is already in use

```bash
# Find what's using port 5000
# macOS/Linux:
lsof -i :5000
# Windows:
netstat -ano | findstr :5000

# Or run on a different port
python -c "from app import app; app.run(port=8080)"
```

### Styles not loading

- Check that `static/css/style.css` exists in the correct path
- Ensure Flask's `static` folder is at the project root
- Check browser dev tools for 404 errors on CSS/JS files

### Theme toggle not working

- Check browser console for JavaScript errors
- Ensure `static/js/app.js` is loading correctly
- Some browsers block `localStorage` in incognito/private mode — the toggle defaults to dark mode

### Contact form not sending

- The form currently **logs to console** — check your terminal for output
- To send real emails, see [Enabling Real Contact Form Emails](#enabling-real-contact-form-emails) above
- Check the browser console for fetch errors

### Gunicorn fails to start

```bash
# Install gunicorn
pip install gunicorn

# Test with Flask's built-in server first
python app.py

# Then try gunicorn
gunicorn app:app --bind 0.0.0.0:5000
```

### Deployment platform can't find the app

- Ensure `app.py` is in the project root
- Ensure `requirements.txt` lists Flask
- Ensure the `Procfile` contains `web: gunicorn app:app --log-file -`
- Check that the platform's build command is `pip install -r requirements.txt`

---

## License

This portfolio is created for personal use by **Andiswa Makhosini Mdluli**. All personal information and content belong to the author.

---

## Contact

| | |
|---|---|
| **Email** | andiswamdluli421@gmail.com |
| **Location** | Mbabane, Eswatini |
| **GitHub** | [github.com/MakMdluli](https://github.com/MakMdluli) |
| **LinkedIn** | [linkedin.com/in/makhosini-mdluli-092a66279](https://linkedin.com/in/makhosini-mdluli-092a66279) |

---

<p align="center">
  Built with Python, Flask &amp; vanilla JavaScript — no frameworks needed.
</p>
orks needed.
</p>

<p align="center">
  <a href="https://adityaos-phi.vercel.app/"><img src="public/computer.svg" width="180" alt="Open AdityaOS"></a>
</p>
<h1 align="center">AdityaOS</h1>
<p align="center">Aditya Raj’s interactive desktop portfolio, built with HTML, CSS and JavaScript.</p>
<p align="center">
  <a href="https://adityaos-phi.vercel.app/"><strong>Launch the desktop</strong></a> ·
  <a href="public/Aditya-Raj-Resume.pdf">Résumé</a> ·
  <a href="https://www.linkedin.com/in/aditya-raj-10b827293/">LinkedIn</a>
</p>

## Try it in 30 seconds

Open **Ask AI** and choose **What has Aditya built with AI?** Then select **Open Projects** to see how DebugAI separates Python syntax errors from possible logic errors.

Prefer a keyboard? Open **Terminal** and run these commands one at a time.

```text
whoami
ask what is he learning?
projects
```

## What I built

I wanted visitors to be able to ask about a project, read its implementation notes and return to their question without losing their place. Each app keeps its state while minimized. On desktop, drag a window by its title bar or double-click the bar to maximize it.

| Feature | How it works |
| --- | --- |
| [Window manager](public/app.js) | A JavaScript Map tracks open apps. Focus determines which window appears on top, and each app has a taskbar button. |
| [Ask AI](public/assistant.js) | A nearest-neighbour classifier compares the words and three-character sequences in a question with sample questions using cosine similarity. It selects a written answer and can open the matching project. |
| [Wallpaper](public/wallpaper.js) | A seeded drawing routine renders the landscape on a low-resolution canvas. The sun button switches the palette between day and night. |
| [Terminal](public/app.js) | A fixed list of commands opens apps and queries the same classifier. The terminal has no access to a system shell. |

The classifier runs in the browser and needs no API key. It can misread ambiguous questions. When the match score is too low, it suggests a different question or a way to contact me.

## Projects on the desktop

| Project | Engineering problem |
| --- | --- |
| DebugAI | Combine Python syntax checks with AI suggestions and handle provider outages. |
| JDE Report Manager | Submit reports through JD Edwards AIS, track jobs per user and preview PDF output. |
| Employee Enquiry | Manage master and detail records across 12 tabs with four reusable subforms. |
| AIS Observability | Investigate slow or failed orchestrations using performance and exception records in a read-only prototype. |

This repository contains the portfolio and its [case studies](public/projects.js). It runs independently of the enterprise systems described above.

## Run locally

Open `public/index.html` in a browser or serve the site from the repository root with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Visit [localhost on port 8000](http://127.0.0.1:8000). No package installation or build step is required.

## Verify a change

With Node.js installed, run the bundled checks from the repository root.

```sh
node check.cjs
```

The script checks referenced assets, JavaScript syntax, the résumé PDF header and 18 sample questions. If you change a project, update both [the project details](public/projects.js) and [the assistant answers](public/assistant.js).

## Hosting and fonts

[vercel.json](vercel.json) points Vercel to the static files in `public/`. The bundled [DM Sans](public/OFL.txt) and [DM Mono](public/mono-OFL.txt) fonts use the SIL Open Font License.

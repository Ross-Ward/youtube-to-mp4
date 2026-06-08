<p align="center"><img src="logo.svg" width="96" height="96" alt="YouTube to MP4 Downloader logo"></p>

<h1 align="center">YouTube to MP4 Downloader</h1>

<p align="center">Download a YouTube video as an MP4 file.</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <img alt="backend" src="https://img.shields.io/badge/needs-self--hosted%20backend-lightgrey">
</p>

---

The browser can't do this one alone (platform CORS / Terms of Service). This is an honest, documented UI plus a bring-your-own-backend hook — see below.

## Features
- Download a YouTube video as an MP4 file.
- Hand-written in plain JavaScript — **no frameworks, no libraries, no build step**.
- Free to run, honest about what needs a server.
- Available as a web app and a native desktop build.

## Run it
**Web** — just open `index.html` in a browser. No build step, no server, no install.

**Desktop** — a [Tauri](https://tauri.app) shell is included in `src-tauri/`; build a native app with `cargo tauri build` (needs Rust + the Tauri CLI).

## How it works
**Approach:** Same constraints as YouTube-to-MP3; server + legal review required.

**Built with:** Backend (yt-dlp).

## License
MIT © Ross Ward.

---
<sub>Part of <b>Foundry Tools</b> — 100 fast, private, dependency-free web utilities. Category: Media Converters & Downloaders.</sub>

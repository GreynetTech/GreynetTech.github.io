<p align="center"><img src="matinee/mark.png" alt="Matinee" width="96"></p>
<h1 align="center">Matinee</h1>
<p align="center"><b>Your own movies and shows, on every screen at home.</b></p>
<p align="center">
  <a href="https://greynettech.github.io/matinee/">Website</a> ·
  <a href="https://greynettech.github.io/matinee/why">Why Matinee?</a> ·
  <a href="https://greynettech.github.io/matinee/download">Download</a> ·
  <a href="https://greynettech.github.io/matinee/getting-started">Get started</a> ·
  <a href="https://greynettech.github.io/matinee/help">Help</a> ·
  <a href="https://github.com/GreynetTech/GreynetTech.github.io/issues">Issues</a>
</p>
<p align="center"><img src="https://img.shields.io/badge/status-beta-A8452F" alt="Status: beta"> <img src="https://img.shields.io/badge/Roku-beta-6C3C97" alt="Roku: beta"> <img src="https://img.shields.io/badge/price-free-2E7D32" alt="Price: free"></p>

<p align="center"><img src="matinee/shots/web-home.jpg" alt="Matinee Home page" width="820"></p>

---

Matinee is a media server you run yourself, with apps for Roku, Android TV, Android phones, Windows, Linux and any web
browser. It reads your own Movies, TV Shows and Anime folders and plays them anywhere in your home. There are no
accounts with us, no ads and no tracking: your library, profiles and watch history stay on your server.

> [!NOTE]
> Matinee is in beta. This repository holds the public website and is the place to report problems. The app code
> isn't published.

## Get started

| | |
|---|---|
| **Install the server** | Download it for your system on the [Download](https://greynettech.github.io/matinee/download#server) page. |
| **Set it up** | Open the server in a browser and follow first-run setup. See [Get started](https://greynettech.github.io/matinee/getting-started). |
| **Add your screens** | Install the apps below and pair each TV with a short code. |

## Apps

| Platform | Status | How to get it |
|---|---|---|
| **Server**: Windows, Ubuntu/Debian (.deb), Flatpak, Docker, TrueNAS, Unraid; ARM64 (experimental) | 0.5.0 beta | [Release 0.5.0 (build 210)](https://github.com/GreynetTech/GreynetTech.github.io/releases/tag/v0.5.0-build210) · [Download page](https://greynettech.github.io/matinee/download#server) |
| **Roku** | Beta | Access code **`JHVRZ5C`**: [steps](https://greynettech.github.io/matinee/download#roku) |
| **Android TV, phones and tablets** | Beta | From your own server: profile menu > Get the Android app. Phones and tablets can download for offline viewing. [Steps](https://greynettech.github.io/matinee/download#android) |
| **Windows** | Beta | From your own server: profile menu > Get the Windows app. [Steps](https://greynettech.github.io/matinee/download#windows) |
| **Linux desktop** (Flatpak) | Beta | [Download](https://github.com/GreynetTech/GreynetTech.github.io/releases/download/v0.5.0-build210/Matinee-0.1.0-x86_64.flatpak) |
| **Web browser** | Beta | Built into the server: open its address. |
| iPhone, iPad, Apple TV, Fire TV, smart TVs | Not yet | [Ask for it](https://github.com/GreynetTech/GreynetTech.github.io/issues) |

### Roku beta in short

1. Go to [my.roku.com/account/add](https://my.roku.com/account/add?channel=JHVRZ5C), sign in with your TV's Roku account and enter **`JHVRZ5C`**.
2. Accept the beta warning, then on the Roku go to **Settings > System > Software update > Check now**.
3. Open Matinee, enter your server's address (for example `http://192.168.1.20:8097`), and pair the TV from your
   phone: profile menu > **Pair a TV**.

Needs Roku OS 15.1 or newer. [Full steps](https://greynettech.github.io/matinee/download#roku)

## Features

**[Why Matinee?](https://greynettech.github.io/matinee/why)** — what makes it different from Plex, Emby, Jellyfin and Kodi.

<p align="center"><img src="matinee/shots/web-title.jpg" alt="Title page" width="49%"> <img src="matinee/shots/web-library.jpg" alt="Movies library" width="49%"></p>
<p align="center"><img src="matinee/shots/roku-welcome.jpg" alt="Roku welcome" width="49%"> <img src="matinee/shots/roku-pair.jpg" alt="Roku pairing code" width="49%"></p>

<sub>Screenshots use a made-up demo library.</sub>

- **Who's watching:** a profile for each person, with kids' profiles.
- **Carry on where you left off** on any screen.
- **Browse your way:** by library, genre, holiday and mood, plus Trending now and Popular on streaming, with Request on anything you don't have yet.
- **Search that understands you:** "80s horror", "christmas pixar", "netflix comedies", "like …".
- **Family filters:** mute swearing per profile, show/warn/hide content themes, household locks.
- **Offline downloads** on Android phones and tablets, synced back when you're home.
- **Anime, subbed or dubbed:** each profile picks; Matinee plays the right copy.
- **Media Integrity:** finds damaged files, clips filed as films and mislabelled episodes.
- **Set up in the browser:** first-run setup, then every setting under Admin. No config files.
- **Pair a TV with a code:** no typing passwords on a remote.
- **Hardware video conversion** with Intel, AMD or NVIDIA graphics, or on the processor when there are none.

## Getting help

| I want to... | Go to |
|---|---|
| Install or set up Matinee | [Get started](https://greynettech.github.io/matinee/getting-started) |
| Fix a common problem | [Help](https://greynettech.github.io/matinee/help) |
| Report a bug or ask for a feature | [Open an issue](https://github.com/GreynetTech/GreynetTech.github.io/issues): say which device and version, what you did and what happened |

Issues are public, so please don't include your server's address, passwords or other personal information.

## Legal

- [Privacy Policy](https://greynettech.github.io/matinee/privacy): we collect nothing; your server keeps your data.
- [Terms of Use](https://greynettech.github.io/matinee/terms): Matinee plays media you provide, and you are responsible for it.

Matinee is not affiliated with Roku, Google, Microsoft, Plex, Jellyfin or Kodi. Movie and show details and images come
from [TMDB](https://www.themoviedb.org/); Matinee uses the TMDB API but is not endorsed or certified by TMDB.
The Oswald typeface is used under the SIL Open Font License ([OFL-Oswald.txt](matinee/OFL-Oswald.txt)).

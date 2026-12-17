<p align="center"><a href="README.md">🇮🇷 فارسی</a> &nbsp;|&nbsp; <a href="README.en.md">🇬🇧 English</a></p>

# PeydaKon | Find What You Lost

**Maybe what you lost is waiting for you here!**

PeydaKon is a Persian, RTL-friendly web app for posting, searching, and following up on lost and found items in Iran. This lightweight version is built with plain HTML, CSS, and JavaScript.

<p align="center"><img src="https://github.com/user-attachments/assets/81d61396-4d12-411f-bda9-618b7bf5ec7e" alt="PeydaKon website preview" width="100%"></p>

## Live preview

[Open the GitHub Pages site](https://arrexamami.github.io/PeydaKon/) — available after Pages is enabled in the repository settings. To publish, select the `main` branch and `/ (root)` folder in **Settings → Pages**.

## Features

- Dark, Persian, RTL interface, responsive on mobile, tablet, and desktop
- Create, edit, and delete lost or found listings
- Categories for phones, bags, documents, laptops, keys, pets, and other items
- Text search and filters for city, category, and listing type
- Listing details and similar-item suggestions
- Favorites, suspicious-listing reports, and a demo contact-request action
- Dashboard metrics for listings, categories, and local activity
- Browser `localStorage` persistence with realistic Persian sample listings
- Success and error feedback, plus reduced-motion support
- No phone numbers or contact details are collected or displayed in this version

## Technology

- HTML5 and CSS3
- Vanilla JavaScript using ES modules
- Browser `localStorage`
- Vazirmatn via Google Fonts, with system font fallbacks

## Run locally

1. Clone or download this repository.
2. If your browser restricts ES modules on `file://`, run `python -m http.server 8000` from the project root.
3. Open `http://localhost:8000` in your browser.

## Project structure

```text
.
├── index.html
├── README.md
├── README.en.md
├── LICENSE
├── assets/
│   ├── icons/       # SVG brand mark and favicon
│   └── images/      # Decorative hero illustration
├── css/style.css
└── js/
    ├── app.js       # App setup and UI interactions
    ├── ads.js       # Listing operations
    ├── data.js      # Categories, cities, and sample data
    ├── search.js    # Search, filters, and similar listings
    ├── storage.js   # localStorage access
    └── ui.js        # Cards, dashboard, and notifications
```

## Privacy and limitations

This repository is a front-end demo with **no backend, user accounts, or central database**. Listings, favorites, reports, and contact requests are stored only in the current browser's `localStorage`; they are removed when browser data is cleared and are not synchronized across devices. Reports and contact requests are not sent to an administrator or listing owner. Do not use this version to exchange sensitive information or for operational public use. A production service needs authentication, a secure API and database, server-side validation, abuse controls, and a privacy policy. Do not publish sensitive information, phone numbers, or personal identifiers in a listing.

## Future work

- Secure API and database for synchronized listings
- User accounts, listing ownership, and account recovery
- Consent-based private messaging and abuse prevention
- Report moderation, content review, and admin tools
- Safe image uploads, notifications, and location search
- Automated tests and accessibility improvements

## License

Released under the MIT License. See [`LICENSE`](LICENSE) for details.

# Dream — أحلامك أقرب

Dream is an Arabic-first, RTL social app concept for people working toward personal goals. The responsive installable web app is designed for phones, tablets, and desktops.

## Run locally

Serve this folder over HTTP (service workers are not available from `file://`):

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Prototype features

- Arabic RTL interface with responsive navigation.
- Community feed with sample posts, likes, and image uploads.
- Create posts and personal goals; these are saved in the browser's local storage.
- Goal progress tracking, inspiration/discovery cards, profile view, and demo conversations.
- PWA manifest and service worker for installation and app-shell caching.

## Production work still needed

This is a front-end prototype, not a complete social network service. Accounts, secure authentication, cross-device data, real-time messaging, server-side media storage, comments, moderation/reporting, notifications, and production deployment require a backend and infrastructure. Demo conversations and discovery content are local examples; they are not connected to other users. Native iOS and Android releases would also require packaging and store setup.

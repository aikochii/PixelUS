[README.md](https://github.com/user-attachments/files/31063149/README.md)
# ✧ PixelUs ✧

Hello everyone!! 
there is a cute pixel-styled private world for couples — memories, a shared board, a chat bubble, doodles, and a "time together" counter.

Every couple who uses this site connects **their own free Google account** (Firebase + Google Drive) the first time they open it. Nothing is stored on the developer's servers, there is no shared database at all. Each couple's data lives only in the Firebase project and Drive folder that *they* create during setup:3

## ✧ Try it / Deploy your own copy

This is a 100% static site ,no backend to host, no server costs.

1. Fork or download this repo.
2. In your repo settings → **Pages** → set source to the `main` branch (root).
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
4. The first time anyone opens the link, they'll be guided through a **Setup wizard** (`setup.html`) that connects their own Firebase project and Google Drive folder — no code editing required.

## ✧ How the data works??

| Feature | Where it lives |
|---|---|
| Accounts, chat, shared board, art, memory dates | The couple's own **Firebase** project (free Spark plan is enough DW) |
| Photos & videos | The couple's own **Google Drive** folder, read through a small Google Apps Script *they* deploy (also free, from a template we provide in Setup) |
| Setup answers (config) | Saved locally in the couple's browser (`localStorage`) |

See `firestore.rules` for the recommended Firestore security rules to paste into your Firebase console during setup — it locks reads/writes to signed-in users only.

## ✧ Pages HERE>

- `index.html` – entry point, routes to Setup or Login
- `setup.html` – onboarding wizard (Firebase + Drive + start date)
- `login.html` – sign up / sign in
- `wavingpage.html` – welcome transition
- `home.html` – dashboard, love-timer, jar of notes, partner linking
- `chat.html` – private chat ("Our Bubble")
- `board.html` – shared pinboard
- `happyart.html` – shared doodle canvas
- `profile.html` – "Creator Mode" — customizable profile page + connections settings
- `memory.html` – photo/video memories pulled from Drive

## ✧ License

Feel free to use, remix, and share this template for your own relationship. If you build on it publicly, a credit back to this repo is appreciated <33 THX 

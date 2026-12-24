# Letters

A small app for writing slow letters to a few people. Each letter takes four days to arrive, like real post. It installs on your phone's Home Screen and keeps your letters in your own private place on GitHub.

## How it works, in plain words

- Every person you write to shares a **private GitHub mailbox** with you. Nobody else can see inside it.
- You write a letter, choose who it's for, and seal it. The app saves it into that person's mailbox.
- Four days later it "arrives", and the other person can open it. Their replies arrive back the same way.
- There is no company server in the middle. Your GitHub account is the post office.

A letter is stored where both of you can read it, so someone who knows their way around GitHub could, in theory, look at a letter before it "arrives". For ordinary letters between friends this is fine; just don't use it for secrets.

## Put the app online (once, about 10 minutes, on a computer)

1. Make a free account at https://github.com/signup if you don't have one.
2. Go to https://github.com/new. Name the repository `letters` exactly (lowercase), choose **Public**, and press **Create repository**.
3. Click **uploading an existing file**. Open this `letters` folder on your computer, select everything inside it, and drag it all onto the page. Press **Commit changes**.
4. Open **Settings**, then **Pages** in the side menu. Under Branch choose **main**, leave the folder as **/ (root)**, and press **Save**.
5. Wait up to 10 minutes. The app is then at `https://YOUR-USERNAME.github.io/letters/`.

"Public" means anyone can see the app's code. It does **not** mean anyone can see your letters: those live in separate private mailboxes, not here.

## Set it up on your phone

1. Open the address above in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open Letters from its new icon and follow the four setup steps: make a key on GitHub and paste it in. The key stays on your phone and is never shared.

## Writing to someone

1. On the **People** screen, type what you call them and their GitHub username, then tap **Make their mailbox**.
2. Send them the invitation the app shows you (by text or email).
3. They open the app, follow the same four setup steps, and accept your invitation. After that, letters flow both ways.

## Changing the app later

Upload the changed files to the `letters` repository the same way. The phone picks up the new version in the background, so open the app twice to see it.

## What's inside

- `index.html` — the whole app.
- `sw.js`, `manifest.webmanifest`, `icon-*.png` — what make it installable and able to open offline.

Fonts (EB Garamond, La Belle Aurore, Homemade Apple, Courier Prime, Newsreader, Figtree) load from Google Fonts.

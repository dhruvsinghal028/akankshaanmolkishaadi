# आकांक्षा संग अनमोल: wedding invitation websites

Two one-page invitations made with plain HTML, CSS and JavaScript. There is nothing to install or build.

| | Hindi card (all events) | English card (Delhi guests) |
|---|---|---|
| Folder (Vercel *Root Directory*) | `hindi-card` | `english-card` |
| Online address | https://akankshaanmolkishaadi.vercel.app | https://akanksha-weds-anmol.vercel.app |
| Content file | `hindi-card/js/config.js` | `english-card/js/config.js` |
| Events | गणेश पूजन, माता पूजन, भात, रंग-ए-हल्दी एवं स्वरुचिभोज, रिसेप्शन, फेरे | Reception & Varmala, Phere |

Each folder is complete on its own, with its own pictures, music and scripts. **A change in one folder does not change the other.** If you change a venue, a time or a map link, change it in both.

> The older files at the top of the repository (`index.html`, `delhi/` and their `css`, `js`, `assets`, `audio` folders) still power the old GitHub Pages links. Leave them until those links are retired.

## See a card on your computer
Double-click `index.html` inside `hindi-card` or `english-card`. An internet connection is needed for the fonts.

If your computer has animation effects turned off (Windows: Settings → Accessibility → Visual effects → Animation effects), the site shows its calmer version: no envelope animation, falling petals or confetti.

## Change text, dates or links
Open the card's `js/config.js` in any text editor. Change only the text inside `"quotes"` and save.

| To change | Look for |
|---|---|
| Names and parents | `couple` |
| Headings, mantras and messages | `text` |
| Date shown in the three hearts | `reveal` |
| Countdown date | `countdown`: change both `target` and `label` |
| Ceremony date, time, venue, message | `events`. `dateLabel` and `timeLabel` are what guests read. `start` and `end` set the calendar entry, so change both kinds together |
| Venue map button | `mapsUrl`: paste a Google Maps share link, or `""` to hide the button |
| Hashtags, music, share address | `hashtags`, `music`, `siteUrl` |

If a page suddenly shows only a short, plain version, a quote or comma is probably missing in `config.js`. Undo your last change.

Not controlled by `config.js`: the **WhatsApp preview** block at the top of each `index.html`, and the short fallback just below `<body>`.

## Pictures and videos
- Pictures: landscape 4:3 (1200 × 900), under about 300 KB, with no writing in them. Put them in the card's `assets/images/` and set `image` in `config.js`. File names are **case-sensitive** online.
- Videos (optional): put an MP4 in `assets/videos/`, then set `video`, for example `video: "assets/videos/bhaat.mp4"`. It plays silently while on screen, and the picture is used as its cover. Keep it short and under about 3 MB.
- Full-size source files stay in `originals/`, which is not published.

## Put the cards online with Vercel
Do this once. Afterwards, every change pushed to GitHub updates both sites automatically.

1. Go to https://vercel.com and choose **Sign Up** → **Hobby** → **Continue with GitHub**.
2. Click **Add New… → Project**. Next to `akanksha-weds-anmol`, click **Import**. If it isn't listed, click **Adjust GitHub App Permissions** and allow that repository.
3. Set up the **Hindi** project:
   - **Project Name:** `akankshaanmolkishaadi`
   - **Framework Preset:** Other
   - **Root Directory:** click **Edit**, choose `hindi-card`
   - Leave the build settings and environment variables empty, then click **Deploy**.
4. Repeat steps 2 and 3 for the **English** project, importing the same repository again:
   - **Project Name:** `akanksha-weds-anmol`
   - **Root Directory:** `english-card`
5. In each project, open **Settings → Domains** and check the address is exactly the one in the table above. If it is different, add the wanted `.vercel.app` address there. If it is taken, the preview settings and `siteUrl` must be updated to the address you do get.
6. Open each address in a private/incognito window. It should load without asking you to log in.

## WhatsApp link preview
- It works only after the site is online.
- WhatsApp remembers old previews. After changing the preview picture or text, change `?v=1` to `?v=2` in that card's `index.html`. To test, send the link with something extra at the end, such as `?x=2`.
- The picture is each card's `assets/og-image.jpg` (1200 × 630), under 300 KB.

## Check on real phones before sending
Send each live link to yourself on WhatsApp and check:
- [ ] The preview picture and title appear.
- [ ] Tapping the envelope starts the music.
- [ ] Scratching a heart does **not** scroll the page, while swiping elsewhere does.
- [ ] The share, location and calendar buttons work.
- [ ] Every map button opens the **correct** venue.

## Privacy and music
- Anyone can open the sites and the public repository, including family names and venues. The pages ask search engines not to list them, but this does not make them private.
- Make sure you are allowed to publish the music track. If it is copyrighted, the hosts can be asked to take it down.

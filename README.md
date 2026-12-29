# Curriculum table

A self-study curriculum in philosophy, mathematics, physics, chemistry, history, economics, artificial intelligence and art (drawing, Blender and real-time previs in Mira), laid out as a scrolling list of modules (also grouped by subject), with spaced-repetition review. It runs as an **Obsidian plugin** (desktop and phone), as a web page and as an Android app. `web/` holds the page itself; `obsidian/` turns it into the plugin and `app/` into the Android app.

## Obsidian plugin

The easiest way, which also keeps it up to date:

1. In Obsidian, open **Settings → Community plugins**, turn off Restricted mode if it is on, then **Browse**, find **BRAT** and install and enable it.
2. Open **Settings → BRAT → Add beta plugin**, enter `mcdearman/curriculum-table`, and press **Add plugin**.
3. In **Settings → Community plugins**, turn on **Curriculum table**.
4. Press the graduation-cap icon in the left ribbon, or run the command **Curriculum table: Open curriculum**.

Do steps 1 to 3 once on each device (computer and phone). BRAT then installs new versions as they are released.

Without BRAT: download `main.js`, `manifest.json` and `styles.css` from the [latest release](../../releases/latest) into `.obsidian/plugins/curriculum-table/` in your vault, then turn the plugin on as in step 3.

Progress is kept in `.obsidian/plugins/curriculum-table/data.json` inside the vault, so it goes wherever the vault syncs. With Obsidian Sync, turn on **Installed community plugins** and their settings in Sync's settings. When another device changes the file, the plugin merges the two, so answers given on both are kept.

To bring progress over from the Android app or the web page: there, open **Weak spots → Copy my progress**; in Obsidian, open **Weak spots**, paste it into **Paste progress** and press **Add** (or copy it and run **Curriculum table: Add progress from the clipboard**). Nothing already in Obsidian is lost.

To release a new version of the plugin: raise `version` in `manifest.json`, then **Actions → Obsidian release → Run workflow**. Every push that touches `web/` or `obsidian/` also runs the plugin in a real Obsidian on a virtual screen and saves screenshots to the `obsidian-screens` branch.

## Android app: install and update

Download the `.apk` from the [latest release](../../releases/latest) and open it on the phone.

After that the app updates itself from this repository's releases. It checks in the background twice a day and posts a notification when a new version is out; tap it to update. The footer also has **Check for updates**. The first time, Android asks you to allow the app to install apps ("Allow from this source").

An update installs over the existing app, so everything in its storage, including all progress, stays. Before installing, the app also:

- refuses an APK that has a different package name or signing key (Android would refuse it anyway, and the usual "fix", uninstalling, would delete progress);
- copies the saved progress to `files/store/before-update-VERSION/`.

Only uninstalling the app or clearing its storage removes progress. To move progress by hand, use **Weak spots → Copy my progress**, and **Add** it in the other copy.

## Sections, quizzes and finals

Every course is split into the sections of its main reading, in a file of its own (`course('ca1', {...})` in `web/course-ca1.js`), loaded by `web/index.html` before the banks. Each section has a quiz of 5 to 10 problems, and the pass mark is 80%. Taking a section's quiz brings its problems into the daily reviews. Once two sections are passed, refresher quizzes come round every few days: each one starts with the skills that have gone longest without a refresher, the final's skills first, so together they cover everything the final tests. The final exam opens when every section is passed, and passing it marks the course finished.

Maths problems are typed, not chosen. `web/answers.js` reads numbers (`3/4`, `sqrt(2)`, `pi/6`), expressions (compared at random points, so any equivalent form passes; antiderivatives up to a constant), lists, intervals and words such as `dne`. A proof is written out in full first, then held against the model proof one step at a time: steps with a key value are typed and checked, the others are marked as in the proof or missing, and it only counts as right if every step is there. Philosophy and history finals (`fin:{pick:20, q:[...]}`) draw 20 quiz questions and add their own. In maths, science, economics and AI courses (`fresh:1`) no final exam problem appears in a quiz, not even with other numbers: `node tools/test.js` checks this, along with every answer key and the quiz sizes. `node tools/check-course.js web/course-ID.js --before ids.json` checks one course file on its own.

## Progress when the curriculum changes

Progress is keyed by stable ids, not by position:

- a problem's id is its module plus a hash of its question text (or of a generated problem's title);
- a reading's id is a hash of its title.

So an update can add, remove or reorder books, sources and problems, and every one that is still there keeps its progress. Marks for removed items stay in the save, unused, and come back if the item returns.

Changing a reading's title or a problem's text gives it a new id. To reword one and keep its progress, give it its old id explicitly: a 4th element on a reading (`['New title','url','note','rk1i6bn']`), an 8th on a problem, or a 4th on a generated problem. The current ids are printed by `node tools/ids.js`.

Saves from before stable ids (version 1 of the app and the web page) used positions. `web/legacy-ids.js` maps them to the new ids and is applied automatically on load, on sync and on paste. It describes the content as it was then: never edit or regenerate it.

`node tools/test.js` checks all of this, and runs before every release.

## Releasing the Android app

1. Change the files in `web/` (and the web artifact, to keep the two the same).
2. `node tools/test.js`
3. In GitHub, open **Actions → Release → Run workflow** and enter the new version (for example `1.0.1`). Pushing a tag such as `v1.0.1` does the same.

The **Release** workflow checks that progress survives the update, builds the APK with that version, signs it and publishes the release. Version codes come from the version (2.1.0 → 20100), so every release must be higher than the last.

### Signing secrets

Every release must be signed with the **same key as the installed app**, or Android will not install it over the old one. Add these in *Settings → Secrets and variables → Actions*:

| Secret | Value |
|---|---|
| `KEYSTORE_BASE64` | the keystore file, base64 encoded (`base64 -w0 release.jks`) |
| `KEYSTORE_PASSWORD` | the keystore password |
| `KEY_ALIAS` | the key's alias |
| `KEY_PASSWORD` | the key password, if it differs from the keystore password |

Never commit the keystore. Keep a copy of it somewhere safe: without it there can be no more updates to installed copies.

The package name is `appId` in `gradle.properties`. It must match the installed app.

## Building locally

Needs JDK 17+ and the Android SDK (platform 35). With `KEYSTORE_FILE`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` set:

```
./gradlew assembleRelease
```

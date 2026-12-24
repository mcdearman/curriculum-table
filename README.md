# Curriculum table

A self-study curriculum in philosophy, mathematics, physics, chemistry, history, economics and artificial intelligence, laid out as a scrolling list of modules (also grouped by subject), with spaced-repetition review. This repository holds the Android app; `web/` holds the page itself, the same files as the web version.

## Install and update

Download the `.apk` from the [latest release](../../releases/latest) and open it on the phone.

After that the app updates itself from this repository's releases. It checks in the background twice a day and posts a notification when a new version is out; tap it to update. The footer also has **Check for updates**. The first time, Android asks you to allow the app to install apps ("Allow from this source").

An update installs over the existing app, so everything in its storage, including all progress, stays. Before installing, the app also:

- refuses an APK that has a different package name or signing key (Android would refuse it anyway, and the usual "fix", uninstalling, would delete progress);
- copies the saved progress to `files/store/before-update-VERSION/`.

Only uninstalling the app or clearing its storage removes progress. To move progress by hand, use **Weak spots → Copy my progress**, and **Add** it in the other copy.

## Progress when the curriculum changes

Progress is keyed by stable ids, not by position:

- a problem's id is its module plus a hash of its question text (or of a generated problem's title);
- a reading's id is a hash of its title.

So an update can add, remove or reorder books, sources and problems, and every one that is still there keeps its progress. Marks for removed items stay in the save, unused, and come back if the item returns.

Changing a reading's title or a problem's text gives it a new id. To reword one and keep its progress, give it its old id explicitly: a 4th element on a reading (`['New title','url','note','rk1i6bn']`), an 8th on a problem, or a 4th on a generated problem. The current ids are printed by `node tools/ids.js`.

Saves from before stable ids (version 1 of the app and the web page) used positions. `web/legacy-ids.js` maps them to the new ids and is applied automatically on load, on sync and on paste. It describes the content as it was then: never edit or regenerate it.

`node tools/test.js` checks all of this, and runs before every release.

## Releasing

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

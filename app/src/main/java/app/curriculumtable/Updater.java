package app.curriculumtable;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.app.ProgressDialog;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.widget.Toast;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Arrays;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Updates the app from the GitHub releases of BuildConfig.UPDATE_REPO.
 * A release is used when its tag (vMAJOR.MINOR.PATCH) is newer than this build and it has an .apk asset.
 * The new APK installs over this one, so the app's files (and all progress) stay as they are.
 */
final class Updater {
    private static final long DAY = 24L * 3600 * 1000;
    private final Activity act;
    private final Store store;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final SharedPreferences prefs;
    private volatile boolean busy;
    private String pendingUrl, pendingVersion;
    /** What the Updates section shows (idle, checking, latest, available, none, private, limited, offline or error), and the release found. */
    private volatile String status = "idle";
    private volatile Release found;
    interface Listener { void changed(String json); }
    private Listener listener;

    Updater(Activity act, Store store) {
        this.act = act;
        this.store = store;
        prefs = act.getSharedPreferences("updates", Context.MODE_PRIVATE);
    }

    /** A newer release: its tag, APK link and notes. */
    static final class Release { String tag, url, notes; }

    /** The latest release if it is newer than this build and has an APK, else null. */
    static Release latest(Context ctx) throws Exception {
        // Other releases share this repository (test pre-releases, Obsidian plugin releases tagged without "v"),
        // so take the newest full release tagged vX.Y.Z that has an APK, not just GitHub's "latest".
        JSONArray all = new JSONArray(get("https://api.github.com/repos/" + BuildConfig.UPDATE_REPO + "/releases?per_page=50"));
        ctx.getSharedPreferences("updates", Context.MODE_PRIVATE).edit().putLong("checked", System.currentTimeMillis()).apply();
        Release best = null;
        for (int k = 0; k < all.length(); k++) {
            JSONObject rel = all.getJSONObject(k);
            String tag = rel.optString("tag_name");
            if (rel.optBoolean("prerelease") || rel.optBoolean("draft") || !tag.matches("v\\d+\\.\\d+\\.\\d+")) continue;
            String url = null;
            JSONArray as = rel.optJSONArray("assets");
            for (int i = 0; as != null && i < as.length(); i++) {
                JSONObject a = as.getJSONObject(i);
                if (a.optString("name").endsWith(".apk")) { url = a.optString("browser_download_url"); break; }
            }
            if (url == null || (best != null && compare(tag, best.tag) <= 0)) continue;
            best = new Release();
            best.tag = tag; best.url = url; best.notes = rel.optString("body", "").trim();
        }
        if (best == null) throw new NoRelease();
        return compare(best.tag, BuildConfig.VERSION_NAME) <= 0 ? null : best;
    }

    void listen(Listener l) { listener = l; }

    /** The state as JSON, for the page. */
    String state() {
        try {
            JSONObject o = new JSONObject().put("status", status).put("current", BuildConfig.VERSION_NAME);
            Release r = found;
            if (r != null) o.put("tag", r.tag.replaceFirst("^[vV]", "")).put("notes", r.notes);
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    private void set(String st) {
        status = st;
        String j = state();
        ui.post(() -> { if (listener != null) listener.changed(j); });
    }

    /** Asks GitHub for the latest release. The result shows in the app's Updates section, never as a system notification. */
    void check() {
        if (busy) return;
        busy = true;
        set("checking");
        new Thread(() -> {
            try {
                found = latest(act);
                set(found == null ? "latest" : "available");
            } catch (NoRelease e) {
                set("none");
            } catch (HttpError e) {
                // GitHub answers 404 for /releases/latest when the repository has no full release yet
                // (pre-releases don't count), and also when the repository is private or gone.
                if (e.code == 404) set(reachable() ? "none" : "private");
                else if (e.code == 403 || e.code == 429) set("limited");
                else set("error");
            } catch (Exception e) {
                set("offline");
            } finally {
                busy = false;
            }
        }).start();
    }

    /** Whether the repository itself answers, to tell "no release yet" from "repository not reachable". */
    private static boolean reachable() {
        try { get("https://api.github.com/repos/" + BuildConfig.UPDATE_REPO); return true; } catch (Exception e) { return false; }
    }

    /** The repository answered, but has no full app release yet. */
    static final class NoRelease extends IOException { NoRelease() { super("no release"); } }

    /** A non-2xx answer from GitHub, as opposed to no connection at all. */
    static final class HttpError extends IOException {
        final int code;
        HttpError(int code) { super("HTTP " + code); this.code = code; }
    }

    /** The Update button in the Updates section. */
    void installFound() {
        Release r = found;
        if (r != null) start(r.url, r.tag);
    }

    /** Called from onResume: carries on after the user allowed installs in Settings. */
    void resume() {
        if (pendingUrl != null && canInstall()) { String u = pendingUrl, v = pendingVersion; pendingUrl = null; start(u, v); }
    }

    private boolean canInstall() {
        return act.getPackageManager().canRequestPackageInstalls();
    }

    private void start(String url, String version) {
        if (!canInstall()) {
            pendingUrl = url;
            pendingVersion = version;
            new AlertDialog.Builder(act)
                    .setTitle("Allow updates")
                    .setMessage("To install updates, allow Curriculum table to install apps. Turn on \"Allow from this source\", then come back.")
                    .setPositiveButton("Open settings", (d, w) -> act.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + act.getPackageName()))))
                    .setNegativeButton("Cancel", (d, w) -> pendingUrl = null)
                    .show();
            return;
        }
        ProgressDialog pd = new ProgressDialog(act);
        pd.setMessage("Downloading " + version + "…");
        pd.setProgressStyle(ProgressDialog.STYLE_HORIZONTAL);
        pd.setCancelable(false);
        pd.show();
        new Thread(() -> {
            File apk = new File(act.getCacheDir(), "update.apk");
            try {
                download(url, apk, p -> ui.post(() -> pd.setProgress(p)));
                String err = verify(apk);
                if (err != null) { ui.post(pd::dismiss); alert(err); return; }
                store.snapshot(BuildConfig.VERSION_NAME);
                install(apk);
                ui.post(pd::dismiss);
            } catch (Exception e) {
                ui.post(pd::dismiss);
                toast("The download failed. Try again later.");
            }
        }).start();
    }

    /** Refuses an APK that would not install over this one, so nobody is led to uninstall and lose progress. */
    private String verify(File apk) throws Exception {
        PackageManager pm = act.getPackageManager();
        int flag = Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES;
        PackageInfo neu = pm.getPackageArchiveInfo(apk.getPath(), flag), me = pm.getPackageInfo(act.getPackageName(), flag);
        if (neu == null) return "The downloaded file is not a valid app.";
        if (!act.getPackageName().equals(neu.packageName))
            return "This release is for a different app (" + neu.packageName + "), so it was not installed.";
        if (!Arrays.equals(signers(neu), signers(me)))
            return "This release is signed with a different key from the installed app. Android would refuse it, so it was not installed. Your progress is unchanged.";
        return null;
    }

    @SuppressWarnings("deprecation")
    private static Signature[] signers(PackageInfo p) {
        if (Build.VERSION.SDK_INT >= 28 && p.signingInfo != null)
            return p.signingInfo.hasMultipleSigners() ? p.signingInfo.getApkContentsSigners() : p.signingInfo.getSigningCertificateHistory();
        return p.signatures;
    }

    private void install(File apk) throws IOException {
        PackageInstaller pi = act.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        sp.setAppPackageName(act.getPackageName());
        if (Build.VERSION.SDK_INT >= 31) sp.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
        int id = pi.createSession(sp);
        try (PackageInstaller.Session s = pi.openSession(id)) {
            try (OutputStream o = s.openWrite("app.apk", 0, apk.length()); InputStream in = new FileInputStream(apk)) {
                byte[] b = new byte[65536];
                for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
                s.fsync(o);
            }
            Intent i = new Intent(act, InstallReceiver.class);
            int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            s.commit(PendingIntent.getBroadcast(act, id, i, fl).getIntentSender());
        }
    }

    interface Progress { void at(int percent); }

    private static void download(String url, File to, Progress p) throws IOException {
        HttpURLConnection c = open(url);
        long len = c.getContentLengthLong(), done = 0;
        try (InputStream in = c.getInputStream(); OutputStream o = new FileOutputStream(to)) {
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) {
                o.write(b, 0, n);
                done += n;
                if (len > 0) p.at((int) (done * 100 / len));
            }
        } finally { c.disconnect(); }
    }

    private static String get(String url) throws IOException {
        HttpURLConnection c = open(url);
        c.setRequestProperty("Accept", "application/vnd.github+json");
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
            return o.toString("UTF-8");
        } finally { c.disconnect(); }
    }

    private static HttpURLConnection open(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "curriculum-table-android");
        int code = c.getResponseCode();
        if (code / 100 != 2) { c.disconnect(); throw new HttpError(code); }
        return c;
    }

    /** Compares versions such as v2.1.0 and 2.0.3, number by number. */
    static int compare(String a, String b) {
        String[] x = a.replaceFirst("^[vV]", "").split("[.-]"), y = b.replaceFirst("^[vV]", "").split("[.-]");
        for (int i = 0; i < Math.max(x.length, y.length); i++) {
            int p = i < x.length ? num(x[i]) : 0, q = i < y.length ? num(y[i]) : 0;
            if (p != q) return Integer.compare(p, q);
        }
        return 0;
    }

    private static int num(String s) {
        try { return Integer.parseInt(s.replaceAll("\\D.*", "")); } catch (Exception e) { return 0; }
    }

    private void toast(String s) { ui.post(() -> Toast.makeText(act, s, Toast.LENGTH_LONG).show()); }
    private void alert(String s) { ui.post(() -> new AlertDialog.Builder(act).setMessage(s).setPositiveButton("OK", null).show()); }
}

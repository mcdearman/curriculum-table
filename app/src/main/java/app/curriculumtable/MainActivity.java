package app.curriculumtable;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;
    private Store store;
    private Updater updater;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        store = new Store(this);
        updater = new Updater(this, store);
        web = new WebView(this);
        web.setBackgroundColor(0xFF131316);
        // Keep the page clear of the status and navigation bars (edge to edge is the default from Android 15).
        // A WebView draws its page under its own padding, so the padding goes on a frame around it.
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF131316);
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener((v, in) -> {
            int t, l, r, b;
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                t = i.top; l = i.left; r = i.right; b = i.bottom;
            } else {
                t = in.getSystemWindowInsetTop(); l = in.getSystemWindowInsetLeft(); r = in.getSystemWindowInsetRight(); b = in.getSystemWindowInsetBottom();
            }
            v.setPadding(l, t, r, b);
            return in;
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        web.addJavascriptInterface(new StoreBridge(), "AndroidStore");
        web.addJavascriptInterface(new UpdateBridge(), "AndroidUpdate");
        web.setWebViewClient(new WebViewClient() {
            // The page's own files open here; reading links open in the browser.
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        setContentView(root);
        root.requestApplyInsets();
        if (saved != null) web.restoreState(saved);
        else web.loadUrl("file:///android_asset/index.html");
        // Extras: none of these may stop the app from opening.
        updater.listen(json -> web.evaluateJavascript("window.appUpdate&&appUpdate(" + json + ")", null));
        try { updater.check(); } catch (Exception ignored) { }
        // Older versions checked in the background and posted a system notification; updates now show inside the app.
        try { getSystemService(android.app.job.JobScheduler.class).cancel(1); } catch (Exception ignored) { }
        try { getSystemService(android.app.NotificationManager.class).cancel(1); } catch (Exception ignored) { }
        showLastCrash();
    }

    /** If the app crashed last time, shows what happened, with a button to copy it for a bug report. */
    private void showLastCrash() {
        java.io.File f = App.crashFile(this);
        if (!f.exists()) return;
        String text;
        try { text = new String(java.nio.file.Files.readAllBytes(f.toPath()), java.nio.charset.StandardCharsets.UTF_8); }
        catch (Exception e) { text = ""; }
        f.delete();
        String t = text;
        new android.app.AlertDialog.Builder(this)
                .setTitle("The app closed unexpectedly last time")
                .setMessage("Your progress is safe. Copy the details to report the problem.\n\n" + (t.length() > 1500 ? t.substring(0, 1500) + "…" : t))
                .setPositiveButton("Copy details", (d, w) -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("Crash report", t)))
                .setNegativeButton("Close", null)
                .show();
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onResume() { super.onResume(); updater.resume(); }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    /** window.AndroidStore, used by index.html in place of localStorage. */
    final class StoreBridge {
        @JavascriptInterface public String load(String key, boolean backup) { return store.load(key, backup); }
        @JavascriptInterface public boolean save(String key, String json) { return store.save(key, json); }
        @JavascriptInterface public void copy(String text) {
            ClipboardManager cm = getSystemService(ClipboardManager.class);
            cm.setPrimaryClip(ClipData.newPlainText("Curriculum progress", text));
        }
    }

    /** window.AndroidUpdate: the Updates section. The app calls window.appUpdate(state) whenever the state changes. */
    final class UpdateBridge {
        @JavascriptInterface public String version() { return BuildConfig.VERSION_NAME; }
        @JavascriptInterface public String state() { return updater.state(); }
        @JavascriptInterface public void check() { runOnUiThread(updater::check); }
        @JavascriptInterface public void install() { runOnUiThread(updater::installFound); }
    }
}

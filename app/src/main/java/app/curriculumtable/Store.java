package app.curriculumtable;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

/**
 * Progress storage in the app's private files (files/store/KEY.json, with KEY.json.bak as the previous save).
 * Android keeps these files when the app is updated in place, so updates never touch progress.
 * Only uninstalling the app, or clearing its storage, removes them.
 */
final class Store {
    private final File dir;
    private final Context ctx;

    Store(Context ctx) {
        this.ctx = ctx;
        dir = new File(ctx.getFilesDir(), "store");
        dir.mkdirs();
    }

    private static String clean(String key) { return key.replaceAll("[^A-Za-z0-9_.-]", "_"); }
    private File main(String key) { return new File(dir, clean(key) + ".json"); }
    private File bak(String key) { return new File(dir, clean(key) + ".json.bak"); }

    synchronized String load(String key, boolean backup) {
        File f = backup ? bak(key) : main(key);
        if (f.exists()) return read(f);
        if (!backup && !bak(key).exists()) {
            // First run of this build: pick up progress an earlier build of the app saved somewhere else.
            String old = null;
            try { old = findLegacy(key); } catch (Exception ignored) { }
            if (old != null && save(key, old)) return old;
        }
        return null;
    }

    /** Writes to a temporary file, syncs it, then swaps it in, keeping the previous save as the backup. */
    synchronized boolean save(String key, String json) {
        File m = main(key), b = bak(key), t = new File(dir, clean(key) + ".tmp");
        try (FileOutputStream o = new FileOutputStream(t)) {
            o.write(json.getBytes(StandardCharsets.UTF_8));
            o.getFD().sync();
        } catch (IOException e) {
            t.delete();
            return false;
        }
        if (m.exists()) { b.delete(); if (!m.renameTo(b)) return false; }
        return t.renameTo(m);
    }

    /** Copies every save into store/before-update-CODE/ before an update is installed. */
    synchronized void snapshot(String label) {
        File[] fs = dir.listFiles();
        if (fs == null) return;
        File to = new File(dir, "before-update-" + label);
        to.mkdirs();
        for (File f : fs) if (f.isFile() && f.getName().endsWith(".json")) copy(f, new File(to, f.getName()));
    }

    // Looks in the places an earlier build may have used: loose files named after the key,
    // and SharedPreferences. Takes the newest that parses as saved progress.
    private String findLegacy(String key) {
        List<File> cands = new ArrayList<>();
        collect(ctx.getFilesDir(), key, cands, 0);
        String best = null;
        long bestT = -1;
        for (File f : cands) {
            String s = read(f);
            if (isProgress(s) && f.lastModified() > bestT) { best = s; bestT = f.lastModified(); }
        }
        if (best != null) return best;
        File prefs = new File(ctx.getApplicationInfo().dataDir, "shared_prefs");
        String[] names = prefs.list();
        if (names != null) for (String n : names) {
            if (!n.endsWith(".xml")) continue;
            SharedPreferences p = ctx.getSharedPreferences(n.substring(0, n.length() - 4), Context.MODE_PRIVATE);
            Object v = p.getAll().get(key);
            if (v instanceof String && isProgress((String) v)) return (String) v;
        }
        return null;
    }

    private void collect(File d, String key, List<File> out, int depth) {
        File[] fs = d.listFiles();
        if (fs == null || depth > 3) return;
        for (File f : fs) {
            if (f.isDirectory()) { if (!f.equals(dir)) collect(f, key, out, depth + 1); }
            else if (f.getName().startsWith(key) && !f.getName().startsWith(key + "-session")) out.add(f);
        }
    }

    private static boolean isProgress(String s) {
        try { return s != null && new JSONObject(s).has("items"); } catch (Exception e) { return false; }
    }

    private static String read(File f) {
        try (InputStream in = new FileInputStream(f)) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
            return o.toString("UTF-8");
        } catch (IOException e) { return null; }
    }

    private static void copy(File a, File b) {
        try (InputStream in = new FileInputStream(a); OutputStream o = new FileOutputStream(b)) {
            byte[] buf = new byte[8192];
            for (int n; (n = in.read(buf)) > 0; ) o.write(buf, 0, n);
        } catch (IOException ignored) { }
    }
}

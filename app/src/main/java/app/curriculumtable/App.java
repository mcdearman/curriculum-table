package app.curriculumtable;

import android.app.Application;
import java.io.File;
import java.io.FileWriter;
import java.io.PrintWriter;
import java.io.StringWriter;

/** Keeps the details of a crash, so the next start can show them and they can be reported. */
public class App extends Application {
    static File crashFile(android.content.Context c) { return new File(c.getFilesDir(), "last-crash.txt"); }

    @Override public void onCreate() {
        super.onCreate();
        Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((t, e) -> {
            try (FileWriter w = new FileWriter(crashFile(this))) {
                StringWriter s = new StringWriter();
                e.printStackTrace(new PrintWriter(s));
                w.write("Curriculum table " + BuildConfig.VERSION_NAME + ", Android " + android.os.Build.VERSION.RELEASE
                        + " (API " + android.os.Build.VERSION.SDK_INT + "), " + android.os.Build.MANUFACTURER + " " + android.os.Build.MODEL
                        + "\n\n" + s);
            } catch (Exception ignored) { }
            if (prev != null) prev.uncaughtException(t, e);
        });
    }
}

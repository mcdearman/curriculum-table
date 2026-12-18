package app.curriculumtable;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

/**
 * Posts a notification when a newer release is out; tapping it opens the app's update screen.
 * A background job checks twice a day, so the notification comes even when the app is closed.
 */
public class UpdateNotice extends JobService {
    private static final String CHANNEL = "updates";
    private static final int ID = 1, JOB = 1;

    static void schedule(Context ctx) {
        JobScheduler js = ctx.getSystemService(JobScheduler.class);
        if (js.getPendingJob(JOB) != null) return;
        js.schedule(new JobInfo.Builder(JOB, new ComponentName(ctx, UpdateNotice.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPeriodic(12 * 3600 * 1000L)
                .setPersisted(true)
                .build());
    }

    @Override public boolean onStartJob(JobParameters p) {
        new Thread(() -> {
            try { Updater.Release r = Updater.latest(this); if (r != null) post(this, r); } catch (Exception ignored) { }
            jobFinished(p, false);
        }).start();
        return true;
    }

    @Override public boolean onStopJob(JobParameters p) { return true; }

    /** Notifies once per version. */
    static void post(Context ctx, Updater.Release r) {
        SharedPreferences prefs = ctx.getSharedPreferences("updates", Context.MODE_PRIVATE);
        if (r.tag.equals(prefs.getString("notified", ""))) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel(CHANNEL, "App updates", NotificationManager.IMPORTANCE_DEFAULT));
        if (!nm.areNotificationsEnabled()) return;
        Intent open = new Intent(ctx, MainActivity.class)
                .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP)
                .putExtra("update_url", r.url).putExtra("update_tag", r.tag).putExtra("update_notes", r.notes);
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        nm.notify(ID, new Notification.Builder(ctx, CHANNEL)
                .setSmallIcon(R.drawable.ic_notify)
                .setContentTitle("Curriculum table " + r.tag.replaceFirst("^v", "") + " is available")
                .setContentText("Tap to update. Your progress stays as it is.")
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build());
        prefs.edit().putString("notified", r.tag).apply();
    }

    static void cancel(Context ctx) { ctx.getSystemService(NotificationManager.class).cancel(ID); }
}

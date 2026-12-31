package com.prasanna.cadence;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {

    private static final String VIRTUAL_HOST = "appassets.cadence.local";
    private static final String START_URL = "https://" + VIRTUAL_HOST + "/index.html";
    private static final int FILE_CHOOSER_REQUEST = 1001;

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        webView.setBackgroundColor(Color.parseColor("#FBF7F0"));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(new CadenceBridge(), "CadenceNative");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && VIRTUAL_HOST.equals(uri.getHost())) {
                    String path = uri.getPath();
                    if (path == null || path.equals("/") || path.isEmpty()) {
                        path = "/index.html";
                    }
                    if (path.startsWith("/")) {
                        path = path.substring(1);
                    }
                    // Serve OTA file from filesDir/ota first, falling back to bundled assets/www
                    return serveLocalAsset(path);
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String host = uri.getHost();
                if (VIRTUAL_HOST.equals(host)) {
                    return false;
                }
                // External links (GitHub Releases, etc.) open in phone browser
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    startActivity(intent);
                } catch (Exception ignored) {
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("OK", (d, w) -> result.confirm())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("Yes", (d, w) -> result.confirm())
                        .setNegativeButton("Cancel", (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = params.createIntent();
                    startActivityForResult(intent, FILE_CHOOSER_REQUEST);
                    return true;
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
            }
        });

        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimetype, long contentLength) {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    startActivity(intent);
                } catch (Exception ignored) {
                }
            }
        });

        setContentView(webView);
        webView.loadUrl(START_URL);
    }

    private WebResourceResponse serveLocalAsset(String path) {
        String mime = guessMime(path);
        String encoding = mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json") || mime.contains("svg")
                ? "UTF-8" : null;

        // 1. Check live OTA folder first
        try {
            File otaDir = new File(getFilesDir(), "ota");
            File candidate = new File(otaDir, path);
            if (candidate.getCanonicalPath().startsWith(otaDir.getCanonicalPath()) && candidate.isFile()) {
                return new WebResourceResponse(mime, encoding, new FileInputStream(candidate));
            }
        } catch (Exception ignored) {
        }

        // 2. Fallback to bundled APK assets/www/
        try {
            InputStream is = getAssets().open("www/" + path);
            return new WebResourceResponse(mime, encoding, is);
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                    new ByteArrayInputStream("Not found".getBytes(StandardCharsets.UTF_8)));
        }
    }

    private String guessMime(String path) {
        String lower = path.toLowerCase();
        if (lower.endsWith(".html")) return "text/html";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".js")) return "application/javascript";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private byte[] downloadBytes(String urlStr) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setConnectTimeout(15000);
        conn.setReadTimeout(20000);
        conn.setUseCaches(false);
        conn.setRequestProperty("Cache-Control", "no-cache");
        int code = conn.getResponseCode();
        if (code < 200 || code >= 300) {
            conn.disconnect();
            throw new Exception("HTTP " + code + " for " + urlStr);
        }
        try (InputStream is = conn.getInputStream(); ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) != -1) {
                bos.write(buf, 0, n);
            }
            return bos.toByteArray();
        } finally {
            conn.disconnect();
        }
    }

    private void deleteRecursive(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] children = f.listFiles();
            if (children != null) {
                for (File child : children) deleteRecursive(child);
            }
        }
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private class CadenceBridge {

        @JavascriptInterface
        public boolean isAndroidApk() {
            return true;
        }

        @JavascriptInterface
        public String getInstalledVersion() {
            try {
                File otaVer = new File(new File(getFilesDir(), "ota"), "version.json");
                if (otaVer.isFile()) {
                    try (FileInputStream fis = new FileInputStream(otaVer);
                         ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                        byte[] buf = new byte[2048];
                        int n;
                        while ((n = fis.read(buf)) != -1) bos.write(buf, 0, n);
                        return bos.toString("UTF-8");
                    }
                }
            } catch (Exception ignored) {
            }
            try (InputStream is = getAssets().open("www/version.json");
                 ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                byte[] buf = new byte[2048];
                int n;
                while ((n = is.read(buf)) != -1) bos.write(buf, 0, n);
                return bos.toString("UTF-8");
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public String downloadUpdate(String baseUrl, String manifestJson) {
            File staging = new File(getFilesDir(), "ota_staging");
            File target = new File(getFilesDir(), "ota");
            File backup = new File(getFilesDir(), "ota_backup");
            try {
                String cleanBase = baseUrl.replaceAll("/+$", "");
                JSONObject manifest = new JSONObject(manifestJson);
                JSONArray files = manifest.optJSONArray("files");
                if (files == null || files.length() == 0) {
                    files = new JSONArray(new String[]{"index.html", "styles.css", "app.js", "manifest.json", "icon.svg", "sw.js"});
                }

                deleteRecursive(staging);
                if (!staging.mkdirs()) {
                    throw new Exception("Could not create staging folder");
                }

                long bust = System.currentTimeMillis();
                for (int i = 0; i < files.length(); i++) {
                    String name = files.getString(i);
                    if (name.contains("..") || name.startsWith("/")) {
                        throw new Exception("Invalid file path in manifest: " + name);
                    }
                    byte[] data = downloadBytes(cleanBase + "/" + name + "?t=" + bust);
                    if (data.length == 0) {
                        throw new Exception("Empty file downloaded: " + name);
                    }
                    File out = new File(staging, name);
                    File parent = out.getParentFile();
                    if (parent != null && !parent.exists()) {
                        //noinspection ResultOfMethodCallIgnored
                        parent.mkdirs();
                    }
                    try (FileOutputStream fos = new FileOutputStream(out)) {
                        fos.write(data);
                    }
                }

                // Save active version.json into staging
                try (FileOutputStream fos = new FileOutputStream(new File(staging, "version.json"))) {
                    fos.write(manifest.toString(2).getBytes(StandardCharsets.UTF_8));
                }

                // Atomic swap: ota -> ota_backup, staging -> ota
                deleteRecursive(backup);
                if (target.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    target.renameTo(backup);
                }
                if (!staging.renameTo(target)) {
                    if (backup.exists()) {
                        //noinspection ResultOfMethodCallIgnored
                        backup.renameTo(target);
                    }
                    throw new Exception("Failed to activate update bundle");
                }
                deleteRecursive(backup);

                JSONObject ok = new JSONObject();
                ok.put("ok", true);
                return ok.toString();
            } catch (Exception e) {
                deleteRecursive(staging);
                try {
                    JSONObject err = new JSONObject();
                    err.put("ok", false);
                    err.put("error", e.getMessage() != null ? e.getMessage() : "Unknown error");
                    return err.toString();
                } catch (Exception ignored) {
                    return "{\"ok\":false,\"error\":\"Update failed\"}";
                }
            }
        }

        @JavascriptInterface
        public boolean resetOta() {
            deleteRecursive(new File(getFilesDir(), "ota"));
            return true;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_CHOOSER_REQUEST) {
            if (filePathCallback == null) return;
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                String dataStr = data.getDataString();
                if (dataStr != null) {
                    results = new Uri[]{Uri.parse(dataStr)};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        // Close open sheet first if any; otherwise navigate back or exit
        webView.evaluateJavascript(
                "(function(){var s=document.querySelector('.sheet.open');if(s){document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return 'closed';}return 'none';})()",
                value -> {
                    if ("\"closed\"".equals(value)) return;
                    if (webView.canGoBack()) webView.goBack();
                    else super.onBackPressed();
                }
        );
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}

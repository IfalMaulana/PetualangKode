package com.game.coding;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setMediaPlaybackRequiresUserGesture(false);
        web.loadUrl("file:///android_asset/game_coding.html");
        setContentView(web);
    }

    // Musik berhenti saat aplikasi ditinggalkan
    @Override
    protected void onPause() {
        super.onPause();
        web.evaluateJavascript("if(window.jeda)jeda(true)", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.evaluateJavascript("if(window.jeda)jeda(false)", null);
    }
}

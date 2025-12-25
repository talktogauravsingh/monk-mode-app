package com.monkmode;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;
import androidx.annotation.Nullable;

public class LockScreenActivity extends Activity {

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_lock_screen);

        TextView reasonText = findViewById(R.id.lock_reason);
        // We could pass the reason via Intent
        
        Button btnUnlock = findViewById(R.id.btn_back_home);
        btnUnlock.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                // Go back to Home (Launcher) or MonkMode App
                Intent startMain = new Intent(Intent.ACTION_MAIN);
                startMain.addCategory(Intent.CATEGORY_HOME);
                startMain.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(startMain);
                finish();
            }
        });
    }

    @Override
    public void onBackPressed() {
        // Prevent back button from closing lock screen easily
        // But strict blocking might require more aggressive handling
        // For now, do nothing
    }
}

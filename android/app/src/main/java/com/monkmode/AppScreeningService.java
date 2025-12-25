package com.monkmode;

import android.accessibilityservice.AccessibilityService;
import android.view.accessibility.AccessibilityEvent;
import android.content.Intent;
import android.util.Log;

public class AppScreeningService extends AccessibilityService {

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        if (event.getEventType() == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) {
            if (event.getPackageName() != null) {
                String packageName = event.getPackageName().toString();
                Log.d("MonkMode", "Detected app: " + packageName);
                
                if (AppBlockerModule.isBlockingEnabled && AppBlockerModule.blockedPackages.contains(packageName)) {
                    Log.d("MonkMode", "Blocking app: " + packageName);
                    // Launch Lock Screen
                    Intent lockIntent = new Intent(this, LockScreenActivity.class);
                    lockIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(lockIntent);
                }
            }
        }
    }

    @Override
    public void onInterrupt() {
        // Service interrupted
    }
}

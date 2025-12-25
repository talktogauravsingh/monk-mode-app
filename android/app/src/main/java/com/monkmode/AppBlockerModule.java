package com.monkmode;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import java.util.Map;
import java.util.HashMap;
import android.content.Intent;
import android.provider.Settings;
import android.widget.Toast;
import android.content.Context;
import java.util.HashSet;
import java.util.Set;

public class AppBlockerModule extends ReactContextBaseJavaModule {
    private static ReactApplicationContext reactContext;
    public static Set<String> blockedPackages = new HashSet<>();
    public static boolean isBlockingEnabled = true;

    AppBlockerModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
    }

    @Override
    public String getName() {
        return "AppBlocker";
    }

    @ReactMethod
    public void setBlockedApps(com.facebook.react.bridge.ReadableArray packageNames) {
        blockedPackages.clear();
        for (int i = 0; i < packageNames.size(); i++) {
            blockedPackages.add(packageNames.getString(i));
        }
    }

    @ReactMethod
    public void setBlockingEnabled(boolean enabled) {
        isBlockingEnabled = enabled;
    }

    @ReactMethod
    public void openAccessibilitySettings() {
        Intent intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        reactContext.startActivity(intent);
    }

    @ReactMethod
    public void getInstalledApps(com.facebook.react.bridge.Promise promise) {
        try {
            java.util.List<android.content.pm.PackageInfo> packages = reactContext.getPackageManager().getInstalledPackages(0);
            com.facebook.react.bridge.WritableArray array = com.facebook.react.bridge.Arguments.createArray();
            for (android.content.pm.PackageInfo pkg : packages) {
                // Filter: Only include apps that can be launched
                if (reactContext.getPackageManager().getLaunchIntentForPackage(pkg.packageName) != null) {
                    com.facebook.react.bridge.WritableMap map = com.facebook.react.bridge.Arguments.createMap();
                    map.putString("packageName", pkg.packageName);
                    map.putString("label", pkg.applicationInfo.loadLabel(reactContext.getPackageManager()).toString());
                    array.pushMap(map);
                }
            }
            promise.resolve(array);
        } catch (Exception e) {
            promise.reject("ERR_PACKAGES", e);
        }
    }
}

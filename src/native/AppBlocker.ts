import { NativeModules, Platform } from 'react-native';

export interface AppItem {
    packageName: string;
    label: string;
}

interface AppBlockerInterface {
    setBlockedApps(packageNames: string[]): void;
    setBlockingEnabled(enabled: boolean): void;
    openAccessibilitySettings(): void;
    getInstalledApps(): Promise<AppItem[]>;
}

const defaultAppBlocker: AppBlockerInterface = {
    setBlockedApps: () => { },
    setBlockingEnabled: () => { },
    openAccessibilitySettings: () => { },
    getInstalledApps: async () => [],
};

let AppBlockerModule = defaultAppBlocker;

if (Platform.OS === 'android') {
    try {
        if (NativeModules.AppBlocker) {
            AppBlockerModule = NativeModules.AppBlocker;
        } else {
            console.warn("NativeModules.AppBlocker is null/undefined. Rebuild native app.");
        }
    } catch (e) {
        console.error("Error accessing NativeModules.AppBlocker:", e);
    }
}

export default AppBlockerModule as AppBlockerInterface;

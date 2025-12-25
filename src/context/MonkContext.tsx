import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppBlocker, { AppItem } from '../native/AppBlocker';

interface Goal {
    id: string;
    title: string;
    durationMinutes: number;
    completed: boolean;
    createdAt: number;
}

interface MonkContextType {
    blockedApps: string[];
    goals: Goal[];
    toggleBlockedApp: (packageName: string) => void;
    addGoal: (title: string, duration: number) => void;
    completeGoal: (id: string) => void;
    isAccessibilityEnabled: boolean;
}

const MonkContext = createContext<MonkContextType | undefined>(undefined);

export const MonkProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [blockedApps, setBlockedApps] = useState<string[]>([]);
    const [goals, setGoals] = useState<Goal[]>([]);

    const checkUnlockStatus = async () => {
        const storedUnlockEnd = await AsyncStorage.getItem('unlockEndTime');
        if (storedUnlockEnd) {
            const endTime = parseInt(storedUnlockEnd, 10);
            if (Date.now() < endTime) {
                AppBlocker.setBlockingEnabled(false);
                // Schedule re-lock
                const remaining = endTime - Date.now();
                setTimeout(() => {
                    AppBlocker.setBlockingEnabled(true);
                    AsyncStorage.removeItem('unlockEndTime');
                }, remaining);
            } else {
                // Timer expired
                AppBlocker.setBlockingEnabled(true);
                AsyncStorage.removeItem('unlockEndTime');
            }
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        // Check timer on mount and restore state
        checkUnlockStatus();
        const interval = setInterval(checkUnlockStatus, 1000 * 60); // Check every minute
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Sync with native module whenever blocked list changes
        AppBlocker.setBlockedApps(blockedApps);
        saveData();
    }, [blockedApps, goals]);

    const loadData = async () => {
        const storedApps = await AsyncStorage.getItem('blockedApps');
        const storedGoals = await AsyncStorage.getItem('goals');
        if (storedApps) setBlockedApps(JSON.parse(storedApps));
        if (storedGoals) setGoals(JSON.parse(storedGoals));
    };

    const saveData = async () => {
        await AsyncStorage.setItem('blockedApps', JSON.stringify(blockedApps));
        await AsyncStorage.setItem('goals', JSON.stringify(goals));
    };

    const toggleBlockedApp = (packageName: string) => {
        setBlockedApps(prev =>
            prev.includes(packageName)
                ? prev.filter(p => p !== packageName)
                : [...prev, packageName]
        );
    };

    const addGoal = (title: string, duration: number) => {
        const newGoal: Goal = {
            id: Date.now().toString(),
            title,
            durationMinutes: duration,
            completed: false,
            createdAt: Date.now(),
        };
        setGoals(prev => [newGoal, ...prev]);
    };

    const completeGoal = async (id: string) => {
        setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: true } : g));

        // Reward: Unlock for 15 minutes
        const duration = 15 * 60 * 1000;
        const endTime = Date.now() + duration;

        AppBlocker.setBlockingEnabled(false);
        await AsyncStorage.setItem('unlockEndTime', endTime.toString());

        // Set timeout to re-lock
        setTimeout(() => {
            AppBlocker.setBlockingEnabled(true);
            AsyncStorage.removeItem('unlockEndTime');
        }, duration);
    };

    return (
        <MonkContext.Provider value={{ blockedApps, goals, toggleBlockedApp, addGoal, completeGoal, isAccessibilityEnabled: true }}>
            {children}
        </MonkContext.Provider>
    );
};

export const useMonk = () => {
    const context = useContext(MonkContext);
    if (!context) throw new Error('useMonk must be used within MonkProvider');
    return context;
};

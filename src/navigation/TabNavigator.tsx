import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { GoalsScreen } from '../screens/GoalsScreen';
import { BlockedAppsScreen } from '../screens/BlockedAppsScreen';
import { StatsScreen } from '../screens/StatsScreen';
import { colors } from '../theme/colors';
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();

const TabIcon = ({ label, focused, color }: { label: string, focused: boolean, color: string }) => (
    <Text style={{ fontSize: 24, color: color, opacity: focused ? 1 : 0.6 }}>
        {label}
    </Text>
);

export const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: 'transparent',
                    elevation: 8,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => <TabIcon label="🏠" focused={focused} color={color} />,
                    tabBarLabel: 'Home'
                }}
            />
            <Tab.Screen
                name="Goals"
                component={GoalsScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => <TabIcon label="🎯" focused={focused} color={color} />,
                    tabBarLabel: 'Targets'
                }}
            />
            <Tab.Screen
                name="BlockedApps"
                component={BlockedAppsScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => <TabIcon label="🚫" focused={focused} color={color} />,
                    tabBarLabel: 'Block'
                }}
            />
            <Tab.Screen
                name="Stats"
                component={StatsScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => <TabIcon label="📊" focused={focused} color={color} />,
                    tabBarLabel: 'Stats'
                }}
            />
        </Tab.Navigator>
    );
};

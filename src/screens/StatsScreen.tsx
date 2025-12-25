import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { Card } from '../components/Card';

export const StatsScreen = () => {
    // Placeholder stats
    const stats = {
        focusTime: '2h 15m',
        goalsCompleted: 3,
        unlocks: 1
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Daily Stats</Text>

            <View style={styles.grid}>
                <Card style={styles.statCard}>
                    <Text style={styles.value}>{stats.focusTime}</Text>
                    <Text style={styles.label}>Focus Time</Text>
                </Card>
                <Card style={styles.statCard}>
                    <Text style={styles.value}>{stats.goalsCompleted}</Text>
                    <Text style={styles.label}>Goals Done</Text>
                </Card>
            </View>

            <Card style={styles.wideCard}>
                <Text style={styles.value}>{stats.unlocks}</Text>
                <Text style={styles.label}>Reward Unlocks</Text>
            </Card>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.primary,
        marginBottom: 24,
        letterSpacing: 0.5,
    },
    grid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statCard: {
        flex: 0.48,
        alignItems: 'center',
        paddingVertical: 24,
        backgroundColor: colors.surface,
    },
    wideCard: {
        marginTop: 16,
        alignItems: 'center',
        paddingVertical: 24,
        backgroundColor: colors.surface,
    },
    value: {
        fontSize: 36,
        fontWeight: 'bold',
        color: colors.text, // White text for values now
        marginBottom: 8,
    },
    label: {
        color: colors.textSecondary,
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});

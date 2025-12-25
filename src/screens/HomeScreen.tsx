import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { useMonk } from '../context/MonkContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useNavigation } from '@react-navigation/native';

export const HomeScreen = () => {
    const { goals, blockedApps } = useMonk();
    const navigation = useNavigation<any>();

    const activeGoals = goals.filter(g => !g.completed).length;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Monk Mode</Text>

            <Card>
                <Text style={styles.statLabel}>Active Goals</Text>
                <Text style={styles.statValue}>{activeGoals}</Text>
            </Card>

            <Card>
                <Text style={styles.statLabel}>Blocked Apps</Text>
                <Text style={styles.statValue}>{blockedApps.length}</Text>
            </Card>

            <View style={styles.actions}>
                <Text style={styles.quote}>"Focus is the key to all success."</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    header: {
        fontSize: 36,
        fontWeight: '900',
        color: colors.primary,
        marginBottom: 30,
        marginTop: 20,
        letterSpacing: 1,
    },
    statLabel: {
        color: colors.textSecondary,
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    statValue: {
        color: colors.text,
        fontSize: 42,
        fontWeight: 'bold',
    },
    actions: {
        marginTop: 40,
        alignItems: 'center',
    },
    quote: {
        color: colors.textSecondary,
        fontStyle: 'italic',
        fontSize: 16,
        textAlign: 'center',
    },
});

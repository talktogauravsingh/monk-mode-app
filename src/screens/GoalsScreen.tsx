import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList } from 'react-native';
import { colors } from '../theme/colors';
import { useMonk } from '../context/MonkContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const GoalsScreen = () => {
    const { goals, addGoal, completeGoal } = useMonk();
    const [newGoal, setNewGoal] = useState('');

    const handleCreate = () => {
        if (newGoal.trim()) {
            addGoal(newGoal, 30); // Default 30 min focus? Or reward?
            setNewGoal('');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Targets</Text>

            <Card style={styles.inputCard}>
                <TextInput
                    style={styles.input}
                    placeholder="What's your focus?"
                    placeholderTextColor={colors.textSecondary}
                    value={newGoal}
                    onChangeText={setNewGoal}
                />
                <Button title="ADD" onPress={handleCreate} style={styles.addButton} />
            </Card>

            <FlatList
                data={goals}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Card style={styles.goalCard}>
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.goalTitle, item.completed && styles.completedText]}>{item.title}</Text>
                            <Text style={styles.goalMeta}>{item.completed ? "COMPLETED" : "IN PROGRESS"}</Text>
                        </View>
                        {!item.completed && (
                            <Button
                                title="DONE"
                                variant="outline"
                                onPress={() => completeGoal(item.id)}
                                style={styles.completeBtn}
                            />
                        )}
                    </Card>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
    },
    header: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.primary,
        marginBottom: 20,
        letterSpacing: 0.5,
    },
    inputCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        backgroundColor: colors.surface,
    },
    input: {
        flex: 1,
        color: colors.text,
        fontSize: 16,
        paddingHorizontal: 8,
        fontWeight: '500',
    },
    addButton: {
        marginVertical: 0,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    goalCard: {
        marginTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
    },
    goalTitle: {
        fontSize: 18,
        color: colors.text,
        fontWeight: '700',
    },
    goalMeta: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
        fontWeight: 'bold',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: colors.textSecondary,
        opacity: 0.6,
    },
    completeBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
});

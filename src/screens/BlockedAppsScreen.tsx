import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Switch, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { useMonk } from '../context/MonkContext';
import AppBlocker, { AppItem } from '../native/AppBlocker';
import { Card } from '../components/Card';

export const BlockedAppsScreen = () => {
    const { blockedApps, toggleBlockedApp } = useMonk();
    const [installedApps, setInstalledApps] = useState<AppItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadApps();
    }, []);

    const loadApps = async () => {
        try {
            const apps = await AppBlocker.getInstalledApps();
            // Initially sort A-Z
            const sorted = apps.sort((a, b) => a.label.localeCompare(b.label));
            setInstalledApps(sorted);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const filteredApps = installedApps.filter(app =>
        app.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderItem = ({ item }: { item: AppItem }) => {
        const isBlocked = blockedApps.includes(item.packageName);
        return (
            <Card style={styles.card}>
                <View style={styles.row}>
                    <TouchableOpacity
                        style={styles.info}
                        onPress={() => toggleBlockedApp(item.packageName)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.label}>{item.label}</Text>
                        {/* Package name hidden for cleaner UI, or small text */}
                        {/* <Text style={styles.package}>{item.packageName}</Text> */}
                    </TouchableOpacity>
                    <Switch
                        value={isBlocked}
                        onValueChange={() => toggleBlockedApp(item.packageName)}
                        trackColor={{ false: '#333', true: colors.primary }}
                        thumbColor={'#fff'}
                    />
                </View>
            </Card>
        );
    };

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Select Apps to Block</Text>

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Search apps..."
                    placeholderTextColor={colors.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <FlatList
                data={filteredApps}
                keyExtractor={(item) => item.packageName}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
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
    loading: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 16,
        letterSpacing: 1,
    },
    searchContainer: {
        marginBottom: 16,
        backgroundColor: colors.surface,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    input: {
        color: colors.text,
        fontSize: 16,
    },
    list: {
        paddingBottom: 24,
    },
    card: {
        backgroundColor: colors.surface,
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    info: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '600',
    },
    package: {
        fontSize: 12,
        color: colors.textSecondary,
    },
});

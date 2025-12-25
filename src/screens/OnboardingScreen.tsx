import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors } from '../theme/colors';
import { Button } from '../components/Button';
import AppBlocker from '../native/AppBlocker';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const slides = [
    {
        title: "Welcome to Monk Mode",
        desc: "Reclaim your focus. Block distractions like a pro.",
    },
    {
        title: "Earn Your Access",
        desc: "Complete tasks to earn temporary access to your blocked apps.",
    },
    {
        title: "Permission Required",
        desc: "To block apps effectively, Monk Mode needs 'Accessibility' permission. \n\n1. Tap 'Enable Service' below.\n2. Find 'Monk Mode' in the list.\n3. Toggle it ON.",
        action: true,
    },
];

export const OnboardingScreen = () => {
    const [step, setStep] = useState(0);
    const navigation = useNavigation<any>();

    const handleNext = () => {
        if (step < slides.length - 1) {
            setStep(step + 1);
        } else {
            navigation.replace('Tabs');
        }
    };

    const handlePermission = () => {
        AppBlocker.openAccessibilitySettings();
    };

    const currentSlide = slides[step];

    return (
        <View style={styles.container}>
            <View style={styles.slide}>
                <Text style={styles.title}>{currentSlide.title}</Text>
                <Text style={styles.desc}>{currentSlide.desc}</Text>

                {currentSlide.action && (
                    <Button
                        title="Enable Service"
                        variant="primary"
                        onPress={handlePermission}
                        style={{ marginTop: 24, width: '80%' }}
                    />
                )}
            </View>

            <View style={styles.footer}>
                <View style={styles.dots}>
                    {slides.map((_, i) => (
                        <View key={i} style={[styles.dot, i === step && styles.activeDot]} />
                    ))}
                </View>
                <Button
                    title={step === slides.length - 1 ? "Get Started" : "Next"}
                    onPress={handleNext}
                    style={{ width: '100%' }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'space-between',
        padding: 24,
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'center',
        marginBottom: 16,
    },
    desc: {
        fontSize: 18,
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 26,
    },
    footer: {
        marginBottom: 32,
    },
    dots: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 24,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.surface,
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: colors.primary,
        width: 24,
    },
});

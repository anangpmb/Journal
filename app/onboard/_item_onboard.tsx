import { BlurView } from "expo-blur";
import React from "react";
import { Text, View } from "react-native";
import { OnboardPage } from ".";
import styles from "./style";

export default function OnboardPageItem({ page }: { page: OnboardPage }) {
    return (
        <View style={styles.containerPageItem}>
            <BlurView style={styles.containerBlur} intensity={20} tint="light">
                <View style={styles.containerContentPage}>
                    <Text style={styles.titleContent}>{page.title}</Text>
                    <Text style={styles.descriptionContent}>{page.description}</Text>
                </View>
            </BlurView>
        </View>
    )
}
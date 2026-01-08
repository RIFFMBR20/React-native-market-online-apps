import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface EmptyStateProps {
    onReset: () => void;
}

export const EmptyState = ({ onReset }: EmptyStateProps) => (
    <View style={styles.emptyContainer}>
        <Ionicons name="search-outline" size={80} color="#DDD" />

        <Text style={styles.emptyTitle}>No Products Found</Text>

        <Text style={styles.emptySubtitle}>
            {"Try adjusting your search or category to find what you're looking for."}
        </Text>
        
        <TouchableOpacity
            activeOpacity={0.7}
            style={styles.resetBtn}
            onPress={onReset}
        >
            <Text style={styles.resetBtnText}>Clear All Filters</Text>
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 50, 
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 22,
    },
    resetBtn: {
        marginTop: 25,
        backgroundColor: '#000',
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    resetBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
});
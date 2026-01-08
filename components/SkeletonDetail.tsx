import React from 'react';
import { View, StyleSheet } from 'react-native';

export const SkeletonDetail = () => {
    return (
        <View style={styles.container}>
            <View style={styles.skeletonImage} />

            <View style={styles.content}>
                <View style={styles.skeletonTextSmall} />
                <View style={styles.skeletonTitle} />
                <View style={[styles.skeletonTitle, { width: '60%' }]} />

                <View style={styles.row}>
                    <View style={styles.skeletonPrice} />
                    <View style={styles.skeletonRating} />
                </View>

                <View style={[styles.skeletonText, { marginTop: 30 }]} />
                <View style={styles.skeletonText} />
                <View style={styles.skeletonText} />
                <View style={[styles.skeletonText, { width: '40%' }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    skeletonImage: { width: '100%', height: 350, backgroundColor: '#f0f0f0' },
    content: { padding: 20 },
    skeletonTextSmall: { width: 80, height: 12, backgroundColor: '#f0f0f0', borderRadius: 4, marginBottom: 10 },
    skeletonTitle: { width: '90%', height: 28, backgroundColor: '#f0f0f0', borderRadius: 6, marginBottom: 8 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
    skeletonPrice: { width: 100, height: 25, backgroundColor: '#f0f0f0', borderRadius: 6 },
    skeletonRating: { width: 60, height: 25, backgroundColor: '#f0f0f0', borderRadius: 6 },
    skeletonText: { width: '100%', height: 16, backgroundColor: '#f0f0f0', borderRadius: 4, marginBottom: 10 },
});
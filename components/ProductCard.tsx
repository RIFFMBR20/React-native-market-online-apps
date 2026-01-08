import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity, Dimensions} from 'react-native';
import { Product } from '@/hooks/useProducts';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCartStore } from '@/hooks/useCartStore';

const { width } = Dimensions.get('window');
const cardWidth = (width - 40) / 2;

interface ProductCardProps {
    item: Product;
    onAddSuccess: () => void;
}

export const ProductCard = ({ item, onAddSuccess }: ProductCardProps) => {
    const router = useRouter();
    const addToCart = useCartStore((state) => state.addToCart);

    const handleQuickAdd = (e: any) => {
        e.stopPropagation();
        addToCart(item);

        onAddSuccess();

    };

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            style={styles.card}
            onPress={() => router.push({
                pathname: "/product/[id]",
                params: { id: item.id }
            })}
        >
            <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{Math.round(item.discountPercentage)}% OFF</Text>
            </View>

            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.details}>
                <Text style={styles.category}>{item.category.toUpperCase()}</Text>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>

                <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                </View>

                <View style={styles.priceRow}>
                    <Text style={styles.price}>${item.price}</Text>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleQuickAdd}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        width: cardWidth,
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    discountBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: '#FF4747',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        zIndex: 1,
    },
    discountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    image: {
        width: '100%',
        height: 140,
        backgroundColor: '#f0f0f0',
    },
    details: {
        padding: 12,
    },
    category: {
        fontSize: 10,
        color: '#888',
        fontWeight: '600',
        marginBottom: 4,
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        height: 38,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ratingText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 4,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    price: {
        fontSize: 18,
        fontWeight: '800',
        color: '#2D2D2D',
    },
    addButton: {
        backgroundColor: '#000',
        width: 30,
        height: 30,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
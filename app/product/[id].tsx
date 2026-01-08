import {Stack, useLocalSearchParams, useRouter} from 'expo-router';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useProductDetail } from '@/hooks/useProductDetail';
import { SkeletonDetail } from '@/components/SkeletonDetail';
import { useCartStore } from '@/hooks/useCartStore';
import { useState } from 'react';
import { Toast } from '@/components/Toast';

export default function ProductDetail() {
    const { id } = useLocalSearchParams();
    const { product, loading, error } = useProductDetail(id);
    const addToCart = useCartStore((state) => state.addToCart);
    const router = useRouter();
    const [toastVisible, setToastVisible] = useState(false);
    const { items } = useCartStore();
    const cartCount = items.length;
    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            setToastVisible(true);
        }
    };

    if (loading) return <SkeletonDetail />;
    if (error || !product) return <View style={styles.center}><Text>{error || 'Not found'}</Text></View>;

    return (
        <View style={styles.container}>
            <Toast
                message={`${product.title} added to cart`}
                visible={toastVisible}
                onHide={() => setToastVisible(false)}
            />

            <Stack.Screen
                options={{
                    headerShown: true,
                    title: product.title,
                    headerTitleStyle: { fontWeight: 'bold' },
                    headerShadowVisible: false,
                    headerBackTitle: 'Back',
                }}
            />

            <StatusBar style="dark" />

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: product.thumbnail }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.details}>
                    <Text style={styles.category}>{product.category}</Text>
                    <Text style={styles.title}>{product.title}</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.price}>${product.price}</Text>
                        <View style={styles.ratingBox}>
                            <Ionicons name="star" size={16} color="#FFD700" />
                            <Text style={styles.ratingText}>{product.rating}</Text>
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{product.description}</Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.cartButton}
                    onPress={() => router.push('/cart')}
                >
                    <Ionicons name="cart-outline" size={24} color="black" />

                    {cartCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>
                                {cartCount > 9 ? '9+' : cartCount}
                            </Text>
                        </View>
                    )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.buyButton} onPress={handleAddToCart}>
                    <Text style={styles.buyText}>Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    imageContainer: {
        width: '100%',
        height: 300,
        backgroundColor: '#f9f9f9',
    },
    image: { width: '100%', height: '100%' },
    details: { padding: 20 },
    category: { color: '#888', textTransform: 'uppercase', fontSize: 12, fontWeight: '700' },
    title: { fontSize: 24, fontWeight: 'bold', marginVertical: 8 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    price: { fontSize: 22, fontWeight: '800', color: '#000' },
    ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', padding: 6, borderRadius: 8 },
    ratingText: { marginLeft: 5, fontWeight: '600' },
    sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
    description: { fontSize: 15, color: '#666', lineHeight: 22 },
    footer: {
        padding: 20,
        flexDirection: 'row',
        borderTopWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingBottom: 30
    },
    cartButton: {
        width: 50,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
        position: 'relative',
    },
    buyButton: {
        flex: 1,
        height: 50,
        backgroundColor: '#000',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buyText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    badge: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: '#FF4747',
        minWidth: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#fff',
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
});
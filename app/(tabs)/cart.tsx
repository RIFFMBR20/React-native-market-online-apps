import React, { useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useCartStore } from '@/hooks/useCartStore';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import {DeleteModal, CheckoutModal, SuccessModal} from '@/components/CartModals';
import { useAuthStore } from '@/hooks/useAuthStore';

export default function CartScreen() {
    const router = useRouter();
    const { user } = useAuthStore();
    const { items, addToCart, removeFromCart, totalPrice, clearCart } = useCartStore();

    const [showDelModal, setShowDelModal] = useState(false);
    const [showCheckModal, setShowCheckModal] = useState(false);
    const [targetId, setTargetId] = useState<number | null>(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const handleMinus = (item: any) => {
        if (item.quantity === 1) {
            setTargetId(item.id);
            setShowDelModal(true);
        } else {
            removeFromCart(item.id);
        }
    };

    const processPayment = () => {
        setShowCheckModal(false);

        setTimeout(() => {
            setShowSuccessModal(true);
        }, 400);
    };

    const handleFinalize = () => {
        setShowSuccessModal(false);
        clearCart();
        router.replace('/');
    };

    const handleCheckoutPress = () => {
        if (!user) {
            router.push('/login');
        } else {
            setShowCheckModal(true);
        }
    };

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: 'My Cart',
                    headerTitleStyle: { fontWeight: 'bold' },
                    headerShadowVisible: false,
                    headerLeft: () => null,
                }}
            />

            <DeleteModal
                visible={showDelModal}
                onClose={() => setShowDelModal(false)}
                onConfirm={() => { removeFromCart(targetId!); setShowDelModal(false); }}
            />

            <CheckoutModal
                visible={showCheckModal}
                items={items}
                total={totalPrice()}
                onClose={() => setShowCheckModal(false)}
                onConfirm={processPayment}
            />

            <SuccessModal
                visible={showSuccessModal}
                onDone={handleFinalize}
            />

            {items.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="cart-outline" size={80} color="#ccc" />
                    <Text style={styles.emptyText}>Your cart is empty</Text>
                </View>
            ) : (
                <>
                    <FlatList
                        data={items}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={{ padding: 20 }}
                        renderItem={({ item }) => (
                            <View style={styles.cartItem}>
                                <Image source={{ uri: item.thumbnail }} style={styles.image} />
                                <View style={styles.details}>
                                    <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                                    <Text style={styles.price}>${item.price}</Text>
                                    <View style={styles.quantityRow}>
                                        <TouchableOpacity onPress={() => handleMinus(item)} style={styles.qtyBtn}>
                                            <Ionicons name={item.quantity === 1 ? "trash-outline" : "remove"} size={18} color={item.quantity === 1 ? "red" : "black"} />
                                        </TouchableOpacity>
                                        <Text style={styles.qtyText}>{item.quantity}</Text>
                                        <TouchableOpacity onPress={() => addToCart(item)} style={styles.qtyBtn}>
                                            <Ionicons name="add" size={18} color="black" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        )}
                    />

                    <View style={styles.footer}>
                        <View style={styles.summaryRow}><Text>Subtotal</Text><Text>${totalPrice().toFixed(2)}</Text></View>
                        <View style={styles.summaryRow}><Text>Shipping</Text><Text style={{color: 'green'}}>Free</Text></View>
                        <View style={styles.divider} />
                        <View style={[styles.summaryRow, {marginBottom: 20}]}>
                            <Text style={{fontWeight: 'bold'}}>Total</Text>
                            <Text style={{fontWeight: 'bold'}}>${totalPrice().toFixed(2)}</Text>
                        </View>

                        <TouchableOpacity
                            style={[styles.checkoutBtn, !user && { backgroundColor: '#444' }]}
                            onPress={handleCheckoutPress}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                {!user && <Ionicons name="lock-closed" size={18} color="#fff" style={{ marginRight: 8 }} />}
                                <Text style={styles.checkoutText}>
                                    {user ? "Checkout Now" : "Login to Checkout"}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { marginTop: 10, color: '#999' },
    cartItem: { flexDirection: 'row', marginBottom: 20, backgroundColor: '#f9f9f9', borderRadius: 15, padding: 10, alignItems: 'center' },
    image: { width: 80, height: 80, borderRadius: 10 },
    details: { flex: 1, marginLeft: 15 },
    title: { fontWeight: 'bold' },
    price: { color: '#666', marginVertical: 5 },
    quantityRow: { flexDirection: 'row', alignItems: 'center' },
    qtyBtn: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 5 },
    qtyText: { marginHorizontal: 15, fontWeight: 'bold' },
    footer: { padding: 20, borderTopWidth: 1, borderColor: '#eee', paddingBottom: 35 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
    checkoutBtn: { backgroundColor: '#000', padding: 16, borderRadius: 14, alignItems: 'center' },
    checkoutText: { color: '#fff', fontWeight: 'bold' }
});
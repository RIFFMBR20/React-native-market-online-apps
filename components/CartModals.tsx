import React from 'react';
import {Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export const DeleteModal = ({visible, onClose, onConfirm}: ModalProps) => (
    <Modal visible={visible} transparent animationType="fade">
        <View style={styles.overlay}>
            <View style={styles.content}>
                <Ionicons name="alert-circle" size={50} color="#FF4747"/>
                <Text style={styles.title}>Remove Item?</Text>
                <Text style={styles.subText}>Are you sure you want to remove this item?</Text>
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.btnSec} onPress={onClose}><Text style={styles.txtSec}>Cancel</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.btnPrim} onPress={onConfirm}><Text
                        style={styles.txtPrim}>Remove</Text></TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>
);

export const CheckoutModal = ({visible, onClose, onConfirm, items}: any) => {
    const calculatedTotal = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={[styles.content, {maxHeight: '80%'}]}>
                    <Ionicons name="receipt-outline" size={30} color="#000"/>
                    <Text style={styles.title}>Order Confirmation</Text>

                    <View style={styles.receiptBox}>
                        <ScrollView style={{maxHeight: 200}}>
                            {items.map((item: any) => (
                                <View key={item.id} style={styles.receiptRow}>
                                    <Text style={styles.receiptText} numberOfLines={1}>
                                        {item.quantity}x {item.title}
                                    </Text>
                                    <Text style={styles.receiptPrice}>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </Text>
                                </View>
                            ))}
                        </ScrollView>

                        <View style={styles.divider}/>

                        <View style={styles.receiptRow}>
                            <Text style={styles.totalLabel}>Total Payment</Text>
                            <Text style={styles.totalValue}>
                                {/* Pakai hasil hitungan terbaru */}
                                ${calculatedTotal.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.fullBtn} onPress={onConfirm}>
                        <Text style={styles.txtPrim}>Confirm & Pay</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{marginTop: 15}} onPress={onClose}>
                        <Text style={styles.txtSec}>Change Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export const SuccessModal = ({visible, onDone}: { visible: boolean; onDone: () => void }) => (
    <Modal visible={visible} transparent animationType="fade">
        <View style={styles.overlay}>
            <View style={[styles.content, {paddingVertical: 40}]}>
                {/* Icon Centang dengan Background Lingkaran */}
                <View style={styles.successIconCircle}>
                    <Ionicons name="checkmark-sharp" size={60} color="#4CAF50"/>
                </View>

                <Text style={styles.title}>Payment Successful!</Text>
                <Text style={styles.subText}>
                    Hooray! Your order has been placed successfully. We are preparing your items now.
                </Text>

                <TouchableOpacity style={styles.fullBtn} onPress={onDone}>
                    <Text style={styles.txtPrim}>Back to Shopping</Text>
                </TouchableOpacity>
            </View>
        </View>
    </Modal>
);

const styles = StyleSheet.create({
    overlay: {flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 30},
    content: {backgroundColor: '#fff', padding: 25, borderRadius: 20, alignItems: 'center'},
    title: {fontSize: 18, fontWeight: 'bold', marginTop: 10},
    subText: {textAlign: 'center', color: '#666', marginVertical: 15},
    buttonRow: {flexDirection: 'row', width: '100%', marginTop: 10},
    btnSec: {flex: 1, alignItems: 'center', padding: 12},
    btnPrim: {flex: 1, backgroundColor: '#000', alignItems: 'center', padding: 12, borderRadius: 12},
    txtSec: {color: '#999', fontWeight: 'bold'},
    txtPrim: {color: '#fff', fontWeight: 'bold'},
    receiptBox: {
        width: '100%',
        backgroundColor: '#F8F9FA',
        borderRadius: 15,
        padding: 15,
        marginVertical: 20,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#DDD'
    },
    receiptRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10},
    receiptText: {flex: 1, fontSize: 14, color: '#555'},
    receiptPrice: {fontWeight: '600'},
    divider: {height: 1, backgroundColor: '#eee', marginVertical: 10},
    totalLabel: {fontWeight: 'bold'},
    totalValue: {fontWeight: 'bold', fontSize: 16},
    fullBtn: {backgroundColor: '#000', width: '100%', padding: 16, borderRadius: 14, alignItems: 'center'},
    successIconCircle: {
        width: 100,
        height: 100,
        backgroundColor: '#E8F5E9',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    }
});
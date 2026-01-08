import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useAuthStore } from '@/hooks/useAuthStore';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    const router = useRouter();
    const { user, logout } = useAuthStore();

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: 'Profile',
                    headerShadowVisible: false,
                    headerTitleStyle: { fontWeight: 'bold' }
                }}
            />

            {!user ? (
                <View style={styles.center}>
                    <Ionicons name="person-circle-outline" size={80} color="#ccc" />
                    <Text style={{ marginVertical: 20, color: '#999' }}>You are not logged in</Text>
                    <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Login Now</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.profileBox}>
                    <Image source={{ uri: user.image }} style={styles.avatar} />
                    <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
                    <Text style={styles.email}>{user.email}</Text>

                    <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                        <Ionicons name="log-out-outline" size={20} color="red" />
                        <Text style={{ color: 'red', fontWeight: 'bold', marginLeft: 8 }}>Logout</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    profileBox: { flex: 1, alignItems: 'center', paddingTop: 50 },
    avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 20, backgroundColor: '#f0f0f0' },
    name: { fontSize: 22, fontWeight: 'bold' },
    email: { color: '#888', marginBottom: 40 },
    loginBtn: { backgroundColor: '#000', paddingHorizontal: 40, paddingVertical: 15, borderRadius: 12 },
    logoutBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 20, padding: 10 }
});
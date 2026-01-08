import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    FlatList,
    ActivityIndicator,
    TextInput
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Toast } from '@/components/Toast';
import {useState} from "react";
import {Ionicons} from "@expo/vector-icons";
import {EmptyState} from "@/components/EmptyState";

const CATEGORIES = ['All', 'Beauty', 'Fragrances', 'Furniture', 'Groceries'];

export default function HomeScreen() {
    const { products, loading, page, setPage, totalPages, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useProducts();
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMsg, setToastMsg] = useState('');

    const showToast = (name: string) => {
        setToastMsg(`${name} added to cart`);
        setToastVisible(true);
    };

    const handleReset = () => {
        setSearchQuery('');
        setSelectedCategory(null);
        setPage(1);
    };

    const CategoryList = () => (
        <View style={styles.categoryWrapper}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryListContent}
            >
                {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => {
                            setSelectedCategory(cat === 'All' ? null : cat.toLowerCase());
                            setPage(1);
                        }}
                        style={[
                            styles.categoryBtn,
                            (selectedCategory === cat.toLowerCase() || (cat === 'All' && !selectedCategory)) && styles.activeCategoryBtn
                        ]}
                    >
                        <Text style={[
                            styles.categoryText,
                            (selectedCategory === cat.toLowerCase() || (cat === 'All' && !selectedCategory)) && styles.activeCategoryText
                        ]}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );

    const renderPagination = () => (
        <View style={styles.paginationBar}>
            <TouchableOpacity
                disabled={page === 1}
                onPress={() => setPage(page - 1)}
                style={[styles.pageBtn, page === 1 && styles.disabledBtn]}
            >
                <Text style={styles.btnText}>Prev</Text>
            </TouchableOpacity>

            <View style={styles.pageInfo}>
                <Text style={styles.pageText}>Page {page} of {totalPages}</Text>
            </View>

            <TouchableOpacity
                disabled={page === totalPages}
                onPress={() => setPage(page + 1)}
                style={[styles.pageBtn, page === totalPages && styles.disabledBtn]}
            >
                <Text style={styles.btnText}>Next</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <ExpoStatusBar style="dark" />

            <View style={styles.header}>
                <Text style={styles.brandTitle}>Market Online Shop</Text>
                <Text style={styles.subTitle}>Our Product</Text>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <Ionicons name="search-outline" size={20} color="#999" />
                    <TextInput
                        placeholder="Search products..."
                        placeholderTextColor="#999"
                        style={styles.searchInput}
                        value={searchQuery}
                        onChangeText={(text) => setSearchQuery(text)}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={18} color="#999" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <CategoryList />

            <Toast
                message={toastMsg}
                visible={toastVisible}
                onHide={() => setToastVisible(false)}
            />

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#000" />
                </View>
            ) : products.length === 0 ? (
                    <EmptyState onReset={handleReset} />
            ) : (
                <FlatList
                    data={products}
                    numColumns={2}
                    keyExtractor={(item) => item.id.toString()}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <ProductCard item={item} onAddSuccess={() => showToast(item.title)} />
                    )}
                    ListFooterComponent={renderPagination}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FBFBFB',
        paddingTop: Constants.statusBarHeight,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 5,
    },
    brandTitle: {
        fontSize: 13,
        color: '#999',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    subTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginTop: 2,
    },
    categoryWrapper: {
        height: 70,
    },
    categoryListContent: {
        paddingHorizontal: 15,
        alignItems: 'center',
    },
    categoryBtn: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: '#f0f0f0',
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#e5e5e5',
    },
    activeCategoryBtn: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    categoryText: {
        color: '#666',
        fontWeight: '600',
        fontSize: 14,
    },
    activeCategoryText: {
        color: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    listContent: {
        paddingTop: 10,
        paddingBottom: 20,
    },
    paginationBar: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 30,
    },
    pageBtn: {
        backgroundColor: '#000',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        marginHorizontal: 15,
    },
    disabledBtn: {
        backgroundColor: '#e0e0e0',
    },
    btnText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    pageInfo: {
        alignItems: 'center',
    },
    pageText: {
        fontSize: 14,
        color: '#888',
        fontWeight: '600',
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginVertical: 10,
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 15,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#333',
    },
});
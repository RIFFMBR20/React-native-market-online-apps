import { useState, useEffect } from 'react';

export interface Product {
    id: number;
    title: string;
    price: number;
    discountPercentage: number;
    rating: number;
    thumbnail: string;
    category: string;
    description: string;
}

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const LIMIT = 10;

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const skip = (page - 1) * LIMIT;

                let url = '';

                if (searchQuery) {
                    url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=${LIMIT}&skip=${skip}`;
                } else if (selectedCategory) {
                    url = `https://dummyjson.com/products/category/${selectedCategory}?limit=${LIMIT}&skip=${skip}`;
                } else {
                    url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;
                }

                const response = await fetch(url);
                const data = await response.json();
                setProducts(data.products);
                setTotal(data.total);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchData();
        }, 500);

        return () => clearTimeout(timeoutId);

    }, [page, selectedCategory, searchQuery]);

    return {
        products,
        loading,
        page,
        setPage,
        totalPages: Math.ceil(total / LIMIT),
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery
    };
};
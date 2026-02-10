import React from 'react';
import { View, Text, Image, Button, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useProductDetails } from '../hooks/useProductDetails';
import useCartStore from '../store/useCartStore';

const ProductDetailsScreen = ({ route }) => {
    const { id } = route.params || {};

    if (!id) {
        return (
            <View style={styles.center}>
                <Text>Product ID not found</Text>
            </View>
        );
    }

    const { data: product, isLoading, error } = useProductDetails(id);

    const cart = useCartStore((state) => state.cart);
    const addToCart = useCartStore((state) => state.addToCart);
    const decrementQuantity = useCartStore((state) => state.decrementQuantity);

    const cartItem = cart.find((item) => item.id === id);
    const quantity = cartItem ? cartItem.quantity : 0;

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text>Error fetching product details</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: product.thumbnail }} style={styles.image} />
            <View style={styles.infoContainer}>
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.category}>{product.category}</Text>
                <Text style={styles.description}>{product.description}</Text>

                <View style={styles.cartActions}>
                    {quantity > 0 ? (
                        <View style={styles.quantityContainer}>
                            <Button title="-" onPress={() => decrementQuantity(product.id)} />
                            <Text style={styles.quantityText}>{quantity} in Cart</Text>
                            <Button title="+" onPress={() => addToCart(product)} />
                        </View>
                    ) : (
                        <Button title="Add to Cart" onPress={() => addToCart(product)} />
                    )}
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'contain',
        backgroundColor: '#f9f9f9',
    },
    infoContainer: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    price: {
        fontSize: 20,
        color: '#2ecc71',
        marginBottom: 10,
        fontWeight: 'bold',
    },
    category: {
        fontSize: 16,
        color: '#888',
        marginBottom: 10,
        fontStyle: 'italic',
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 20,
    },
    cartActions: {
        marginTop: 20,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 150,
    },
    quantityText: {
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default ProductDetailsScreen;

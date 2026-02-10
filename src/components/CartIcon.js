import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import useCartStore from '../store/useCartStore';

const CartIcon = () => {
    const navigation = useNavigation();
    const totalItems = useCartStore((state) => state.getTotalItems());

    return (
        <TouchableOpacity 
            style={styles.container}
            onPress={() => navigation.navigate('Cart')}
        >
            <Text style={styles.text}>🛒 {totalItems}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginRight: 10,
        padding: 5,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default CartIcon;

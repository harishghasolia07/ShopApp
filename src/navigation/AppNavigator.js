import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CartScreen from '../screens/CartScreen';
import CartIcon from '../components/CartIcon';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerRight: () => <CartIcon />,
                }}
            >
                <Stack.Screen name="Products" component={ProductListScreen} />
                <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'Details' }} />
                <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Shopping Cart' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;

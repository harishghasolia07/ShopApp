# ShopApp

A 2-screen React Native app built with Expo, React Navigation, Zustand, and TanStack React Query.

## Features

- **Product List**: Fetches and displays products from dummyjson.com.
- **Product Details**: Shows detailed product information.
- **Cart Management**: Add/Remove items, quantity tracking using Zustand (Global State).
- **Navigation**: Native Stack Navigation.
- **Efficient Data Fetching**: Uses React Query for caching and loading states.

## Setup & Run

1.  Navigate to the project directory:
    ```bash
    cd ShopApp
    ```

2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```

3.  Start the app:
    ```bash
    npx expo start
    ```

4.  Scan the QR code with the **Expo Go** app on your Android/iOS device, or press `w` to run on Web (if configured), or `a`/`i` for Android/iOS simulators.

## Project Structure

- `src/components`: Reusable UI components (`ProductCard`, `CartIcon`).
- `src/screens`: App screens (`ProductListScreen`, `ProductDetailsScreen`).
- `src/navigation`: Navigation configuration (`AppNavigator`).
- `src/store`: global state management (`useCartStore`).
- `src/hooks`: API hooks (`useProducts`, `useProductDetails`).

## Troubleshooting

### "Something went wrong" on Expo Go
If you see a generic error screen or the app fails to load:

1.  **Clear Cache**: Run `npx expo start -c`.
2.  **Network Issues**:
    - Ensure your phone and computer are on the **exact same Wi-Fi network**.
    - If issues persist (or you're on a corporate/university network), try Tunnel mode:
      ```bash
      npx expo start --tunnel
      ```
3.  **Android SDK Error in Terminal**:
    - If you see `Failed to resolve the Android SDK path` or `spark adb ENOENT`, **ignore it** if you are scanning the QR code with your physical phone. This error only affects running on an Emulator or USB-connected device via the `a` keyboard shortcut.


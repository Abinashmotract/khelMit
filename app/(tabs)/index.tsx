import React from 'react';
import { StyleSheet, View } from 'react-native';
// Render the existing HomeScreen from the JS source so the app shows your Home Screen on launch
import HomeScreen from '@/src/screens/HomeScreen';

export default function Index() {
  // The original HomeScreen.js expects a `navigation` prop when used inside a navigator.
  // When rendering here we don't have that prop, but most screens guard against it.
  // If navigation is required, the app navigator will provide it when navigating to this route.
  return (
    <View style={styles.container}>
      {/* Provide a minimal navigation prop so the JS screen which expects navigation won't cause a TS error here */}
      <HomeScreen navigation={{ navigate: () => {}, goBack: () => {}, replace: () => {} } as any} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

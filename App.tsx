import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';

import { MonkProvider } from './src/context/MonkContext';

const App = () => {
  return (
    <SafeAreaProvider>
      <MonkProvider>
        <AppNavigator />
      </MonkProvider>
    </SafeAreaProvider>
  );
};

export default App;

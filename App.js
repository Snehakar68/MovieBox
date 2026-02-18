import React, {useEffect} from 'react';
import {AppState} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from './src/redux/store';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      console.log(' App State Changed:', nextAppState);

      if (nextAppState === 'active') {
        console.log('App came to foreground');
      } else if (nextAppState === 'background') {
        console.log('App went to background');
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
};

export default App;

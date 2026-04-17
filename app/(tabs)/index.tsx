import React, { useState } from 'react';
import { View, Button } from 'react-native';

import ContactsScreen from '../../src/screens/ContactsScreen';
import RegistrationScreen from '../../src/screens/RegistrationScreen';

export default function Index() {
  const [screen, setScreen] = useState<'contacts' | 'register'>('contacts');

  return (
    <View style={{ flex: 1 }}>
      {screen === 'contacts' ? <ContactsScreen /> : <RegistrationScreen />}

      <Button
        title="Switch"
        onPress={() =>
          setScreen(screen === 'contacts' ? 'register' : 'contacts')
        }
      />
    </View>
  );
}
import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import api from '../api/api';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const login = async () => {
        try {
            const res = await api.post('/auth/login', { email, password });
            await SecureStore.setItemAsync('token', res.data.token);
            navigation.replace('Dashboard');
        } catch (e) {
            alert('Credenciales incorrectas');
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Email</Text>
            <TextInput onChangeText={setEmail} autoCapitalize="none" />
            <Text>Password</Text>
            <TextInput onChangeText={setPassword} secureTextEntry />
            <Button title="Entrar" onPress={login} />
        </View>
    );
}

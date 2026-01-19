import { View, Text, Button } from 'react-native';
import * as SecureStore from 'expo-secure-store';

export default function DashboardScreen({ navigation }) {
    const logout = async () => {
        await SecureStore.deleteItemAsync('token');
        navigation.replace('Login');
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Bienvenido a Cuadra</Text>
            <Button title="Cerrar sesión" onPress={logout} />
        </View>
    );
}

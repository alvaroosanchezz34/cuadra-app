import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { removeToken } from '../../src/utils/storage';

export default function Profile() {
    const logout = async () => {
        await removeToken();
        router.replace('/login');

    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Perfil</Text>

            <View style={styles.card}>
                <Text style={styles.text}>Cuadra App</Text>
                <Text style={styles.subtext}>Plan activo</Text>
            </View>

            <Pressable style={styles.logout} onPress={logout}>
                <Text style={styles.logoutText}>Cerrar sesión</Text>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        padding: 24
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 24
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 20
    },
    text: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600'
    },
    subtext: {
        color: '#94A3B8',
        marginTop: 8
    },
    logout: {
        marginTop: 'auto'
    },
    logoutText: {
        color: '#EF4444',
        textAlign: 'center',
        fontWeight: '600'
    }
});

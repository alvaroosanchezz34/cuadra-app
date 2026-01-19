import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import api from '../../src/api/api';
import { removeToken } from '../../src/utils/storage';

type Movement = {
    id: string;
    type: 'income' | 'expense';
    amount: string;
    date: string;
};

export default function Dashboard() {
    const [movements, setMovements] = useState<Movement[]>([]);

    const loadMovements = async () => {
        try {
            const res = await api.get('/movements');
            setMovements(res.data);
        } catch {
            Alert.alert('Error', 'No se pudieron cargar los movimientos');
        }
    };

    useEffect(() => {
        loadMovements();
    }, []);

    const logout = async () => {
        await removeToken();
        router.replace('/');
    };

    const renderItem = ({ item }: { item: Movement }) => (
        <View style={styles.card}>
            <Text style={styles.amount}>
                {item.type === 'income' ? '+' : '-'}{item.amount} €
            </Text>
            <Text style={styles.date}>{item.date}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Movimientos</Text>

            <FlatList
                data={movements}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ gap: 12 }}
            />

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
        marginBottom: 16
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 16
    },
    amount: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF'
    },
    date: {
        color: '#94A3B8',
        marginTop: 4
    },
    addButton: {
        position: 'absolute',
        bottom: 80,
        right: 24,
        backgroundColor: '#22C55E',
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center'
    },
    addText: {
        fontSize: 32,
        color: '#000'
    },
    logout: {
        marginTop: 16
    },
    logoutText: {
        color: '#EF4444',
        textAlign: 'center',
        fontWeight: '600'
    }
});

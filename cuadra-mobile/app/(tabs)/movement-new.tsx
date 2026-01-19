import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { router } from 'expo-router';
import api from '../../src/api/api';

export default function NewMovement() {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<'income' | 'expense'>('income');

    const save = async () => {
        try {
            await api.post('/movements', {
                type,
                amount: Number(amount),
                date: new Date().toISOString().split('T')[0]
            });

            router.back();
        } catch (e: any) {
            if (e.response?.status === 403) {
                Alert.alert('Límite alcanzado', e.response.data.message);
            } else {
                Alert.alert('Error', 'No se pudo crear el movimiento');
            }
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Nuevo movimiento</Text>

            <View style={styles.selector}>
                <Pressable
                    style={[styles.option, type === 'income' && styles.active]}
                    onPress={() => setType('income')}
                >
                    <Text style={styles.optionText}>Ingreso</Text>
                </Pressable>

                <Pressable
                    style={[styles.option, type === 'expense' && styles.active]}
                    onPress={() => setType('expense')}
                >
                    <Text style={styles.optionText}>Gasto</Text>
                </Pressable>
            </View>

            <TextInput
                placeholder="Importe"
                placeholderTextColor="#999"
                keyboardType="numeric"
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
            />

            <Pressable style={styles.button} onPress={save}>
                <Text style={styles.buttonText}>Guardar</Text>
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
    selector: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24
    },
    option: {
        flex: 1,
        backgroundColor: '#1E293B',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center'
    },
    active: {
        backgroundColor: '#22C55E'
    },
    optionText: {
        color: '#FFFFFF',
        fontWeight: '600'
    },
    input: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        color: '#FFFFFF',
        fontSize: 16,
        marginBottom: 24
    },
    button: {
        backgroundColor: '#22C55E',
        paddingVertical: 16,
        borderRadius: 12
    },
    buttonText: {
        color: '#000',
        fontWeight: '700',
        textAlign: 'center'
    }
});

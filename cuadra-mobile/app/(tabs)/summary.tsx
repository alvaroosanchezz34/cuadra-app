import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import api from '../../src/api/api';

type Movement = {
    id: string;
    type: 'income' | 'expense';
    amount: string;
    date: string;
};

export default function Summary() {
    const [income, setIncome] = useState(0);
    const [expense, setExpense] = useState(0);

    useEffect(() => {
        const loadSummary = async () => {
            const res = await api.get('/movements');

            const now = new Date();
            const month = now.getMonth();
            const year = now.getFullYear();

            let totalIncome = 0;
            let totalExpense = 0;

            res.data.forEach((m: Movement) => {
                const d = new Date(m.date);
                if (d.getMonth() === month && d.getFullYear() === year) {
                    if (m.type === 'income') totalIncome += Number(m.amount);
                    else totalExpense += Number(m.amount);
                }
            });

            setIncome(totalIncome);
            setExpense(totalExpense);
        };

        loadSummary();
    }, []);

    const balance = income - expense;

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Resumen mensual</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Ingresos</Text>
                <Text style={styles.income}>+ {income.toFixed(2)} €</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Gastos</Text>
                <Text style={styles.expense}>- {expense.toFixed(2)} €</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Balance</Text>
                <Text
                    style={[
                        styles.balance,
                        balance >= 0 ? styles.positive : styles.negative
                    ]}
                >
                    {balance.toFixed(2)} €
                </Text>
            </View>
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
        padding: 20,
        marginBottom: 16
    },
    label: {
        color: '#94A3B8',
        marginBottom: 4
    },
    income: {
        color: '#22C55E',
        fontSize: 20,
        fontWeight: '700'
    },
    expense: {
        color: '#EF4444',
        fontSize: 20,
        fontWeight: '700'
    },
    balance: {
        fontSize: 24,
        fontWeight: '800'
    },
    positive: {
        color: '#22C55E'
    },
    negative: {
        color: '#EF4444'
    }
});

import { Tabs, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { getToken } from '../../src/utils/storage';

export default function TabsLayout() {
    const [loading, setLoading] = useState(true);
    const [isAuth, setIsAuth] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            const token = await getToken();
            setIsAuth(!!token);
            setLoading(false);
        };
        checkAuth();
    }, []);

    if (loading) return null;

    if (!isAuth) {
        return <Redirect href="/login" />;
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: 'Movimientos' }} />
            <Tabs.Screen name="movement-new" options={{ title: 'Añadir' }} />
            <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
            <Tabs.Screen
                name="summary"
                options={{
                    title: 'Resumen',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="pie-chart" color={color} size={size} />
                    )
                }}
            />

        </Tabs>
    );
}

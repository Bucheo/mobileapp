import AsyncStorage from '@react-native-async-storage/async-storage';
import { changePushDevice } from '@/api/user/notification.api';

const DEVICE_TOKEN_KEY = 'appointment_push_device_token';

export async function savePushDevice(token: string, signal: AbortSignal) {
    await changePushDevice(token, 'PUT', signal);
    await AsyncStorage.setItem(DEVICE_TOKEN_KEY, token);
}

export async function removePushDevice() {
    const token = await AsyncStorage.getItem(DEVICE_TOKEN_KEY);
    if (!token) return;
    await changePushDevice(token, 'DELETE');
    await AsyncStorage.removeItem(DEVICE_TOKEN_KEY);
}

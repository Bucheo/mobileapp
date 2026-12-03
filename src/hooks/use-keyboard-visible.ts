import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

/** 화면 키보드가 열려 있는지 알려 줍니다. iOS 는 열리기 직전에, Android 는 열린 뒤에 바뀝니다. */
export function useKeyboardVisible() {
    const [visible, setVisible] = useState(() => Keyboard.isVisible());

    useEffect(() => {
        const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
        const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
        const show = Keyboard.addListener(showEvent, () => setVisible(true));
        const hide = Keyboard.addListener(hideEvent, () => setVisible(false));
        return () => {
            show.remove();
            hide.remove();
        };
    }, []);

    return visible;
}

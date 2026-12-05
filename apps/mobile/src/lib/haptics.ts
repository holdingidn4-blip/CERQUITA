import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * Vibración corta al tocar y al confirmar. En Android usa los efectos del sistema (respetan la
 * configuración de vibración del teléfono); en la web no hace nada. Nunca lanza errores.
 */
export function tapFeedback(): void {
  if (Platform.OS === 'android') {
    Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Virtual_Key).catch(() => undefined);
  } else if (Platform.OS === 'ios') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
  }
}

/** Cambio de pestaña o de opción. */
export function selectionFeedback(): void {
  if (Platform.OS === 'android') {
    Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Segment_Tick).catch(() => undefined);
  } else if (Platform.OS === 'ios') {
    Haptics.selectionAsync().catch(() => undefined);
  }
}

/** Algo salió bien (pedido publicado, nota guardada, consulta respondida). */
export function successFeedback(): void {
  if (Platform.OS === 'android') {
    Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Confirm).catch(() => undefined);
  } else if (Platform.OS === 'ios') {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
  }
}

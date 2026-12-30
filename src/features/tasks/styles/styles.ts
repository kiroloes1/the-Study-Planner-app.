import { StyleSheet } from 'react-native';

export const palette = {
  purple: '#5F33E1', lavender: '#EEE8FF', ink: '#24252C', muted: '#68647A',
  red: '#CE2424', white: '#FFFFFF',
};

export const font = {
  regular: 'Lexend_400Regular', medium: 'Lexend_500Medium',
  semi: 'Lexend_600SemiBold', bold: 'Lexend_700Bold',
};

export const shadow = {
  shadowColor: '#583AC5', shadowOpacity: 0.09, shadowRadius: 16,
  shadowOffset: { width: 0, height: 7 }, elevation: 3,
};

export const ui = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  center: { alignItems: 'center', justifyContent: 'center' },
  page: { flex: 1, backgroundColor: palette.white },
  content: { width: '100%', alignSelf: 'center', maxWidth: 600, flex: 1 },
  title: { fontFamily: font.semi, fontSize: 19, color: palette.ink },
  text: { fontFamily: font.medium, fontSize: 15, color: palette.ink },
  label: { fontFamily: font.regular, fontSize: 12, color: palette.muted },
  error: { fontFamily: font.regular, color: '#AC1A26', fontSize: 14, textAlign: 'center' },
  icon: { height: 44, width: 44, alignItems: 'center', justifyContent: 'center' },
  tile: { ...shadow, backgroundColor: palette.white, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, gap: 3 },
  field: { ...shadow, backgroundColor: palette.white, borderRadius: 14, padding: 16, minHeight: 72, gap: 6 },
  overlay: { flex: 1, padding: 22, backgroundColor: 'rgba(25,22,32,0.32)', justifyContent: 'center', alignItems: 'center' },
  dialog: { width: '100%', maxWidth: 370, maxHeight: '90%', borderRadius: 18, padding: 18, backgroundColor: 'white', gap: 16 },
});

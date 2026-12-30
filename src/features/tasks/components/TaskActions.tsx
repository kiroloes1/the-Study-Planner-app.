import { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { font, palette, shadow, ui } from '../styles/styles';

type ButtonProps = {
  label: string;
  onPress: () => void;
  danger?: boolean;
  busy?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function TaskButton({ label, onPress, danger, busy, disabled, accessibilityLabel }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={busy || disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button, { backgroundColor: danger ? palette.red : palette.purple },
        (pressed || disabled) && { opacity: 0.65 },
      ]}
    >
      {busy ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>{label}</Text>}
    </Pressable>
  );
}

type ActionsProps = {
  title: string;
  pending: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function TaskActions({ title, pending, onEdit, onDelete }: ActionsProps) {
  const [confirm, setConfirm] = useState(false);
  return (
    <View style={styles.buttons}>
      <View style={ui.fill}>
        <TaskButton label="Edit" accessibilityLabel={`Edit ${title}`} onPress={onEdit} disabled={pending} />
      </View>
      <View style={ui.fill}>
        <TaskButton label="Delete" accessibilityLabel={`Delete ${title}`} danger disabled={pending} onPress={() => setConfirm(true)} />
      </View>
      <Modal transparent visible={confirm} animationType="fade" onRequestClose={() => setConfirm(false)}>
        <View style={ui.overlay}>
          <View style={ui.dialog} accessibilityViewIsModal>
            <Text style={[ui.title, { textAlign: 'center' }]}>Are You Sure?</Text>
            <Text numberOfLines={2} style={[ui.text, { textAlign: 'center' }]}>Delete “{title}”?</Text>
            <View style={ui.row}>
              <View style={ui.fill}>
                <TaskButton label="Yes" danger onPress={() => { setConfirm(false); onDelete(); }} />
              </View>
              <View style={ui.fill}>
                <TaskButton label="No" onPress={() => setConfirm(false)} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: { flexDirection: 'row', gap: 18, marginTop: 4 },
  button: { ...shadow, minHeight: 44, paddingHorizontal: 10, paddingVertical: 10, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: 'white', textAlign: 'center', fontFamily: font.semi, fontSize: 16 },
});

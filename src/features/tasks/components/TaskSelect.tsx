import { Ionicons } from '@expo/vector-icons';
import { type ReactNode, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { palette, ui } from '../styles/styles';

type Props<T extends string | number | null> = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  children?: ReactNode;
  tint?: string;
};

export default function TaskSelect<T extends string | number | null>({
  label, icon, value, options, onChange, children, tint,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const current = options.find(item => item.value === value);
  const close = () => setOpen(false);
  return (
    <>
      <Pressable accessibilityLabel={`${label}, ${current?.label ?? 'Loading'}`} accessibilityRole="button"
        onPress={() => setOpen(true)} style={[ui.field, ui.row, tint ? { backgroundColor: tint } : null]}>
        <Ionicons name={icon} color={icon === 'briefcase' ? '#E064A9' : palette.purple} size={22} />
        <View style={[ui.fill, { gap: 3 }]}>
          <Text style={ui.label}>{label}</Text>
          <Text style={ui.text} numberOfLines={1}>{current?.label ?? 'Loading…'}</Text>
        </View>
        <Ionicons name="caret-down" size={18} />
      </Pressable>
      {open && (
        <Modal visible transparent animationType="fade" onRequestClose={close}>
          <View style={ui.overlay}>
            <View style={ui.dialog}>
              <View style={ui.between}>
                <Text style={ui.title}>{label}</Text>
                <Pressable style={ui.icon} accessibilityRole="button" accessibilityLabel="Close" onPress={close}>
                  <Ionicons name="close" size={22} />
                </Pressable>
              </View>
              <ScrollView keyboardShouldPersistTaps="handled">
                {options.map(option => (
                  <Pressable key={String(option.value)} style={[ui.between, { minHeight: 48 }]}
                    accessibilityRole="radio" aria-checked={value === option.value}
                    onPress={() => { onChange(option.value); close(); }}>
                    <Text style={[ui.text, ui.fill]}>{option.label}</Text>
                    {option.value === value && <Ionicons name="checkmark" color={palette.purple} size={22} />}
                  </Pressable>
                ))}
                {children}
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}

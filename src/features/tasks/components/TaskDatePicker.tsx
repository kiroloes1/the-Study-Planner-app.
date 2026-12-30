import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { dateKey, formatDay, localDate } from '../domain/taskRules';
import { font, palette, ui } from '../styles/styles';

type Props = { value: string; onChange: (value: string) => void };

export default function TaskDatePicker({ value, onChange }: Props) {
  const [month, setMonth] = useState<Date | null>(null);
  const selected = month ?? localDate(value);
  const year = selected.getFullYear();
  const index = selected.getMonth();
  const start = new Date(year, index, 1).getDay();
  const length = new Date(year, index + 1, 0).getDate();
  const choose = (key: string) => {
    onChange(key);
    setMonth(null);
  };

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`Due date, ${formatDay(value)}`}
        style={[ui.field, ui.row]} onPress={() => setMonth(localDate(value))}>
        <Ionicons name="calendar" color={palette.purple} size={22} />
        <View style={ui.fill}>
          <Text style={ui.label}>Due Date</Text>
          <Text style={ui.text}>{formatDay(value)}</Text>
        </View>
        <Ionicons name="caret-down" size={18} />
      </Pressable>
      {month && (
        <Modal visible transparent animationType="fade" onRequestClose={() => setMonth(null)}>
          <View style={ui.overlay}>
            <View style={ui.dialog}>
              <View style={ui.between}>
                <Pressable style={ui.icon} accessibilityRole="button" accessibilityLabel="Previous month"
                  onPress={() => setMonth(new Date(year, index - 1, 1))}>
                  <Ionicons name="chevron-back" size={21} />
                </Pressable>
                <Text style={ui.text}>{selected.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Text>
                <Pressable style={ui.icon} accessibilityRole="button" accessibilityLabel="Next month"
                  onPress={() => setMonth(new Date(year, index + 1, 1))}>
                  <Ionicons name="chevron-forward" size={21} />
                </Pressable>
              </View>
              <View style={styles.grid}>
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                  <View key={day} style={styles.day}><Text style={ui.label}>{day}</Text></View>
                ))}
                {Array.from({ length: start + length }, (_, i) => {
                  const day = i - start + 1;
                  if (day < 1) return <View key={i} style={styles.day} />;
                  const key = dateKey(new Date(year, index, day));
                  return (
                    <Pressable key={i} accessibilityRole="button" accessibilityLabel={formatDay(key)}
                      aria-pressed={value === key} onPress={() => choose(key)}
                      style={[styles.day, key === value && styles.selected]}>
                      <Text style={[ui.text, key === value && { color: 'white' }]}>{day}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={ui.between}>
                <Pressable accessibilityRole="button" onPress={() => choose(dateKey())}><Text style={styles.link}>Today</Text></Pressable>
                <Pressable accessibilityRole="button" onPress={() => setMonth(null)}><Text style={styles.link}>Cancel</Text></Pressable>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  day: { width: '14.2857%', height: 42, justifyContent: 'center', alignItems: 'center' },
  selected: { borderRadius: 16, backgroundColor: palette.purple },
  link: { padding: 10, fontFamily: font.semi, color: palette.purple },
});

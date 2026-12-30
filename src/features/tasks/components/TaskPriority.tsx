import { priorities, type Priority } from '../types/task.types';
import TaskSelect from './TaskSelect';

export default function TaskPriority({ value, onChange }: { value: Priority; onChange: (priority: Priority) => void }) {
  return (
    <TaskSelect label="Priority" icon="flag" value={value} onChange={onChange}
      options={priorities.map(priority => ({ value: priority, label: priority }))} />
  );
}

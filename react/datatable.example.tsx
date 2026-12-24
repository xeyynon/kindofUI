import { DataTable } from './kindofui/react/datatable';

const people = [
  { name: 'Aditi Rao', team: 'Design', tasks: 42, onTime: 96 },
  { name: 'Kabir Sen', team: 'Engineering', tasks: 57, onTime: 88 },
  { name: 'Meera Iyer', team: 'Engineering', tasks: 38, onTime: 92 },
  { name: 'Rohan Shah', team: 'Product', tasks: 21, onTime: 99 },
  { name: 'Zoya Khan', team: 'Design', tasks: 33, onTime: 85 },
  { name: 'Vikram Das', team: 'Support', tasks: 64, onTime: 90 }
];

export default function App() {
  return (
    <DataTable label="Tasks per person" rows={people} rowKey={p => p.name} defaultSort={{ column: 'tasks', direction: 'descending' }} columns={[
      { id: 'name', label: 'Name', value: p => p.name },
      { id: 'team', label: 'Team', value: p => p.team },
      { id: 'tasks', label: 'Tasks', value: p => p.tasks },
      { id: 'onTime', label: 'On time', value: p => p.onTime, cell: p => `${p.onTime}%` }
    ]} />
  );
}

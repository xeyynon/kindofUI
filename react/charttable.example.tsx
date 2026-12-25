import { ChartTable } from './kindofui/react/charttable';

const years = ['2021', '2022', '2023', '2024', '2025', '2026'];
const loans = [{ name: 'Books', values: [820, 790, 760, 700, 690, 650] }, { name: 'E-books', values: [210, 260, 330, 420, 480, 560] }];

export default function App() {
  return <ChartTable title="Loans in thousands" note="Example data" finding="Library books are still ahead, but e-books come closer each year." timeName="Year" times={years} series={loans} texts={{ read: 'Read the chart year by year' }} />;
}

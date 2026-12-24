import { BarChart, Dashboard, Kpi, Kpis } from './kindofui/react/dashboard';

const links = ['Overview', 'Orders', 'Products', 'Customers', 'Settings'].map(label => ({ label, href: `#${label.toLowerCase()}` }));
const orders = [35, 50, 42, 60, 55, 72, 66, 80, 74, 92].map((value, i) => ({ label: `Day ${i * 3 + 1}`, value }));

export default function App() {
  return (
    <Dashboard title="Overview" links={links} current="#overview" tools={<span>Last 30 days</span>}>
      <Kpis>
        <Kpi name="Revenue" value="₹4.2L" change="12%" />
        <Kpi name="Orders" value="1,284" change="4%" />
        <Kpi name="Refunds" value="0.8%" change="0.2%" good={false} />
      </Kpis>
      <BarChart label="Orders in a day" data={orders} max={100} />
    </Dashboard>
  );
}

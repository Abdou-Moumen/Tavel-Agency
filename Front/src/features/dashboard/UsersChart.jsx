import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDarkMode } from "../../context/DarkModeContext";
import styled from 'styled-components';
import Heading from '../../ui/Heading';

const BarBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 2.4rem 3.2rem;
  grid-column: 1 / span 2;

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }
`;


const fakeData = [
  { name: 'Employee A', orders: 480 },
  { name: 'Employee B', orders: 580 },
  { name: 'Employee C', orders: 550 },
  { name: 'Employee D', orders: 600 },
  { name: 'Employee E', orders: 700 },
  // Add more employee data as needed
];

const UsersChart = () => {
  const { isDarkMode } = useDarkMode();

  const colors = isDarkMode
    ? {
        orders: { fill: "#4f46e5" },
        text: "#e5e7eb",
        background: "#18212f",
      }
    : {
        orders: { fill: "#4f46e5" },
        text: "#374151",
        background: "#fff",
      };

  return (
    <BarBox>
      <Heading>Employee Orders</Heading>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={fakeData}>
          <XAxis  dataKey="name" tickLine={{ stroke: colors.text }} tick={{ fill: colors.text ,fontSize: 12 }} interval={0} />
          <YAxis tickLine={{ stroke: colors.text }} tick={{ fill: colors.text }} />
          <CartesianGrid strokeDasharray="3" />
          <Tooltip contentStyle={{ backgroundColor: colors.background }} />
          {/* <Legend /> */}
          <Bar dataKey="orders" fill={colors.orders.fill} />
        </BarChart>
      </ResponsiveContainer>
    </BarBox>
  );
};

export default UsersChart;
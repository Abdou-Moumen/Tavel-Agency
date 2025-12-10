import styled from "styled-components";
import DashboardBox from "./DashboardBox";
import Heading from "../../ui/Heading";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useDarkMode } from "../../context/DarkModeContext";
//import { format } from "date-fns";

const StyledSalesChart = styled(DashboardBox)`
  grid-column: 1 / -1;

  /* Hack to change grid line colors */
  & .recharts-cartesian-grid-horizontal line,
  & .recharts-cartesian-grid-vertical line {
    stroke: var(--color-grey-300);
  }
`;

const fakeData = [
  { label: "Jan 09", totalOrders: 480, extrasSales: 20 },
  { label: "Jan 10", totalOrders: 580, extrasSales: 100 },
  { label: "Jan 11", totalOrders: 550, extrasSales: 150 },
  { label: "Jan 12", totalOrders: 600, extrasSales: 50 },
  { label: "Jan 13", totalOrders: 700, extrasSales: 150 },
  { label: "Jan 14", totalOrders: 800, extrasSales: 150 },
  { label: "Jan 15", totalOrders: 700, extrasSales: 200 },
  { label: "Jan 16", totalOrders: 650, extrasSales: 200 },
  { label: "Jan 17", totalOrders: 600, extrasSales: 300 },
  { label: "Jan 18", totalOrders: 550, extrasSales: 100 },
  { label: "Jan 19", totalOrders: 700, extrasSales: 100 },
  { label: "Jan 20", totalOrders: 800, extrasSales: 200 },
  { label: "Jan 21", totalOrders: 700, extrasSales: 100 },
  { label: "Jan 22", totalOrders: 810, extrasSales: 50 },
  { label: "Jan 23", totalOrders: 950, extrasSales: 250 },
  { label: "Jan 24", totalOrders: 970, extrasSales: 100 },
  { label: "Jan 25", totalOrders: 900, extrasSales: 200 },
  { label: "Jan 26", totalOrders: 950, extrasSales: 300 },
  { label: "Jan 27", totalOrders: 850, extrasSales: 200 },
  { label: "Jan 28", totalOrders: 900, extrasSales: 100 },
  { label: "Jan 29", totalOrders: 800, extrasSales: 300 },
  { label: "Jan 30", totalOrders: 950, extrasSales: 200 },
  { label: "Jan 31", totalOrders: 1100, extrasSales: 300 },
  { label: "Feb 01", totalOrders: 1200, extrasSales: 400 },
  { label: "Feb 02", totalOrders: 1250, extrasSales: 300 },
  { label: "Feb 03", totalOrders: 1400, extrasSales: 450 },
  { label: "Feb 04", totalOrders: 1500, extrasSales: 500 },
  { label: "Feb 05", totalOrders: 1400, extrasSales: 600 },
  { label: "Feb 06", totalOrders: 1450, extrasSales: 400 },
];





const OrdersChart = () => {



  const {isDarkMode} = useDarkMode()
  const colors = isDarkMode
    ? {
        totalSales: { stroke: "#4f46e5", fill: "#4f46e5" },
        extrasSales: { stroke: "#22c55e", fill: "#22c55e" },
        text: "#e5e7eb",
        background: "#18212f",
      }
    : {
        totalSales: { stroke: "#4f46e5", fill: "#c7d2fe" },
        extrasSales: { stroke: "#16a34a", fill: "#dcfce7" },
        text: "#374151",
        background: "#fff",
      };


      // TODO add this latter {format(fakeData.at(0),'MMM dd yyyy')} &mdash; {format(fakeData.at(-1),'MMM dd yyyy')}
  return (
    <StyledSalesChart>
      <Heading>Orders  </Heading>

       <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={fakeData}>
          <XAxis dataKey="label" tickLine={{stroke :colors.text}} tick={{ fill: colors.text }} />
          <YAxis  tickLine={{stroke :colors.text}} tick={{ fill: colors.text }} />
          <CartesianGrid strokeDasharray='4' />
          <Tooltip contentStyle={{backgroundColor :colors.background}} />

          <Area
            type="monotone"
            dataKey="totalOrders"
            stroke={colors.totalSales.stroke}
            fill={colors.totalSales.fill}
          />
          
        </AreaChart>
       </ResponsiveContainer>
    </StyledSalesChart>
  )
}

export default OrdersChart
    

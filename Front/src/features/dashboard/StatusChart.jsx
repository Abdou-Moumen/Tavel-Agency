import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import styled from "styled-components";
import { useDarkMode } from "../../context/DarkModeContext";
import Heading from "../../ui/Heading";
//import { useDarkMode } from "../../context/DarkModeContext";

const ChartBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 2.4rem 3.2rem;
  grid-column: 3 / span 2;

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }
`;







const startDataLight = [
  {
    name: "Paid",
    value: 10,
    color: "#ef4444",
  },
  {
    name: "UnPaid",
    value: 20,
    color: "#f97316",

  },
  {
    name: "verse",
    value: 30,
    color: "#eab308",
  },
];

const startDataDark = [
  {
    name: "Paid",
    value: 10,
    color: "#b91c1c",
  },
  {
    name: "UnPaid",
    value: 20,
    color: "#c2410c",
  },
  {
    name: "verse",
    value: 30,
    color: "#a16207",
  },
  
];

// function prepareData(startData, stays) {
//   // A bit ugly code, but sometimes this is what it takes when working with real data 😅

//   function incArrayValue(arr, field) {
//     return arr.map((obj) =>
//       obj.duration === field ? { ...obj, value: obj.value + 1 } : obj
//     );
//   }

//   const data = stays
//     .reduce((arr, cur) => {
//       const num = cur.numNights;
//       if (num === 1) return incArrayValue(arr, "1 night");
//       if (num === 2) return incArrayValue(arr, "2 nights");
//       if (num === 3) return incArrayValue(arr, "3 nights");
//       if ([4, 5].includes(num)) return incArrayValue(arr, "4-5 nights");
//       if ([6, 7].includes(num)) return incArrayValue(arr, "6-7 nights");
//       if (num >= 8 && num <= 14) return incArrayValue(arr, "8-14 nights");
//       if (num >= 15 && num <= 21) return incArrayValue(arr, "15-21 nights");
//       if (num >= 21) return incArrayValue(arr, "21+ nights");
//       return arr;
//     }, startData)
//     .filter((obj) => obj.value > 0);

//   return data;
// }




const StatusChart = () => {

  const { isDarkMode } = useDarkMode();

  const startData = isDarkMode ? startDataDark : startDataLight;


  return (
    <ChartBox>
      <Heading>Status  </Heading>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={startData}
            dataKey="value"
            nameKey="name"
            cx="40%"
            cy="50%"
            innerRadius={85}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={3}
          >
            {startData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke={entry.color} />
            ))}
          </Pie>
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            width="30%"
            iconSize={15}
            iconType="circle"
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </ChartBox>
  );
};

export default StatusChart;



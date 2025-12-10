import styled from "styled-components";
import Stats from "./Stats";
import OrdersChart from "./OrdersChart";
import StatusChart from "./StatusChart";
import UsersChart from "./UsersChart";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;


const DashboardLayout = () => {
  return (
    <StyledDashboardLayout>
      <Stats/>
      <UsersChart/>
      <StatusChart/>
      <OrdersChart/>
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;

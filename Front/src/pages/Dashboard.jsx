// import DashboardFilter from "../features/dashboard/DashboardFilter";
 import DashboardLayout from "../features/dashboard/DashboardLayout";
import { useGetUser } from "@/features/authentication/useGetUser";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import { useTranslation } from "react-i18next";

function Dashboard() {
  const {user} = useGetUser()
  const {t} = useTranslation()
  return (
    <>
    <Row type="horizontal">
      <Heading as="h1">{`${t('Welcome')} ${user.role}` }</Heading>
      {/* <DashboardFilter/> */}
    </Row>

    <DashboardLayout/>
    </>
  );
}

export default Dashboard;

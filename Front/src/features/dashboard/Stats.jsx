import { HiOutlineBanknotes, HiOutlineBriefcase, HiOutlineCalendarDays, HiOutlineChartBar } from "react-icons/hi2"
import Stat from "./Stat"




const Stats = () => {
  return (
    <>
    <Stat icon={<HiOutlineBriefcase />} title="Orders" value="1,200" color="blue" />
    <Stat icon={<HiOutlineBanknotes />} title="Revenue" value="$1,200" color="green" />
    <Stat icon={<HiOutlineCalendarDays />} title="NonPaid" value="1,200" color="indigo" />
    <Stat icon={<HiOutlineChartBar />} title="Client" value="1,200" color="yellow" />
      
    </>
  )
}

export default Stats

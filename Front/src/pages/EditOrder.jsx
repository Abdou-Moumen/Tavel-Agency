import EditBookingImagesForm from "@/features/bookings/EditBookingImagesForm"
import EditBookingForm from "../features/bookings/EditBookingForm"
//import Heading from "../ui/Heading"
import Row from "../ui/Row"


const EditOrder = () => {
  return (
    <>
    

      <Row>
       
        <EditBookingForm/>
      </Row>

      <Row>
        
        <EditBookingImagesForm/>
      </Row>

    
  </>
  )
}

export default EditOrder

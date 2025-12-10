

import { useTranslation } from "react-i18next";
import Button from "../../ui/Button";
//import CreateCabinForm from "./CreateCabinForm";

import { useNavigate } from "react-router-dom";

const AddBooking = () => {


    const navigate = useNavigate()

    const { t } = useTranslation();

    


  return (
    <div>
      <Button onClick={()=>navigate('/createOrder')}>{t('add Order')}</Button>
        
    </div>
  )
}

export default AddBooking

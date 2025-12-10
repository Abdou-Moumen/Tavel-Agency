
import { useState } from "react";
import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import CreateCabinForm from "./CreateCabinForm";
import { useTranslation } from 'react-i18next';

const AddCabin = () => {
    const { t } = useTranslation();
    const [showmodel,setshowmodel] = useState(false)


  return (
    <div>
      <Button onClick={()=>setshowmodel((showmodel)=>!showmodel)}>{t('add User')}</Button>
        {
        showmodel
         && 
        <Modal onCloseModel={()=>setshowmodel((showmodel)=>!showmodel)} >
            <CreateCabinForm onCloseModel={()=>setshowmodel((showmodel)=>!showmodel)} />
        </Modal> 
        }
    </div>
  )
}

export default AddCabin

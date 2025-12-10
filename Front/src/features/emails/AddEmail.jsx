import Button from "../../ui/Button.jsx";
import {useNavigate, useParams} from "react-router-dom";
import {useTranslation} from "react-i18next";

const AddEmail = () => {

const { t } = useTranslation();
const navigate = useNavigate()
const {AgencyId} = useParams();

    return (
        <div>
      <Button onClick={()=> AgencyId ? navigate(`/agencies/${AgencyId}/createEmail`) : navigate('/createEmail')}>{t('add Email')}</Button>

    </div>
    );
}

export default AddEmail;
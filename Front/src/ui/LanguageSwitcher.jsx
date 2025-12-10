
import { useTranslation } from 'react-i18next';
import { GrLanguage } from "react-icons/gr";

import ButtonIcon from './ButtonIcon';


function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.language === 'en' ? i18n.changeLanguage('fr') : i18n.changeLanguage('en');
  };

  return (
    <>
      <ButtonIcon onClick={toggleLanguage}><GrLanguage/></ButtonIcon>
    </>
  );
}

export default LanguageSwitcher;
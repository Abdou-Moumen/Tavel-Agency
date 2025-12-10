
import { useTranslation } from 'react-i18next';


function Empty({ resource }) {
  const { t } = useTranslation();
  return <p>{t('No')} {resource} {t('could be found.')}</p>;
}

export default Empty;

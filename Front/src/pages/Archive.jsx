import { useTranslation } from 'react-i18next'; // Import useTranslation hook
import ArchiveTable from '@/features/archive/ArchiveTable';
import Heading from '../ui/Heading';
import Row from '../ui/Row';

function Archive() {
    const { t } = useTranslation(); // Initialize translation hook

    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">{t('All Archives')}</Heading>
            </Row>

            <Row>
                <ArchiveTable />
            </Row>
        </>
    );
}

export default Archive;

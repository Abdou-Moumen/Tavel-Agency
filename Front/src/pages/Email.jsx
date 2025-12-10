import { useTranslation } from 'react-i18next';
import Heading from "../ui/Heading.jsx";
import Row from "../ui/Row.jsx";
import AddEmail from "../features/emails/AddEmail.jsx";
import EmailTable from "../features/emails/EmailTable.jsx";

const Email = () => {
    const { t } = useTranslation();

    return (
        <>
            <Row type="horizontal">
                {/* Update heading to use translation */}
                <Heading as="h1">{t('All Emails')}</Heading>

                {/* Add the email to add email here */}
                <AddEmail/>
            </Row>

            <Row>
                {/* Add the email table here */}
                <EmailTable/>
            </Row>
        </>
    );
}

export default Email;

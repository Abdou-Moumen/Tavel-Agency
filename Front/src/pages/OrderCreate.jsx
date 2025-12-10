import { useTranslation } from 'react-i18next'; // Import useTranslation hook
import CreateBookingForm from "../features/bookings/CreateBookingForm";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

function OrderCreate() {
    const { t } = useTranslation(); // Initialize translation hook

    return (
        <>
            <Heading as="h1">{t('Create order')}</Heading>

            <Row>
                <CreateBookingForm />
            </Row>
        </>
    );
}

export default OrderCreate;

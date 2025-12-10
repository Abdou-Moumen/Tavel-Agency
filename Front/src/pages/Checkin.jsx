import BookingCheckinForm from "../features/bookings/BookingCheckinForm";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import { useTranslation } from 'react-i18next'; // Importing useTranslation hook

const Checkin = () => {
  const { t } = useTranslation(); // Using useTranslation hook to access t function

  return (
    <>
      <Heading as="h1">{t('Payment')}</Heading> {/* Translating heading */}
      <Row>
        <Heading as="h3">{t('Add Payment')}</Heading> {/* Translating sub-heading */}
        <BookingCheckinForm/>
      </Row>
    </>
  );
}

export default Checkin;

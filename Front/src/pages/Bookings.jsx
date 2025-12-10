import AddBooking from "../features/bookings/AddBooking";
import BookingTable from "../features/bookings/BookingTable";
// import BookingTableOperations from "../features/bookings/BookingTableOperations";
import SearchOrders from "../features/bookings/SearchOrders"; // Corrected import
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import  { useState } from "react";
import { useTranslation } from 'react-i18next'; // Importing useTranslation hook

function Bookings() {
  const { t } = useTranslation(); // Using useTranslation hook to access t function

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
      setSearchQuery(query);
  };

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">{t('All Orders')}</Heading> {/* Translating heading */}
        <SearchOrders onSearch={handleSearch} /> 
        <AddBooking />
      </Row>

      <Row>
        <BookingTable searchQuery={searchQuery} />
      </Row>
    </>
  );
}

export default Bookings;

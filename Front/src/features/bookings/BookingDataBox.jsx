import styled from "styled-components";
import { format, isToday } from "date-fns";
import { useTranslation } from 'react-i18next'; // Importing useTranslation
import {
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";

import DataItem from "../../ui/DataItem";
import { formatDistanceFromNow, formatCurrency } from "../../utils/helpers";
import { FiUser } from "react-icons/fi";

const StyledBookingDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  overflow: hidden;
`;

const Header = styled.header`
  background-color: var(--color-brand-500);
  padding: 2rem 4rem;
  color: #e0e7ff;
  font-size: 1.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.8rem;
  }

  & span {
    font-family: "Sono";
    font-size: 2rem;
    margin-left: 4px;
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);
`;

const Price = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem 3.2rem;
  border-radius: var(--border-radius-sm);
  margin-top: 2.4rem;

  background-color: ${(props) =>
    props.isPaid ? "var(--color-green-100)" : "var(--color-yellow-100)"};
  color: ${(props) =>
    props.isPaid ? "var(--color-green-700)" : "var(--color-yellow-700)"};

  & p:last-child {
    text-transform: uppercase;
    font-size: 1.4rem;
    font-weight: 600;
  }

  svg {
    height: 2.4rem;
    width: 2.4rem;
    color: currentColor !important;
  }
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;
`;

function BookingDataBox({ order }) {
  const {
    created_at,
    created_at: startDate,
    expirationDate: endDate,
    total_Amount,
    first_name,
    last_name,
    email,
    phone_1,
    phone_2,
    birthDate,
    remainingAmount,
    status,
  } = order;

  const { t } = useTranslation(); // Using the translation hook

  let isPaid = false;

  if (status === "confirmed") {
    isPaid = true;
  }

  return (
    <StyledBookingDataBox>
      <Header>
        <div>
          <FiUser />
          <p>
             <span>{`${first_name} ${last_name}`}</span>
          </p>
        </div>

        <p>
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? t("Today")
            : formatDistanceFromNow(startDate)}
          ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>
      </Header>

      <Section>
        <Guest>
          <p>
            {`${first_name} ${last_name}`} 
          </p>
          <span>&bull;</span>
          <p>{phone_1}</p>
          <span>&bull;</span>
          {phone_2!==null && <p>{phone_2}</p>}
          <span>&bull;</span>
          <p>{email}</p>
          <span>&bull;</span>
          <p>
            {format(new Date(birthDate), "EEE, MMM dd yyyy")}
          </p>
        </Guest>

        <Price isPaid={isPaid}>
          <DataItem icon={<HiOutlineCurrencyDollar />} label={`${t("Total price")}`}>
            {formatCurrency(total_Amount)}
          </DataItem>
          <DataItem icon={<HiOutlineCurrencyDollar />} label={`${t("remains")}`}>
            {formatCurrency(remainingAmount)}
          </DataItem>
          <p>{isPaid ? t("Paid") : t("Will pay at property")}</p>
        </Price>
        
      </Section>

      <Footer>
      <p>{t("Ordered")} {format(new Date(created_at), "EEE, MMM dd yyyy, p")}</p>
      </Footer>
    </StyledBookingDataBox>
  );
}

export default BookingDataBox;

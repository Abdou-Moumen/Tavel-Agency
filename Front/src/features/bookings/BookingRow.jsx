import styled from "styled-components";
import { format, isToday, parseISO } from "date-fns";
import { useTranslation } from 'react-i18next'; // Importing useTranslation

import Tag from "../../ui/Tag";
import Table from "../../ui/Table";

import { subtractDates, formatDistanceFromNow } from "../../utils/helpers";
import Menus from "../../ui/Menus";
import { HiArrowDownOnSquare, HiEye, HiPencil } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function BookingRow({
  order
}) {
  const {
    id,
    created_at: createdAtStr,
    expirationDate: expirationDateStr,
    total_Amount,
    status,
    first_name,
    last_name
  } = order;

  const startDate = parseISO(createdAtStr);
  const endDate = parseISO(expirationDateStr);
  const navigate  = useNavigate();
  const { t } = useTranslation(); // Using the translation hook

  const statusToTagName = {
    "pending": "blue",
    "confirmed": "green",
    "verse": "silver",
  };

  function formatAmount(amount) {
    const millions = Math.floor(amount / 10000);
    const thousands = amount % 10000;
  
    let result = '';
    if (millions > 0) {
      result += `${millions} M `;
    }
    if (thousands > 0) {
      result += `${thousands.toLocaleString()} DZ`;
    }
    return result.trim();
  }

  return (
    <Table.Row >
      <Cabin>{id}</Cabin>
      <Stacked>
        <span>{first_name}</span>
        <span>{last_name}</span>
      </Stacked>
      <Stacked>
        <span>
          {isToday(startDate)
            ? t("Today")
            : formatDistanceFromNow(startDate)}{" "}
          &rarr; {subtractDates(startDate,endDate)} {t("days left")}
        </span>
        <span>
          {format(startDate, "MMM dd yyyy")} &mdash;{" "}
          {format(endDate, "MMM dd yyyy")}
        </span>
      </Stacked>
      <Tag type={statusToTagName[status]}>{t(status.replace("-", " "))}</Tag>
      <Amount>{formatAmount(total_Amount)}</Amount>
      <Menus.Menu>
        <Menus.Toggle id={id}/>
          <Menus.List id={id}>
            <Menus.Button icon={<HiEye/>} onClick={()=>navigate(`/orders/${id}`)}>
                {t("see details")}
            </Menus.Button>
            {status !== 'confirmed' && <Menus.Button icon={<HiArrowDownOnSquare/>} onClick={()=>navigate(`/checkin/${id}`)}>
                {t("check in")}
            </Menus.Button>}
            <Menus.Button icon={<HiPencil/>} onClick={()=>navigate(`/Edit/${id}`)}>
                {t("Edit")}
            </Menus.Button>
          </Menus.List>
      </Menus.Menu>
    </Table.Row>
  );
}

export default BookingRow;

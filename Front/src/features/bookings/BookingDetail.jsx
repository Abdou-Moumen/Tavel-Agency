// import styled from "styled-components";

// import BookingDataBox from "./BookingDataBox";
// import Row from "../../ui/Row";
// import Heading from "../../ui/Heading";
// import Tag from "../../ui/Tag";
// import ButtonGroup from "../../ui/ButtonGroup";
// import Button from "../../ui/Button";
// import ButtonText from "../../ui/ButtonText";

// import { useMoveBack } from "../../hooks/useMoveBack";
// import { useNavigate } from "react-router-dom";
//  import { useGetOrder } from "./useGetOrder";
//  import Spinner from "../../ui/Spinner";

// const HeadingGroup = styled.div`
//   display: flex;
//   gap: 2.4rem;
//   align-items: center;
// `;
// //TODO remove dummy data and uncommit the useGetOrder hook
// function BookingDetail() {
  
  

//   const moveBack = useMoveBack();

//   const navigate = useNavigate();

//   // const dummyOrder = {
//   //   id: 1,
//   //   created_at: "2023-04-21T10:00:00Z",
//   //   startDate: "2023-05-01T12:00:00Z",
//   //   expirationDate: "2023-05-05T10:00:00Z",
//   //   total_Amount: 500.0,
//   //   first_name: "hichem",
//   //   last_name: "merabet",
//   //   email: "hichem.doe@example.com",
//   //   phone_1: "06 73 57 11 82",
//   //   phone_2: "06 73 57 11 82",
    
//   //   birthDate: "1990-01-01T00:00:00Z",
//   //   client_id: 1234,
//   //   status: "confirmed",
//   // };

//  // const {id , status } = dummyOrder

//   const {isLoading, isError, order, error} = useGetOrder();

//   let orderItem
//   if (isLoading) {
//     return <Spinner/>;
//   }else if (isError){
//     return <p>{error.message}</p>

//   }else{
//     orderItem = order
//   }

//   const {order_id , status } = orderItem

//   const printReceipt = () => {
//     const content = `
//       Payment Amount: ${order.paymentAmount}
//       Remaining Amount: ${order.remainingAmount}
//       Created At: ${order.created_at}
//       Total Percentage: ${order.totalPercentage}
//       First Name: ${order.first_name}
//       Status: ${order.status}
//       Total Amount: ${order.total_Amount}
//       Last Name: ${order.last_name}
//     `;
//     window.print(content);
//   };

  
//   const HeadingGroup = styled.div`
//   display: flex;
//   gap: 2.4rem;
//   align-items: center;
// `;

//   const statusToTagName = {
//     "unpaid": "blue",
//     "confirmed": "green",
//     "verse": "silver",
//   };



//   return (
//     <>
//       <Row type="horizontal">
//         <HeadingGroup>
//           <Heading as="h1">Order {order_id}</Heading>
//           <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
//         </HeadingGroup>
//         <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
//       </Row>

//       <BookingDataBox order={orderItem} />

//       {/* <BookingDataBox order={order} /> */}

//       <ButtonGroup>
//       <Button variation="secondary" onClick={printReceipt}>
//           Print
//         </Button>
//       <Button variation="primary" onClick={()=>navigate(`/checkin/${order_id}`)}>
//           Pay it
//         </Button>
//         <Button variation="secondary" onClick={moveBack}>
//           Back
//         </Button>
//       </ButtonGroup>
//     </>
//   );
// }

// export default BookingDetail;


import { useState } from "react";
import styled from "styled-components";

import BookingDataBox from "./BookingDataBox";
import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useNavigate } from "react-router-dom";
import { useGetOrder } from "./useGetOrder";
import Spinner from "../../ui/Spinner";
import { CarouselDemo } from "@/components/Demo/CarouselDemo";
import { useTranslation } from "react-i18next";



const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

const Section = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh; // Set the minimum height to 80% of the viewport height
`;



const PopupContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  width: 40%;
  height: 70%;
  transform: translate(-50%, -50%);
  background-color: #1f2937;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9998;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 5%;
  right: 5%;
  background-color: transparent;
  border: none;
  cursor: pointer;
`;

const ReceiptContent = styled.div`
  font-family: Arial, sans-serif;
  color: #fff;
  text-align: center;
  margin-top: 20px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  background-color: #374151;
  color: #fff;
  padding: 8px;
`;

const TableCell = styled.td`
  padding: 8px;
  border: 1px solid #ccc;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #1f2937;
  }
`;

const PrintButton = styled(Button)`
  background-color: #111827; 
  border: none;
  color: white;
  padding: 10px 20px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin-top: 20px;
  cursor: pointer;
  border-radius: 5px;
`;


function BookingDetail() {
  const moveBack = useMoveBack();
  const navigate = useNavigate();
  const { isLoading, isError, order, error } = useGetOrder();
  const [showPopup, setShowPopup] = useState(false);
  const { t } = useTranslation();




  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const printReceipt = () => {
    const content = `
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              color: #fff;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }
            th, td {
              padding: 8px;
              border: 1px solid #ccc;
              background-color: #1f2937;
            }
            th {
              background-color: #374151;
            }
            tr:nth-child(even) td {
              background-color: #1f2937;
            }
          </style>
        </head>
        <body>
          <h2>Receipt Details</h2>
          <table>
            <tbody>
              <tr>
                <th>Payment Amount</th>
                <td>${order.paymentAmount}</td>
              </tr>
              <tr>
                <th>Remaining Amount</th>
                <td>${order.remainingAmount}</td>
              </tr>
              <tr>
                <th>Created At</th>
                <td>${order.created_at}</td>
              </tr>
              <tr>
                <th>Total Percentage</th>
                <td>${order.totalPercentage}</td>
              </tr>
              <tr>
                <th>First Name</th>
                <td>${order.first_name}</td>
              </tr>
              <tr>
                <th>Status</th>
                <td>${order.status}</td>
              </tr>
              <tr>
                <th>Total Amount</th>
                <td>${order.total_Amount}</td>
              </tr>
              <tr>
                <th>Last Name</th>
                <td>${order.last_name}</td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.open();
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
  };
  

  let orderItem;
  if (isLoading) {
    return <Spinner />;
  } else if (isError) {
    return <p>{error.message}</p>;
  } else {
    orderItem = order;
  }

  const { order_id, status } = orderItem;



  const statusToTagName = {
    unpaid: "blue",
    confirmed: "green",
    verse: "silver",
  };

  return (
    <>
      {showPopup && (
        <>
          <Overlay onClick={togglePopup} />
          <PopupContainer>
            <CloseButton onClick={togglePopup}>Close</CloseButton>
            <ReceiptContent>
              <Table>
                <tbody>
                  <TableRow>
                    <TableHeader>Payment Amount</TableHeader>
                    <TableCell>{order.paymentAmount}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Remaining Amount</TableHeader>
                    <TableCell>{order.remainingAmount}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Created At</TableHeader>
                    <TableCell>{order.created_at}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Total Percentage</TableHeader>
                    <TableCell>{order.totalPercentage}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>First Name</TableHeader>
                    <TableCell>{order.first_name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Status</TableHeader>
                    <TableCell>{order.status}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Total Amount</TableHeader>
                    <TableCell>{order.total_Amount}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeader>Last Name</TableHeader>
                    <TableCell>{order.last_name}</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            </ReceiptContent>
            <PrintButton onClick={printReceipt}>Print Receipt</PrintButton>
          </PopupContainer>
        </>
      )}
      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="h1">{t('Order')} {order_id}</Heading>
          <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
        </HeadingGroup>
        <ButtonText onClick={moveBack}>&larr; {t('Back')}</ButtonText>
      </Row>
      <BookingDataBox order={orderItem} />
      <ButtonGroup>
        <Button variation="secondary" onClick={togglePopup}>
          {t('View Receipt')}
        </Button>
        {status!='confirmed' && <Button variation="primary" onClick={() => navigate(`/checkin/${order_id}`)}>
          {t('Pay it')}
        </Button>}
        <Button variation="secondary" onClick={moveBack}>
          {t('Back')}
        </Button>
      </ButtonGroup>
      <Section>
        
          <CarouselDemo orderId={order_id} />
       
      </Section>
    </>
  );
}

export default BookingDetail;

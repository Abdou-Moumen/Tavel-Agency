import Spinner from "@/ui/Spinner";
import useGetConformedOrders from "./useGetConformedOrders";
import Empty from "@/ui/Empty";
import Menus from "@/ui/Menus";
import Table from "@/ui/Table";
import BookingRow from "../bookings/BookingRow";
import Pagination from "@/ui/Pagination";
import { useTranslation } from "react-i18next";



const ArchiveTable = () => {
    const { Orders, isLoading, isError, error } = useGetConformedOrders();

    const { t } = useTranslation(); // Using the translation hook

    let OrdersList;
    if (isLoading) {
        return <Spinner/>;
    } else if (isError) {
        return <p>{error.message}</p>;
    } else {
        OrdersList = Orders;
    }

    if (!OrdersList.length) return <Empty resource='Archive' />;

    return (
        <Menus>
            <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr  1fr">
                <Table.Header>
                <div>Id</div>
                    <div>{t('Client')}</div> {/* Using translation for column header */}
                    <div>{t('Dates')}</div> {/* Using translation for column header */}
                    <div>{t('Status')}</div> {/* Using translation for column header */}
                    <div>{t('Amount')}</div> {/* Using translation for column header */}
                    
                    <div></div>
                </Table.Header>

                <Table.Body
                    data={OrdersList}
                    render={(order) => (
                        <BookingRow key={order.id} order={order} />
                    )}
                />
                <Table.Footer>
                    <Pagination Count={OrdersList.length} />
                </Table.Footer>
            </Table>
        </Menus>
    );
}

export default ArchiveTable

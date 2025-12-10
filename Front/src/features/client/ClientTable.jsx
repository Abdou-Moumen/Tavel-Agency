import useGetAllClients from "./useGetAllClients";
import Empty from "../../ui/Empty";
import Menus from "../../ui/Menus";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import ClientRow from "./ClientRow";
import Pagination from "../../ui/Pagination";
import { useTranslation } from 'react-i18next';

const ClientTable = ({ searchQuery }) => {
    const { t } = useTranslation();
    const { Clients, isLoading, isError, error } = useGetAllClients(searchQuery);

    let ClientsList;
    if (isLoading) {
        return <Spinner />;
    } else if (isError) {
        return <p>{error.message}</p>;
    } else {
        ClientsList = Clients;
    }

    if (!ClientsList.length) return <Empty resource={t('Clients')} />;

    return (
        <Menus>
            <Table columns="2fr 3fr 2fr 1.6fr 2fr 3.2rem">
                <Table.Header>
                    <div>{t('Full Name')}</div>
                    <div>{t('Email')}</div>
                    <div>{t('Birthday')}</div>
                    <div>{t('Gender')}</div>
                    <div>{t('Phone')}</div>
                    <div></div>
                </Table.Header>

                <Table.Body
                    data={ClientsList}
                    render={(client) => (
                        <ClientRow key={client.first_name} client={client} />
                    )}
                />
                <Table.Footer>
                    <Pagination Count={ClientsList.length} />
                </Table.Footer>
            </Table>
        </Menus>
    );
};

export default ClientTable;

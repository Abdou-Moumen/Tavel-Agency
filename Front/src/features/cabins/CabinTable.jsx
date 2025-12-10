import Spinner from "../../ui/Spinner";
import Empty from "../../ui/Empty";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import CabinRow from "./CabinRow";
import Pagination from "../../ui/Pagination";
import useGetAllUsers from "./useGetAllUsers";
import { useTranslation } from 'react-i18next';

const CabinTable = () => {
  const { Users, isLoading, isError, error } = useGetAllUsers();
  const { t } = useTranslation();

  let UsersList;
  if (isLoading) {
    return <Spinner />;
  } else if (isError) {
    return <p>{error.message}</p>;
  } else {
    UsersList = Users;
  }

  if (!UsersList.length) return <Empty resource={t('resource')} />;

  return (
    <Menus>
      <Table columns="0.6fr 1.2fr 1.2fr 1.2fr 1fr 1fr 1.4fr">
        <Table.Header>
          <div>{t('ID')}</div>
          <div>{t('First Name')}</div>
          <div>{t('Last Name')}</div>
          <div>{t('Role')}</div>
          <div>{t('Email')}</div>
          <div>{t('Contact')}</div>
        </Table.Header>
        <Table.Body
          data={UsersList}
          render={(user) => <CabinRow user={user} key={user.id} />}
        />

        <Table.Footer>
          <Pagination Count={UsersList.length} />
        </Table.Footer>
      </Table>
    </Menus>
  );
};

export default CabinTable;

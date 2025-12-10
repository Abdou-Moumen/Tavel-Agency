import { useTranslation } from 'react-i18next';
import useGetAllEmails from "./useGetAllEmails";
import Spinner from "../../ui/Spinner.jsx";
import Empty from "../../ui/Empty.jsx";
import Table from "../../ui/Table.jsx";
import Menus from "../../ui/Menus.jsx";
import EmailRow from "./EmailRow.jsx";

const EmailTable = () => {
    const { t } = useTranslation();
    const { Emails, isLoading, isError, error } = useGetAllEmails();

    if (isLoading) {
        return <Spinner/>;
    } else if (isError) {
        return <p>{error.message}</p>;
    } else {
        console.log('the Emails are  ', Emails);
    }
    
    if (!Emails?.length) return <Empty resource={t('Emails')}/>;

    return (
        <Menus>
            <Table columns="0.6fr 2.4fr 2.4fr 2.4fr 2.4fr 2.4fr 2fr">
                <Table.Header>
                    <div>{t('Id')}</div>
                    <div>{t('Agency')}</div>
                    <div>{t('Email')}</div>
                    <div>{t('Password')}</div>
                    <div>{t('Status')}</div>
                    <div>{t('Payment')}</div>
                </Table.Header>

                <Table.Body
                    data={Emails}
                    render={(email) => (
                        <EmailRow key={email.id} email={email}/>
                    )}
                />
            </Table>
        </Menus>
    );
}

export default EmailTable;

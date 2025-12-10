import { useState } from "react";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import SearchClient from "../features/client/SearchClient";
import ClientTable from "../features/client/ClientTable";
import { useTranslation } from 'react-i18next';

const Client = () => {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">{t("All Client")}</Heading>
                <SearchClient onSearch={handleSearch} />
            </Row>
            <Row>
                <ClientTable searchQuery={searchQuery} />
            </Row>
        </>
    );
};

export default Client;

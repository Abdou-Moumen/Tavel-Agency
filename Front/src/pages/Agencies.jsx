import { useState } from 'react'; // Add this import
import Heading from '../ui/Heading';
import Row from '../ui/Row';
import AgenciesList from '../features/agencies/AgenciesList';
import SearchAgencies from '../features/agencies/SearchAgencies';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const HeadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

function Agency() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <>
      <Row type="horizontal">
        <HeadingContainer>
          <Heading as="h1">{t('All Agencies')}</Heading>
          <SearchAgencies onSearch={handleSearch} />
        </HeadingContainer>
      </Row>

      <Row>
        <AgenciesList searchQuery={searchQuery} />
      </Row>
    </>
  );
}

export default Agency;

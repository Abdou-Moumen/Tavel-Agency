import styled from 'styled-components';
import { useState } from 'react';
import Button from '@/ui/Button';
import { useTranslation } from 'react-i18next'; // Importing useTranslation hook

const SearchBar = styled.div`
  width: 35%;
  display: flex;
`;

const Input = styled.input`
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  padding: 0.8rem 1.2rem;
  box-shadow: var(--shadow-sm);
`;

function SearchOrders({ onSearch }) {
  const { t } = useTranslation(); // Using useTranslation hook to access t function
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = () => {
    onSearch(searchValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <SearchBar>
      <Input
        type="text"
        placeholder={t('Search Orders ...')} // Translating placeholder
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <Button   onClick={handleSearch}>{t('Search')}</Button> {/* Translating button text */}
    </SearchBar>
  );
}

export default SearchOrders;

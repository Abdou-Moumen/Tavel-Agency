import styled from 'styled-components';
import { useState } from 'react';
import Button from '@/ui/Button';
import { useTranslation } from 'react-i18next'; // Importing useTranslation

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

function SearchClient({ onSearch }) {
  const [searchValue, setSearchValue] = useState("");
  const { t } = useTranslation(); // Using the translation hook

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
        placeholder={t("Search Orders ...")} // Using translation for placeholder
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <Button   onClick={handleSearch}>{t("Search")}</Button> 
    </SearchBar>
  );
}

export default SearchClient;

import React, { useState } from "react";

const searchBarStyle = {
  width: "35%",
  display: 'flex' // Corrected the syntax error
};

const ButtonStyle = {
  backgroundColor: '#374151',
  padding: "0.8rem",
  width: "30%",
  border: "1px solid #1f2937 ",
  borderRadius: "5px",
  marginLeft: '5px' // Added margin to separate button from input
};

const inputStyle = {
  width: "70%",
  padding: "0.5rem",
  border: "1px solid #6b7280",
  borderRadius: "5px",
  fontSize: "1.4rem",
  backgroundColor: "#374151",
};


function SearchUsers({ onSearch }) {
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
    <div style={searchBarStyle}>
      <input
        type="text"
        placeholder=" Search Users ..."
        style={inputStyle}
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button style={ButtonStyle} onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchUsers;

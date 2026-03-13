import React from "react";

function SearchBar({ keyword, keywordChange }) {
  return (
    <div className="search-bar input">
      <input 
        type="text" 
        placeholder="cari catatan" 
        value={keyword}
        onChange={(event) => keywordChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar;
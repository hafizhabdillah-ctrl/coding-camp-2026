import React from "react";
import LocaleContext from "../contexts/Locale";


function SearchBar({ keyword, keywordChange }) {
  const { locale } = React.useContext(LocaleContext);
  
  return (
    <div className="search-bar input">
      <input 
        type="text" 
        placeholder={locale === 'id' ? 'Cari berdasarkan nama' : 'Search by name'}
        value={keyword}
        onChange={(event) => keywordChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar;
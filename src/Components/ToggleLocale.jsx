import React from "react";
import { MdGTranslate } from "react-icons/md";
import LocaleContext from "../contexts/Locale";

function ToggleLocale() {
  const { locale, toggleLocale } = React.useContext(LocaleContext);

  return (
    <button onClick={toggleLocale} className="mode-button" title="Ganti Bahasa">
      <MdGTranslate />
    </button>
  );
}

export default ToggleLocale;

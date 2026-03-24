import React from "react";
import LocaleContext from "../contexts/Locale";

function ErrorPage() {
  const { locale } = React.useContext(LocaleContext);

  return (
    <div className="error-page">
      <h1>Error Code: 404</h1>
      <p>{locale === 'id' ? 'Halaman tidak ditemukan...' : 'Page not found...'}</p>
    </div>
  )
}

export default ErrorPage;
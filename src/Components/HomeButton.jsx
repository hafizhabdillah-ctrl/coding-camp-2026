import React from "react";
import { FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function HomeButton() {
  const navigate = useNavigate();
  return (
    <button className="action note-item__home" onClick={() => navigate('/') }>
      <FaHome />
    </button>
  );
}

export default HomeButton;
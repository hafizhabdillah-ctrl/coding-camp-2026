import React from "react";
import LoginInput from "../Components/Login";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../utils/network-data";

function LoginPage({ loginSuccess }) {
  const navigate = useNavigate();

  async function onLogin({ email, password }) {
    const { error, data } = await login({ email, password });

    if (!error) {
      console.log("Anjay jadi login");
      loginSuccess({ accessToken: data.accessToken });
      navigate('/');
    }
  }
  
  return (
    <section className="login-page ">
      <LoginInput login={onLogin} />
      <p className="login-alt">Don't have an account? <Link to="/register">Register here</Link></p>
    </section>
  );
}

export default LoginPage;
import React from "react";
import RegisterInput from "../Components/Register";
import { Link, useNavigate } from "react-router-dom"
import  { register, login } from "../utils/network-data"

function RegisterPage({ loginSuccess }) {
  const navigate = useNavigate();

  async function onRegisterHandler(user) {
    const { error } = await register(user);
    
    if(!error) {
      console.log("Anjay jadi register")

      const { error: loginError, data } = await login({
        email: user.email,
        password: user.password
      });

      if (!loginError) {
        loginSuccess({ accessToken: data.accessToken });
        navigate('/');
      }
    }
  }

  return (
    <div className="register-page">
      <RegisterInput onSubmit={onRegisterHandler} />
      <p className="register-alt">Already have account? 
        <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default RegisterPage;
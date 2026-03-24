import React from "react";

class RegisterInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: "",
    }

    this.onNameChange = this.onNameChange.bind(this);
    this.onEmailChange = this.onEmailChange.bind(this);
    this.onPasswordChange = this.onPasswordChange.bind(this);
    this.onSubmitHandler = this.onSubmitHandler.bind(this);
  }

  onNameChange(event) {
    this.setState(() => {
      return {
        name: event.target.value,
      }
    })
  }

  onEmailChange(event) {
    this.setState(() => {
      return {
        email: event.target.value,
      }
    })
  }

  onPasswordChange(event) {
    this.setState(() => {
      return {
        password: event.target.value,
      }
    })
  }

  onSubmitHandler(event) {
    event.preventDefault();
    
    this.props.onSubmit({
      name: this.state.name,
      email: this.state.email,
      password: this.state.password,
    });
  }

  render() {
    return (
      <form className="register-input" onSubmit={this.onSubmitHandler}>
        <input 
          type="text" 
          placeholder="Name" 
          value={this.state.name}
          onChange={this.onNameChange}
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={this.state.email}
          onChange={this.onEmailChange}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={this.state.password}
          onChange={this.onPasswordChange}
        />
        <button type="submit" className="register-input-button">Register</button>
      </form>
    )
  }
}

export default RegisterInput;
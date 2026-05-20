import React from "react";
import "./LoginPage.css";

export default function LoginPage() {
  const [state, setState] = React.useState({
    email: "",
    password: "",
    emailValid: false,
    passwordValid: false
  });

  function validateEmail(email) {
    return email.length > 5 && email.includes("@");
  }

  function validatePassword(password) {
    return password.length >= 6;
  }

  function onEmailChange(e) {
    let val = e.target.value;
    let valid = validateEmail(val);

    setState({ ...state, email: val, emailValid: valid });
  }

  function onPasswordChange(e) {
    let val = e.target.value;
    let valid = validatePassword(val);

    setState({ ...state, password: val, passwordValid: valid });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (state.emailValid === true && state.passwordValid === true) {
      alert(`Email: ${state.email} Password: ${state.password}`);
    } else {
      alert("Заповніть форму правильно");
    }
  }

  return (
    <div className="page">
      <div className="login-wrapper">
        <div className="left-side">
          <button className="back-btn">‹</button>

          <h1>
            ЗАПОВНІТЬ ВХІД ДО <br />
            ОБЛІКОВОГО ЗАПИСУ
          </h1>
        </div>

        <div className="right-side">
          <form className="login-form" onSubmit={handleSubmit}>
            <label>Електронна пошта або мобільний номер</label>
            <input
              type="text"
              value={state.email}
              onChange={onEmailChange}
            />

            {!state.emailValid && state.email.length > 0 && (
              <p className="error">Введіть правильну пошту</p>
            )}

            <p className="info-text">
              By entering your mobile number and one-time code sign-in option,
              you agree to receive a one-time verification code via SMS from IKEA.
            </p>

            <a href="#" className="link">More info about Privacy Policy</a>

            <label className="password-label">Пароль</label>
            <input
              type="password"
              value={state.password}
              onChange={onPasswordChange}
            />

            {!state.passwordValid && state.password.length > 0 && (
              <p className="error">Пароль має бути мінімум 6 символів</p>
            )}

            <a href="#" className="forgot">Забули свій пароль?</a>

            <div className="remember-row">
              <input type="checkbox" />
              <span>Зберегти інформацію</span>
              <b>i</b>
            </div>

            <button type="submit" className="main-btn">
              ПРОДОВЖИТИ
            </button>

            <p className="create-text">
              У вас ще немає облікового запису? Створіть його:
            </p>

            <button type="button" className="second-btn">
              СТВОРИТИ АКАУНТ
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
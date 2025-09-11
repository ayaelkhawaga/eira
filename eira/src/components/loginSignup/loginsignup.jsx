import React from "react";
import "./loginsignup.css";

import user_icon from "../../assets/person.png";
import email_icon from "../../assets/email.png";
import password_icon from "../../assets/password.png";

const Loginsignup = () => {
  return (
    <div className="container">
      <div className="header">
        <div className="test">Sign up</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        <div className="input">
          <img src={user_icon} alt="user" />
          <input type="text" />
        </div>

        <div className="input">
          <img src={email_icon} alt="email" />
          <input type="email" />
        </div>

        <div className="input">
          <img src={password_icon} alt="password" />
          <input type="password" />
        </div>
      </div>
    </div>
  );
};

export default Loginsignup;

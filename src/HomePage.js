import React from "react";
import './Style.css'
import { Navigate, useNavigate } from "react-router-dom";
import LoginEx1 from "./LoginEx1";

function HomePage() {


 
return(
  <div className="text">
  <h1>Login Susccessfully..!</h1>
  <h1>Welcome to Home Page</h1>
  <button type="submit"
  onClick={LoginEx1}>Login Page</button>
  </div>
)
};

export default HomePage;

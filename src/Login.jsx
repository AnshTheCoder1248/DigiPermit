import React from "react";
import { SignIn } from "@clerk/clerk-react";
function Login() {
  return (
    <>
      <div className="Login">
        <SignIn />
      </div>
    </>
  );
}

export default Login;

import React from "react";
import { SignUp } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <>
      <div className="Signup">
        <SignUp />
      </div>
    </>
  );
}
export default Signup;

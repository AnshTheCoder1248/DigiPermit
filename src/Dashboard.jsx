import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/joy";
import { styled } from "@mui/joy";
import { useState } from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

import AIOCR from "./AIOCR";
function Dashboard() {
  const [imageSrc, setImageSrc] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [showOCR, setShowOCR] = useState(false);
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImageSrc(imageUrl);
    }
  };
  return (
    <>
      <header className="App-header">
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>

      {imageSrc && (
        <div style={{ marginTop: "1rem" }}>
          <img
            src={imageSrc}
            alt="Uploaded"
            style={{
              maxWidth: "100%",
              maxHeight: "400px",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      <AIOCR />
    </>
  );
}
export default Dashboard;

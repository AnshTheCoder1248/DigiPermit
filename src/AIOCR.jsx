import React, { useState, useRef } from "react";
import { Button } from "@mui/joy";
import { styled } from "@mui/joy";
const VisuallyHiddenInput = styled("input")`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  bottom: 0;
  left: 0;
  white-space: nowrap;
  width: 1px;
`;
const OCRComponent = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        setError("Please select a valid image file (JPEG, PNG, GIF, or WebP)");
        return;
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        setError("File size must be less than 10MB");
        return;
      }

      setSelectedFile(file);
      setError("");
      setExtractedText("");

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleOCR = async () => {
    if (!selectedFile) {
      setError("Please select an image file first");
      return;
    }

    setLoading(true);
    setError("");
    setExtractedText("");

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await fetch("http://localhost:3001/api/ocr", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setExtractedText(data.text);
      } else {
        setError(data.error || "An error occurred during OCR processing");
      }
    } catch (err) {
      console.error("OCR Error:", err);
      setError(
        "Failed to connect to the backend server. Make sure it's running on port 3001."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setSelectedFile(null);
    setExtractedText("");
    setError("");
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      {/* File Upload Section */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <Button
            component="label"
            role={undefined}
            tabIndex={-1}
            variant="outlined"
            color="neutral"
          >
            Upload Image
            <VisuallyHiddenInput
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
            />
          </Button>
          {selectedFile && (
            <Button
              variant="outlined"
              color="neutral"
              onClick={clearAll}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm transition-colors"
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Image Preview */}
      {previewUrl && (
        <div className="mb-6">
          <div className="border rounded-lg p-4 bg-gray-50">
            <img src={previewUrl} alt="Preview" className="image-preview" />
          </div>
        </div>
      )}

      {/* OCR Button */}
      <div className="mb-6">
        <Button
          variant="outlined"
          color="neutral"
          onClick={handleOCR}
          disabled={!selectedFile || loading}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Processing...
            </div>
          ) : (
            "Extract Text from Image"
          )}
        </Button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="font-medium">Error:</span>
          </div>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {/* Results Section */}
      {extractedText && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3"></div>
          <div className="p-4 bg-gray-50 border rounded-lg">
            <div>
              <pre>{extractedText}</pre>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-500">
            Characters: {extractedText.length} | Words:{" "}
            {extractedText.trim().split(/\s+/).length}
          </div>
        </div>
      )}

      {/* Backend Status */}
      <div className="mt-8 p-3 bg-gray-100 rounded-lg text-center">
        <p className="text-sm text-gray-600">
          Backend Status:{" "}
          <span className="font-medium">Connected to localhost:3001</span>
        </p>
      </div>
    </div>
  );
};

export default OCRComponent;

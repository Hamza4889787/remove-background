"use client";

import React from "react";
import { Button, CircularProgress } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

interface UploadButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
}

const UploadButton: React.FC<UploadButtonProps> = ({
  onClick,
  disabled = false,
  loading = false,
}) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      size="large"
      startIcon={
        loading ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          <CloudUploadIcon />
        )
      }
      sx={{
        px: 5,
        py: 1.5,
        borderRadius: 999,
        textTransform: "none",
        fontSize: "1rem",
        fontWeight: 600,
        background: "linear-gradient(90deg, #4facfe, #00f2fe)",
        color: "#fff",
        boxShadow: "0 8px 20px rgba(79,172,254,0.35)",
        "&:hover": {
          background: "linear-gradient(90deg, #43a3f3, #00d9e8)",
        },
        "&:disabled": {
          background: "#cfd8dc",
          color: "#78909c",
          boxShadow: "none",
        },
      }}
    >
      {loading ? "Processing..." : "Remove Background"}
    </Button>
  );
};

export default UploadButton;

"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Paper,
  CircularProgress,
  Button,
} from "@mui/material";
import FileInput from "../components/FileInput";
import UploadButton from "../components/UploadButton";
import ImagePreview from "./ImagePreview";
import ImageIcon from "@mui/icons-material/Image";
import SdStorageIcon from "@mui/icons-material/SdStorage";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";

const ImageUploader: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [lowImageUrl, setLowImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

  const handleFileChange = (file: File) => {
    const preview = URL.createObjectURL(file);
    setOriginalImageUrl(preview);

    setSelectedFile(file);
    setImageUrl(null);
    setError(null);

    const img = new Image();
    img.src = preview;
    img.onload = () => setDimensions({ width: img.width, height: img.height });
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const res = await fetch("http://localhost:5000/api/bg/remove", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();

        // 🔥 USE LOW FOR PREVIEW
    setImageUrl(data.hd);
    setLowImageUrl(data.low)
    //  // 🔥 STORE HD FOR DOWNLOAD
    // sessionStorage.setItem("hdImage", data.hd);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" mt={6} gap={5}>
      {/* Header */}
      <Box textAlign="center" maxWidth={700}>
        <Typography variant="h3" fontWeight={700}>
          Background Remover
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" mt={1}>
          Upload an image and instantly remove its background in high quality.
        </Typography>
      </Box>

      {/* Upload Card */}
      <Card sx={{ width: "100%", maxWidth: 900, p: 4, boxShadow: 8, borderRadius: 5 }}>
        <CardContent>
          <Stack spacing={3} alignItems="center">
            {/* Upload Area */}
            <Paper
              variant="outlined"
              sx={{
                width: "100%",
                p: 6,
                textAlign: "center",
                borderStyle: "dashed",
                borderColor: "#bbb",
                borderRadius: 5,
                cursor: "pointer",
                transition: "all 0.3s",
                background: "linear-gradient(135deg, #f7f8fc, #e9efff)",
                "&:hover": {
                  borderColor: "#1976d2",
                  background: "linear-gradient(135deg, #e9f0ff, #d0e2ff)",
                },
              }}
            >
              <FileInput onFileChange={handleFileChange} />
              <Typography variant="body1" color="text.secondary" mt={1}>
                Click to select or drag & drop your image
              </Typography>
            </Paper>

            {/* File Info */}
            {selectedFile && dimensions && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                alignItems="center"
                justifyContent="center"
                width="100%"
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "#f5f6fa",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <ImageIcon color="primary" />
                  <Typography variant="body2" color="text.secondary">
                    {selectedFile.name}
                  </Typography>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "#f5f6fa",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <SdStorageIcon color="primary" />
                  <Typography variant="body2" color="text.secondary">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </Typography>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "#f5f6fa",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <AspectRatioIcon color="primary" />
                  <Typography variant="body2" color="text.secondary">
                    {dimensions.width} x {dimensions.height}px
                  </Typography>
                </Paper>
              </Stack>
            )}

            {/* Upload Button */}
            <UploadButton onClick={handleUpload} disabled={!selectedFile} loading={loading} />

            {/* Error */}
            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
          </Stack>
        </CardContent>
      </Card>

      {/* Loading Overlay */}
      {loading && (
        <Box
          position="fixed"
          top={0}
          left={0}
          width="100vw"
          height="100vh"
          display="flex"
          justifyContent="center"
          alignItems="center"
          bgcolor="rgba(0,0,0,0.3)"
          zIndex={999}
        >
          <CircularProgress size={80} color="inherit" />
        </Box>
      )}

      {/* Image Preview */}
      {imageUrl && originalImageUrl && (
        <Box textAlign="center">
          <Typography variant="body2" mb={1}>
            Processed
          </Typography>

          {/* Checkerboard ONLY behind processed image */}
          <Box
            sx={{
              display: "inline-block",
              borderRadius: 10,
              overflow: "hidden",
              padding: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
                backgroundImage: `
                  linear-gradient(45deg, #ccc 25%, transparent 25%),
                  linear-gradient(-45deg, #ccc 25%, transparent 25%),
                  linear-gradient(45deg, transparent 75%, #ccc 75%),
                  linear-gradient(-45deg, transparent 75%, #ccc 75%)`,
                backgroundSize: "20px 20px",
                backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
                padding: 1,
              }}
            >
              <ImagePreview originalImageUrl={originalImageUrl} processedImageUrl={imageUrl} processedLowImageUrl={lowImageUrl} />
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ImageUploader;

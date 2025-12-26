"use client";

import { Box, Button, Stack, Typography } from "@mui/material";

interface DownloadOptionsProps {
  lowImageUrl: string | null;
  imageUrl: string;
}

export default function DownloadOptions({
  imageUrl,
  lowImageUrl,
}: DownloadOptionsProps) {
  const download = (url: string | null, name: string) => {
    if (!url) return; // prevent errors
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  const handleLowQuality = () => {
    download(lowImageUrl, "bg-removed-low.png");
  };

  const handleHighQuality = () => {
    // Stripe payment flow can go here later
    download(imageUrl, "bg-removed-hd.png");
  };

  return (
    <Box mt={4}>
      <Typography variant="h6" mb={2}>
        Choose Download Quality
      </Typography>

      {/* SECOND PREVIEW: SHOW LOW QUALITY IMAGE */}
      <Box mb={3}>
        <img
          src={lowImageUrl || imageUrl} // Show low image first, fallback to HD if missing
          alt="Download Preview"
          style={{ maxWidth: "100%", borderRadius: 8 }}
        />
      </Box>

      {/* BUTTONS */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
        <Button
          variant="outlined"
          onClick={handleLowQuality}
          disabled={!lowImageUrl}
        >
          Download Low Quality (Free)
        </Button>

        <Button variant="contained" color="secondary" onClick={handleHighQuality}>
          Download High Quality – $0.19
        </Button>
      </Stack>
    </Box>
  );
}

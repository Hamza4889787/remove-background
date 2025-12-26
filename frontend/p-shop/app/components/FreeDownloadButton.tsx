"use client";

import { Button } from "@mui/material";

interface FreeDownloadButtonProps {
  lowImageUrl:String;
  fileName?: string;
}

export default function FreeDownloadButton({
 lowImageUrl,
  fileName = "bg-removed-low.png",
}: FreeDownloadButtonProps) {
  const handleDownload = () => {
    if (!lowImageUrl) return;

    const a = document.createElement("a");
    a.href = lowImageUrl;
    a.download = fileName;
    a.click();
  };

  return (
    <Button
      variant="outlined"
      color="primary"
      onClick={handleDownload}
      disabled={!lowImageUrl}
    >
      Download Low Quality (Free)
    </Button>
  );
}

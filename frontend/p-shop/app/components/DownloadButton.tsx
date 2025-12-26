"use client";

import { Button } from "@mui/material";
import { useSession, signIn } from "next-auth/react";

interface DownloadButtonProps {
  hdImageUrl: string | null;
  fileName?: string;
  price?: number;
}

export default function DownloadButton({
  hdImageUrl,
  fileName = "bg-removed-hd.png",
  price = 0.19,
}: DownloadButtonProps) {
  const { data: session } = useSession();

  const handlePaidDownload = async () => {
    // 🔐 If not logged in → Google login
    if (!session) {
      signIn("google");
      return;
    }

    // 💳 Stripe logic will go here later

    if (!hdImageUrl) return;

    const a = document.createElement("a");
    a.href = hdImageUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <Button
      variant="contained"
      color="secondary"
      onClick={handlePaidDownload}
      disabled={!hdImageUrl}
    >
      Download HD – ${price}
    </Button>
  );
}

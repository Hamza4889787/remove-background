"use client";

import { useEffect } from "react";
import { signIn } from "next-auth/react";

declare global {
  interface Window {
    google: any;
  }
}

export default function GoogleOneTap({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  useEffect(() => {
    // Check if script already exists to prevent duplication
    if (document.getElementById("google-gis")) {
      window.google?.accounts.id.prompt();
      return;
    }

    const script = document.createElement("script");
    script.id = "google-gis";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;

    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
        use_fedcm_for_prompt: true,
        itp_support: true,
        callback: async (response: any) => {
          // 1. Log in to your custom DB/Backend (Optional)
          await fetch("/api/auth/google-onetap/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: response.credential }),
          });

          /**
           * 2. SECURE BACKGROUND LOGIN
           * We use 'google-onetap' (the Credentials provider) instead of 'google'.
           * This performs a background fetch to verify the token.
           * redirect: false ensures you stay on the same localhost:3000/ page.
           */
          const result = await signIn("google-onetap", {
            credential: response.credential, // Pass the token here
            redirect: false,                 // NO REDIRECTS
          });

          if (result?.ok) {
            onSuccess();
          }
        },
      });
      window.google.accounts.id.prompt();
    };

    document.body.appendChild(script);
  }, [onSuccess]);

  return null;
}
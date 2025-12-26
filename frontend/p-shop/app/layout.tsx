import type { Metadata } from "next";
import Providers from "./Provider"; // Import the wrapper you just created

export const metadata: Metadata = {
  title: "P-Shop",
  referrer: 'strict-origin-when-cross-origin', // This fixes the Google 403 error
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Wrap children in the CLIENT provider component */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
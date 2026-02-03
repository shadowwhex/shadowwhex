import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShadowwHex",
  description: "ShadowwHex - Roblox Builder & Python Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, background: '#010205' }}>
        {children}
      </body>
    </html>
  );
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <title>ShadowwHex | Terminal</title>
      </head>
      <body style={{ margin: 0, background: '#000' }}>
        {children}
      </body>
    </html>
  );
}
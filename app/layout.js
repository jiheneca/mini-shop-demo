// app/layout.js
export const metadata = {
  title: 'Mini Shop - Démo Séance 5',
  description: 'Serverless + CI/CD + Production',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0, background: '#f9fafb', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  );
}

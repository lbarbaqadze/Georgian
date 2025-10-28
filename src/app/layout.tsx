import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import ClientBootstrap from '../../clientBootstrap';

export const metadata = {
  title: "Georgian",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientBootstrap />
        {children}        
        </body>
    </html>
  );
}

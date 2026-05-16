import './globals.css';
import './styles.scss';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

export const metadata = {
  title: 'Veltrixair Group',
  description: 'Veltrixair Group',
  verification: {
    google: 'SrO3cqIppCUha_xo8UmvkI8Tn6ihRVKXzDKNRpxIpfY',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import './globals.css';

export const metadata = {
  title: 'Jewellery Care & Purity Guide | Rinky Jewellers',
  description: 'Explore gold purity, estimate fine gold weight and learn how to care for your jewellery.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body className="rj-guide">{children}</body></html>;
}

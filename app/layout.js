import "./globals.css";

export const metadata = {
  title: "Dinkar General Store",
  description: "Everyday essentials, all in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

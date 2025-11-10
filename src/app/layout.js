import "./globals.scss";

export const metadata = {
  title: "Media Company",
  description:
    "The First Media Company crafted for the Digital First generation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

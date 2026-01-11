import "./globals.css";

export const metadata = {
  title: "SmartAtom",
  description: "Control your home energy, instantly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}

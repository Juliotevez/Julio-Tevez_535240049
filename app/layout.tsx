import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Frontend Praktikum 15",
  description: "Dark mode tanpa Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

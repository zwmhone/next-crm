import "./globals.css";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "Sales CRM",
  description: "CRM Frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

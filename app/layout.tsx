import type { Metadata } from "next";
import "./globals.css";
import { AuthSessionProvider } from "@/providers/auth-session-provider";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Stacks Account History",
  description: "View your Stacks account history and transactions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <div className="flex min-h-screen flex-col gap-8 w-full">
            <Navbar />
            {children}
          </div>
        </AuthSessionProvider>
      </body>
    </html>
  );
}

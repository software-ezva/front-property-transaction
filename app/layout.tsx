import type React from "react";
import type { Metadata, Viewport } from "next";
import "../styles/globals.css";
import AuthRedirect from "./_auth-redirect";
import { ErrorNotificationProvider } from "@/hooks/use-error-notification";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Home Connect - Smart Real Estate Transaction Coordination",
  description:
    "The ultimate transaction coordinator for real estate professionals. Streamline your property transactions with guided workflows, customizable checklists, and document management.",
  keywords: [
    "real estate",
    "transaction coordinator",
    "property management",
    "workflow automation",
    "checklists",
    "document management",
    "agents",
  ],
  authors: [{ name: "Home Connect Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorNotificationProvider>
          {children}
          <Toaster />
        </ErrorNotificationProvider>
      </body>
    </html>
  );
}

"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

// Fontes
import { IBM_Plex_Sans, Chivo } from "next/font/google";

// Estilos
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--ibm-plex-sans",
  subsets: ["latin"],
});

const chivo = Chivo({
  variable: "--chivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient : QueryClient = new QueryClient();

  return (
    <html lang="pt-br">
      <head>
        <title>Gestão de Produtos</title>
        <meta name = "viewport" content = "width=device-width, initial-scale=1.0" />
      </head>
      <body
        className={`${ibmPlexSans.variable} ${chivo.variable} antialiased`}
      >
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
    </html>
  );
}

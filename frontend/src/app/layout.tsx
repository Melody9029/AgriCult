import type { Metadata } from "next";
import "./globals.css";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config } from "@/providers/wagmi";
import { PrivyProviderWrapper } from "@/providers/privy";

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "AgriCult - Dutch Auction Platform",
  description: "A decentralized Dutch auction platform for agricultural products",
};

const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <WagmiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <PrivyProviderWrapper>
              {children}
            </PrivyProviderWrapper>
          </QueryClientProvider>
        </WagmiProvider>
      </body>
    </html>
  );
}

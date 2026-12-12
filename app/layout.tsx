import type { Metadata } from "next";
import "./styles.css";
import { Shell } from "./shell";
import { WalletProvider } from "./wallet";
export const metadata: Metadata = { title: "Primus ProofLab — Explore. Build. Verify.", description: "An independent developer laboratory for exploring Primus zkTLS workflows." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><WalletProvider><Shell>{children}</Shell></WalletProvider></body></html>; }

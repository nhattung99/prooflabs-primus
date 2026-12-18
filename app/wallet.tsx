"use client";
import { createConfig, http } from "wagmi";
import { baseSepolia, sepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors/injected";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { WagmiProvider } from "wagmi";

const config=createConfig({chains:[baseSepolia,sepolia],connectors:[injected({shimDisconnect:true})],transports:{[baseSepolia.id]:http(),[sepolia.id]:http()},ssr:true});
export function WalletProvider({children}:{children:React.ReactNode}){const [client]=useState(()=>new QueryClient());return <WagmiProvider config={config} initialState={config.state}><QueryClientProvider client={client}>{children}</QueryClientProvider></WagmiProvider>}

"use client";
import { useAccount } from "wagmi";
import { useEffect, useState } from "react";

export function LivePanel({ back }: { back: () => void }) {
  const [status,setStatus]=useState("Checking server setup...");
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/api/live",{cache:"no-store",signal:controller.signal})
      .then(r=>r.json()).then(data=>setStatus(data.configured?"":data.issues?.join(" ") || "Live mode is not configured on this server."))
      .catch(()=>{if(!controller.signal.aborted)setStatus("Could not check server setup. Reload to retry.")});
    return ()=>controller.abort();
  },[]);
  const {address} = useAccount();
  const [proof, setProof] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  return <section className="panel" style={{padding:24}}>
    <div className="panel-heading"><h2>Core SDK · Live</h2>
      <button className="button secondary" disabled={busy} onClick={back}>Demo mode</button></div>
    <p>Core SDK · ProxyTLS · BTC/USD. This uses your Primus quota. The SDK checks the signature before an optional read-only testnet call. Results stay in this tab.</p>
    <p style={{overflowWrap:"anywhere"}}>Recipient · {address || "Connect your wallet above to continue"}</p>
    <p>No wallet signature or payment required. The address is shared with Primus.</p>
    <p>Live uses this fixed request independently of the demo draft.</p>
    <pre className="request-preview">GET https://api.coinbase.com/v2/prices/BTC-USD/spot{"\n"}$.data.amount → bitcoin_usd</pre>
    {status && <p role="status">{status}</p>}
    <form noValidate style={{display:"flex",gap:12,flexWrap:"wrap",margin:"20px 0"}} onSubmit={async e => {
      e.preventDefault();
      if (!address || status || busy) return;
      setProof("");
      const form = e.currentTarget;
      const token = String(new FormData(form).get("token")).trim();
      if (!token) {setResult("Enter your operator token to continue.");setProof("");return;}
      form.reset();
      setBusy(true);
      setResult("Requesting attestation…");
      try {
        const response = await fetch("/api/live", {method:"POST", headers:{"X-Proof-Recipient":address,Authorization:"Bearer " + token}});
        const body = await response.json();
        if (response.ok) setProof(JSON.stringify(body.attestation, null, 2));
        setResult(response.ok ? JSON.stringify(body, null, 2) : body.error || "Request failed");
      } catch { setResult("Server unavailable or request timed out."); }
      finally { setBusy(false); }
    }}>
      <input className="text-input" style={{maxWidth:360}} aria-label="Operator token" type="password" name="token" required autoComplete="off" placeholder="PROOFLAB_TOKEN" disabled={busy}/>
      <button className="button primary" disabled={busy || !address || !!status}>{busy ? "Running…" : "Generate & verify"}</button>
    </form>
    <p>Use the private operator token only. Never enter your Primus app secret here.</p>
    {proof && <button type="button" className="button secondary" onClick={()=>{
      const link=document.createElement("a");
      link.href=URL.createObjectURL(new Blob([proof],{type:"application/json"}));
      link.download="coinbase-btc-usd.json";
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    }}>Download signed JSON</button>}
    <pre aria-live="polite" style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{result}</pre>
  </section>;
}

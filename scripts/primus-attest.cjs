const { PrimusCoreTLS } = require("@primuslabs/zktls-core-sdk");

const appId = process.env.PRIMUS_APP_ID?.trim();
const appSecret = process.env.PRIMUS_APP_SECRET?.trim();

if (!appId || !appSecret) {
  console.error("Missing PRIMUS_APP_ID or PRIMUS_APP_SECRET in .env.local.");
  process.exitCode = 1;
} else {
  const client = new PrimusCoreTLS();

  async function main() {
    try {
      // Public Coinbase spot price, denominated in USD.
      const request = {
        url: "https://api.coinbase.com/v2/prices/BTC-USD/spot",
        method: "GET",
        header: { Accept: "application/json" },
        body: "",
      };
      const responseResolves = [
        {
          keyName: "bitcoin_usd",
          parseType: "json",
          parsePath: "$.data.amount",
        },
      ];

      await client.init(appId, appSecret, "wasm");
      const params = client.generateRequestParams(request, responseResolves);
      params.setAttMode({ algorithmType: "proxytls", resultType: "plain" });
      const attestation = await client.startAttestation(params, 120_000);
      const locallyVerified = client.verifyAttestation(attestation);

      console.log(JSON.stringify({
        source: request.url,
        field: "bitcoin_usd",
        locallyVerified,
        attestation,
      }, null, 2));
      if (!locallyVerified) process.exitCode = 2;
    } finally {
      await client.close();
    }
  }

  main().catch((error) => {
    console.error("Primus attestation failed:", error?.message || "Unknown SDK error");
    process.exitCode = 1;
  });
}

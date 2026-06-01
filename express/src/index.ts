import express from "express";
import { withX402 } from "@rail402/x402";

const app = express();
app.use(express.json());

const WALLET = (process.env.PROVIDER_WALLET ?? "0x0000000000000000000000000000000000000000") as `0x${string}`;
const NETWORK = (process.env.X402_NETWORK ?? "base-sepolia") as "base" | "base-sepolia";
const PRICE = process.env.PRICE_USDC ?? "0.01";

/** Free health check — handy for platform probes. */
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "hello-paid-api", network: NETWORK });
});

/**
 * The paid endpoint. Returns a greeting only after a verified USDC payment.
 * Swap the body for your real logic — the payment gate is the only addition.
 */
app.post(
  "/api/hello",
  withX402(
    async (req, res) => {
      const name = (req.body?.name as string | undefined) ?? "world";
      res.json({
        message: `Hello, ${name}! This response was paid for with USDC on Base.`,
        paidBy: req.x402?.payerWallet,
        txHash: req.x402?.txHash,
        timestamp: new Date().toISOString(),
      });
    },
    { price: PRICE, wallet: WALLET, network: NETWORK, description: "Hello World paid API" },
  ),
);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`hello-paid-api listening on :${port} (${NETWORK}, ${PRICE} USDC → ${WALLET})`);
});

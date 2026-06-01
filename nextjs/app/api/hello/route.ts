import { withX402Payment } from "@rail402/x402";

const WALLET = (process.env.PROVIDER_WALLET ?? "0x0000000000000000000000000000000000000000") as `0x${string}`;
const NETWORK = (process.env.X402_NETWORK ?? "base-sepolia") as "base" | "base-sepolia";
const PRICE = process.env.PRICE_USDC ?? "0.01";

/**
 * Paid Next.js route. Returns a greeting only after a verified USDC payment.
 * The verified payment is available as `x402` in the handler context.
 */
export const POST = withX402Payment(
  async (req, { x402 }) => {
    const body = (await req.json().catch(() => ({}))) as { name?: string };
    return Response.json({
      message: `Hello, ${body.name ?? "world"}! This response was paid for with USDC on Base.`,
      paidBy: x402.payerWallet,
      txHash: x402.txHash,
      timestamp: new Date().toISOString(),
    });
  },
  { price: PRICE, wallet: WALLET, network: NETWORK, description: "Hello World paid API" },
);

export function GET() {
  return Response.json({ ok: true, service: "hello-paid-api", network: NETWORK });
}

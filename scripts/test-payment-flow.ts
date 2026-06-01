/**
 * Simulates the full agent payment flow against a running provider example.
 *
 *   1. POST the endpoint with no proof   → expect HTTP 402 + payment terms
 *   2. Pay the required USDC on Base      → obtain a tx hash (proof)
 *   3. Retry with X-Payment-Proof         → expect HTTP 200 + result
 *
 * Usage:
 *   ENDPOINT=http://localhost:3000/api/hello \
 *   AGENT_PRIVATE_KEY=0x... \
 *   npx tsx scripts/test-payment-flow.ts
 *
 * Omit AGENT_PRIVATE_KEY to run "dry mode": it stops after step 1 and just
 * prints the challenge, so you can confirm the 402 wiring without spending USDC.
 */
import { createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base, baseSepolia } from "viem/chains";
import { isPaymentRequired, payRequirements } from "@rail402/x402";

const ENDPOINT = process.env.ENDPOINT ?? "http://localhost:3000/api/hello";
const PRIVATE_KEY = process.env.AGENT_PRIVATE_KEY as `0x${string}` | undefined;

async function main() {
  console.log(`→ Step 1: POST ${ENDPOINT} (no payment)`);
  const challengeRes = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "agent" }),
  });

  if (challengeRes.status !== 402) {
    throw new Error(`Expected 402, got ${challengeRes.status}. Is the payment gate wired up?`);
  }

  const challenge: unknown = await challengeRes.json();
  if (!isPaymentRequired(challenge)) {
    throw new Error("402 body is not a valid x402 challenge");
  }
  console.log("  ✓ Received 402 challenge:", JSON.stringify(challenge, null, 2));

  if (!PRIVATE_KEY) {
    console.log("\nDry mode (no AGENT_PRIVATE_KEY): stopping after the challenge.");
    return;
  }

  console.log(`\n→ Step 2: paying ${challenge.amount} ${challenge.currency} on ${challenge.network}`);
  const wallet = createWalletClient({
    account: privateKeyToAccount(PRIVATE_KEY),
    chain: challenge.network === "base" ? base : baseSepolia,
    transport: http(),
  });
  const proof = await payRequirements(wallet, challenge);
  console.log("  ✓ Paid. tx:", proof.txHash);

  console.log("\n→ Step 3: retry with X-Payment-Proof");
  const paidRes = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-payment-proof": JSON.stringify(proof),
    },
    body: JSON.stringify({ name: "agent" }),
  });

  if (!paidRes.ok) {
    throw new Error(`Expected 200, got ${paidRes.status}: ${await paidRes.text()}`);
  }
  console.log("  ✓ 200 OK:", JSON.stringify(await paidRes.json(), null, 2));
  console.log("\n✅ Full payment flow succeeded.");
}

main().catch((err) => {
  console.error("\n❌ Flow failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});

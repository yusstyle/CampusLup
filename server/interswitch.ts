import { createHash } from "crypto";

const SANDBOX_BASE = "https://sandbox.interswitchng.com";
const PRODUCTION_BASE = "https://api.interswitchgroup.com";

function getBase() {
  return process.env.INTERSWITCH_ENV === "production" ? PRODUCTION_BASE : SANDBOX_BASE;
}

export function getMerchantCode() {
  return process.env.INTERSWITCH_MERCHANT_CODE || "";
}

export function getPayItemId() {
  return process.env.INTERSWITCH_PAY_ITEM_ID || "";
}

export function generateTransactionRef(): string {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `CL-${timestamp}-${random}`;
}

export function buildPaymentHash(params: {
  txnref: string;
  amount: string;
  siteRedirectURL: string;
}): string {
  const merchantCode = getMerchantCode();
  const payItemID = getPayItemId();
  const hashKey = process.env.INTERSWITCH_HASH_KEY || "";
  const raw = `${params.txnref}${params.amount}${merchantCode}${payItemID}${params.siteRedirectURL}${hashKey}`;
  return createHash("sha512").update(raw).digest("hex");
}

export function buildPaymentFormData(params: {
  txnref: string;
  amount: number;
  customerEmail: string;
  customerName: string;
  redirectUrl: string;
  payItemName: string;
}): Record<string, string> {
  const amountInKobo = String(params.amount);
  const hash = buildPaymentHash({
    txnref: params.txnref,
    amount: amountInKobo,
    siteRedirectURL: params.redirectUrl,
  });

  return {
    merchantcode: getMerchantCode(),
    payItemID: getPayItemId(),
    amount: amountInKobo,
    siteRedirectURL: params.redirectUrl,
    transactionreference: params.txnref,
    currency: "566",
    customerEmail: params.customerEmail,
    customerName: params.customerName,
    payItemName: params.payItemName,
    hash,
  };
}

export function getPaymentPageUrl(): string {
  return `${getBase()}/collections/w/pay`;
}

export async function verifyTransaction(txnref: string, amount: number): Promise<{
  status: "success" | "failed" | "pending";
  responseCode: string;
  responseDescription: string;
}> {
  const merchantCode = getMerchantCode();
  const hashKey = process.env.INTERSWITCH_HASH_KEY || "";

  const hash = createHash("sha512")
    .update(`${txnref}${merchantCode}${hashKey}`)
    .digest("hex");

  const url = `${getBase()}/paymentgateway/api/v3/purchases?amount=${amount}&merchantCode=${merchantCode}&transactionReference=${txnref}&hash=${hash}`;

  try {
    const resp = await fetch(url, {
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${process.env.INTERSWITCH_CLIENT_ID}:${process.env.INTERSWITCH_SECRET_KEY}`
        ).toString("base64")}`,
        "Content-Type": "application/json",
      },
    });

    const data = await resp.json() as any;
    const code = data.responseCode || data.ResponseCode || "";

    if (code === "00") {
      return { status: "success", responseCode: code, responseDescription: data.responseDescription || "Approved" };
    } else if (code === "T0") {
      return { status: "pending", responseCode: code, responseDescription: "Transaction pending" };
    } else {
      return { status: "failed", responseCode: code, responseDescription: data.responseDescription || "Failed" };
    }
  } catch (err) {
    console.error("Interswitch verify error:", err);
    return { status: "failed", responseCode: "XX", responseDescription: "Verification failed" };
  }
}

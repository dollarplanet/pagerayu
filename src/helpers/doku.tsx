import {createHash, createHmac, randomUUID} from "crypto";

type SignatureRequired = {
  timestamp: string;
  requestId: string;
  jsonBody: string;
}

function createSignature(props: SignatureRequired) {
  const encodedBody = createHash("sha256").update(props.jsonBody).digest("base64");

  const signArray = [
    "Client-Id:" + process.env.DOKU_CLIENT_ID,
    "Request-Id:" + props.requestId,
    "Request-Timestamp:" + props.timestamp,
    "Request-Target:" + process.env.DOKU_ENDPOINT,
    "Digest:" + encodedBody,
  ];

  const sign = signArray.join("\n");

  return "HMACSHA256=" + createHmac("sha256", process.env.DOKU_SECRET!).update(sign).digest("base64");
}

type Item = {
  name: string;
  id: string;
  price: number;
}

type Customer = {
  name: string;
  email: string;
}

type CheckoutData = {
  amount: number;
  invoiceNumber: string;
  customer: Customer;
  items: Item[];
}

export async function dokuCheckout(props: CheckoutData) {
  const requestId = randomUUID();
  const timestamp = (new Date()).toISOString().split(".")[0] + "Z";
  const jsonBody = JSON.stringify({
    order: {
      amount: props.amount,
      invoice_number: props.invoiceNumber,
      language: "ID",
      disable_retry_payment: true,
      line_items: props.items.map((item) => ({
        ...item,
        quantity: 1,
      })),
    },
    customer: props.customer,
    payment: {
      payment_due_date: 5,
    }
  });

  const headers = {
    "Content-Type": "application/json",
    "Client-Id": process.env.DOKU_CLIENT_ID!,
    "Request-Id": requestId,
    "Request-Timestamp": timestamp,
    "Signature": createSignature({requestId, timestamp, jsonBody}),
  };

  const res = await fetch(process.env.DOKU_API!, {
    method: "POST",
    headers: headers,
    body: jsonBody,
  });
  
  if (!res.ok) return undefined;

  return (await res.json()).response?.payment?.url as string | undefined;
}
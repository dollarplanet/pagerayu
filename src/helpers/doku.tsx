import {createHash, createHmac, randomUUID} from "crypto";
import {redirect} from "next/navigation";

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

  // generate json body
  const jsonBody = JSON.stringify({
    order: {
      amount: props.amount,
      invoice_number: props.invoiceNumber,
      callback_url: process.env.DOKU_SUCCESS_CALLBACK,
      language: "ID",
      disable_retry_payment: true,
      line_items: props.items.map((item) => ({
        ...item,
        quantity: 1,
      })),
    },
    customer: props.customer,
    payment: {
      payment_due_date: 10,
    }
  });

  // generate headers with signature
  const headers = {
    "Content-Type": "application/json",
    "Client-Id": process.env.DOKU_CLIENT_ID!,
    "Request-Id": requestId,
    "Request-Timestamp": timestamp,
    "Signature": createSignature({requestId, timestamp, jsonBody}),
  };

  // call doku api
  const res = await fetch(process.env.DOKU_API!, {
    method: "POST",
    headers: headers,
    body: jsonBody,
  });
  
  // handle response
  if (!res.ok) return undefined;
  const responseJson = await res.json();

  // create response signature
  const responseSignature = createSignature({
    jsonBody: jsonBody,
    requestId: responseJson.response.headers.request_id,
    timestamp: responseJson.response.headers.date,
  });

  // validate response signature
  if (responseSignature !== responseJson.response.headers.signature) return redirect("/raise/forbidden");

  return responseJson.response?.payment?.url as string | undefined;
}
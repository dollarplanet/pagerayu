type Item = {
  name: string;
  id: string;
  price: number;
}

type Customer = {
  name: string;
  email: string;
}

type TransactionDetail = {
  orderId: string;
  grossAmount: number;
}

type CheckoutData = {
  transactionDetail: TransactionDetail;
  customer: Customer;
  items: Item[];
}

const auth = Buffer.from(process.env.MIDTRANS_SERVER_KEY! + ":").toString("base64");
export async function createSnap(props: CheckoutData) {
  const res = await fetch(process.env.MIDTRANS_CREATE_API!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Authorization": "Basic " + auth
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: props.transactionDetail.orderId,
        gross_amount: props.transactionDetail.grossAmount,
      },
      customer_details: {
        first_name: props.customer.name,
        email: props.customer.email,
      },
      item_details: props.items.map((val) => ({
        id: val.id,
        price: val.price,
        quantity: 1,
        name: val.name
      }))
    })
  });

  // handle response
  if(!res.ok) return undefined;
  const responseJson = await res.json();

  return responseJson.redirect_url;
}

export async function cancelSnap(orderId: string) {
  await fetch(process.env.MIDTRANS_CANCEL_API!.replace("#ORDER_ID#", orderId), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Authorization": "Basic " + auth
    },
  });
}
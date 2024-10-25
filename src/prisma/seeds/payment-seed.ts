import {prismaServer} from "@/helpers/db";

const payments: {id: number, logo: string, name: string, score?: number}[] = [
  {id: 1, logo: "/payments/anz.png", name: "ANZ"},
  {id: 2, logo: "/payments/applepay.png", name: "Apple Pay"},
  {id: 3, logo: "/payments/bca.png", name: "BCA", score: 100},
  {id: 4, logo: "/payments/bjb.png", name: "BJB"},
  {id: 5, logo: "/payments/bluepay.png", name: "BluePay"},
  {id: 6, logo: "/payments/bni.png", name: "BNI", score: 99},
  {id: 7, logo: "/payments/bri.png", name: "BRI", score: 98},
  {id: 8, logo: "/payments/bsi.png", name: "BSI", score: 96},
  {id: 9, logo: "/payments/btn.png", name: "BTN", score: 95},
  {id: 10, logo: "/payments/bukopin.png", name: "Bukopin"},
  {id: 11, logo: "/payments/cashbac.png", name: "Cashbac"},
  {id: 12, logo: "/payments/cashlez.png", name: "Cashlez"},
  {id: 13, logo: "/payments/cimb.png", name: "CIMB Niaga", score: 94},
  {id: 14, logo: "/payments/citi.png", name: "Citi"},
  {id: 15, logo: "/payments/dana.png", name: "Dana", score: 93},
  {id: 16, logo: "/payments/danamon.png", name: "Danamon"},
  {id: 17, logo: "/payments/digibank.png", name: "Digibank"},
  {id: 18, logo: "/payments/flip.png", name: "Flip"},
  {id: 19, logo: "/payments/gopay.png", name: "GoPay"},
  {id: 20, logo: "/payments/gpay.png", name: "Google Pay"},
  {id: 21, logo: "/payments/hsbc.png", name: "HSBC"},
  {id: 22, logo: "/payments/jago.png", name: "Jago"},
  {id: 23, logo: "/payments/jenius.png", name: "Jenius"},
  {id: 24, logo: "/payments/kudo.png", name: "Kudo"},
  {id: 25, logo: "/payments/linkaja.png", name: "LinkAja"},
  {id: 26, logo: "/payments/mandiri.png", name: "Mandiri", score: 97},
  {id: 27, logo: "/payments/maybank.png", name: "Maybank"},
  {id: 28, logo: "/payments/mega.png", name: "Mega"},
  {id: 29, logo: "/payments/ocbc.png", name: "OCBC"},
  {id: 30, logo: "/payments/ovo.png", name: "OVO", score: 92},
  {id: 31, logo: "/payments/panin.png", name: "Panin"},
  {id: 32, logo: "/payments/payfazz.png", name: "Payfazz"},
  {id: 33, logo: "/payments/paytren.png", name: "Paytren"},
  {id: 34, logo: "/payments/paypro.png", name: "PayPro"},
  {id: 35, logo: "/payments/paytren.png", name: "Paytren"},
  {id: 36, logo: "/payments/permata.png", name: "Permata"},
  {id: 37, logo: "/payments/shopeepay.png", name: "ShopeePay"},
  {id: 38, logo: "/payments/standard_chartered.png", name: "Standard Chartered"},
  {id: 39, logo: "/payments/uangku.png", name: "UangKu"},
  {id: 40, logo: "/payments/uob.png", name: "UOB"},
];

export async function paymentSeed() {
  for(const payment of payments) {
    await prismaServer.payment.upsert({
      where: {
        id: payment.id,
      },
      update: {},
      create: payment,
    });
  }
}

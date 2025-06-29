export type IPaymentOptions =
  | "credit_card"
  | "hmo_provider"
  | "internet_banking"
  | "paystack"
  | "wallet";

export interface ILabTestPayment {
  provider: string;
  amount?: number;
  appointmentId?: string;
  laboratoryTestId?: string;
  inventoryId?: string;
  cartId?: string;
  forWallet?: boolean;
  mode?: string;
  appointmentAt?: string;
  quantity?: number;
}

export interface BasePaymentResponse {
  status: string;
  reference: string;
  message?: string;
  transaction?: string;
}

export interface PaystackResponse extends BasePaymentResponse {
  trxref: string;
  data?: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export interface FlutterwaveResponse extends BasePaymentResponse {
  tx_ref: string;
  flw_ref: string;
  link?: string;
}

export type PaymentResponse = PaystackResponse | FlutterwaveResponse;

export type IPaymentType = "appointment" | "laboratory_test" | "cart";

export type IPaymentProvider = "paystack" | "flutterwave";

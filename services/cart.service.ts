import { ICartPayload, IUpdateCartItemPayload, ICartCheckoutPayload } from "@/interfaces/cart";
import ApiService from "./api.service";

let ac = new AbortController()

const cancelPreviousRequest = () => {
  ac.abort()
  ac = new AbortController()
}

export function getCart(type: "drug" | "test"): Promise<any | null> {
  try {
    return ApiService.get(`/cart/${type}`);
  } catch (error) {
    throw error;
  }
}

export function addToCart(payload: ICartPayload): Promise<any | null> {
    try {
      return ApiService.post(
        `/cart/add`,
        payload
      );
    } catch (error) {
      throw error;
    }
}

export function cartCheckout(payload: ICartCheckoutPayload): Promise<any | null> {
  try {
    return ApiService.post(
      `/cart/checkout`,
      payload
    );
  } catch (error) {
    throw error;
  }
}

export function updateCartItem(payload: IUpdateCartItemPayload, itemId: string): Promise<any | null> {
  try {
    cancelPreviousRequest()
    return ApiService.put(
      `/cart/items/${itemId}`,
      payload,
      {signal: ac.signal}
    );
  } catch (error) {
    throw error;
  }
}

export function deleteCartItem(itemId: string): Promise<any | null> {
  try {
    cancelPreviousRequest()
    return ApiService.delete(
      `/cart/items/${itemId}`
    );
  } catch (error) {
    throw error;
  }
}

export function getCartCount(): Promise<any | null> {
  try {
    return ApiService.get(`/cart/count`);
  } catch (error) {
    throw error;
  }
}
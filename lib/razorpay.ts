// Razorpay's checkout window (their script, loaded only when someone is about to pay).

export interface RazorpaySuccess {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill?: { email?: string };
  theme?: { color?: string };
  handler: (response: RazorpaySuccess) => void;
  modal?: { ondismiss?: () => void };
}

interface RazorpayWindow {
  new (options: RazorpayOptions): { open(): void; on(event: string, cb: (e: unknown) => void): void };
}

declare global {
  interface Window {
    Razorpay?: RazorpayWindow;
  }
}

let loading: Promise<void> | undefined;

function loadScript(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => {
      loading = undefined;
      reject(new Error("Could not load the payment window. Check your internet connection."));
    };
    document.body.appendChild(script);
  });
  return loading;
}

/**
 * Opens the payment window. Resolves with Razorpay's signed result after a payment, or with
 * `undefined` if the person closed the window without paying.
 */
export async function payWithRazorpay(options: Omit<RazorpayOptions, "handler" | "modal">): Promise<RazorpaySuccess | undefined> {
  await loadScript();
  return new Promise((resolve) => {
    const window_ = new window.Razorpay!({
      ...options,
      handler: (response) => resolve(response),
      modal: { ondismiss: () => resolve(undefined) },
    });
    window_.open();
  });
}

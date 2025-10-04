// Payment Provider Factory Pattern - Easy to switch to Santander Webshop API

export const PAYMENT_PROVIDERS = {
  STRIPE: 'stripe',
  PAYPAL: 'paypal',
  CARD: 'card',
  SANTANDER: 'santander' // For future implementation
};

// Base Payment Provider Interface
class BasePaymentProvider {
  constructor(config) {
    this.config = config;
  }

  async createPayment(paymentData) {
    throw new Error('createPayment method must be implemented');
  }

  async processPayment(paymentData) {
    throw new Error('processPayment method must be implemented');
  }

  async verifyPayment(transactionId) {
    throw new Error('verifyPayment method must be implemented');
  }
}

// Stripe Payment Provider
class StripePaymentProvider extends BasePaymentProvider {
  constructor(config) {
    super(config);
    this.name = 'Stripe';
    this.icon = 'CreditCard';
    this.description = 'Pay securely with Stripe';
  }

  async createPayment(paymentData) {
    try {
      const { paymentsAPI } = await import('./api');
      const response = await paymentsAPI.createCheckoutSession({
        ...paymentData,
        payment_method: PAYMENT_PROVIDERS.STRIPE
      });
      return {
        success: true,
        url: response.data.url,
        session_id: response.data.session_id,
        provider: PAYMENT_PROVIDERS.STRIPE
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Stripe payment failed'
      };
    }
  }

  async processPayment(paymentData) {
    // Redirect to Stripe Checkout
    window.location.href = paymentData.url;
  }
}

// PayPal Payment Provider
class PayPalPaymentProvider extends BasePaymentProvider {
  constructor(config) {
    super(config);
    this.name = 'PayPal';
    this.icon = 'Wallet';
    this.description = 'Pay with your PayPal account';
  }

  async createPayment(paymentData) {
    try {
      const { paymentsAPI } = await import('./api');
      const response = await paymentsAPI.createPayPalPayment({
        ...paymentData,
        payment_method: PAYMENT_PROVIDERS.PAYPAL
      });
      return {
        success: true,
        approval_url: response.data.approval_url,
        payment_id: response.data.payment_id,
        provider: PAYMENT_PROVIDERS.PAYPAL
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'PayPal payment failed'
      };
    }
  }

  async processPayment(paymentData) {
    // Redirect to PayPal
    window.location.href = paymentData.approval_url;
  }
}

// Direct Card Payment Provider
class CardPaymentProvider extends BasePaymentProvider {
  constructor(config) {
    super(config);
    this.name = 'Credit/Debit Card';
    this.icon = 'CreditCard';
    this.description = 'Pay directly with your card';
  }

  async createPayment(paymentData) {
    try {
      const { paymentsAPI } = await import('./api');
      const response = await paymentsAPI.createCardPayment({
        ...paymentData,
        payment_method: PAYMENT_PROVIDERS.CARD
      });
      return {
        success: true,
        client_secret: response.data.client_secret,
        payment_intent_id: response.data.payment_intent_id,
        requires_action: response.data.requires_action,
        provider: PAYMENT_PROVIDERS.CARD
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Card payment failed'
      };
    }
  }

  async processPayment(paymentData) {
    // Handle card payment with Stripe Elements or similar
    return {
      success: true,
      requires_confirmation: true,
      client_secret: paymentData.client_secret
    };
  }
}

// Santander Webshop Payment Provider (Future Implementation)
class SantanderPaymentProvider extends BasePaymentProvider {
  constructor(config) {
    super(config);
    this.name = 'Santander Webshop';
    this.icon = 'Building';
    this.description = 'Pay with Santander secure payment';
  }

  async createPayment(paymentData) {
    try {
      const { paymentsAPI } = await import('./api');
      const response = await paymentsAPI.createSantanderPayment({
        ...paymentData,
        payment_method: PAYMENT_PROVIDERS.SANTANDER
      });
      return {
        success: true,
        redirect_url: response.data.redirect_url,
        transaction_id: response.data.transaction_id,
        provider: PAYMENT_PROVIDERS.SANTANDER
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Santander payment failed'
      };
    }
  }

  async processPayment(paymentData) {
    // Redirect to Santander Webshop
    window.location.href = paymentData.redirect_url;
  }
}

// Payment Provider Factory
class PaymentProviderFactory {
  static providers = new Map();

  static registerProvider(type, provider) {
    this.providers.set(type, provider);
  }

  static getProvider(type, config = {}) {
    const ProviderClass = this.providers.get(type);
    if (!ProviderClass) {
      throw new Error(`Payment provider ${type} not found`);
    }
    return new ProviderClass(config);
  }

  static getAvailableProviders() {
    return Array.from(this.providers.keys());
  }

  static getAllProviders(config = {}) {
    const providers = {};
    for (const [type, ProviderClass] of this.providers) {
      providers[type] = new ProviderClass(config);
    }
    return providers;
  }
}

// Register all payment providers
PaymentProviderFactory.registerProvider(PAYMENT_PROVIDERS.STRIPE, StripePaymentProvider);
PaymentProviderFactory.registerProvider(PAYMENT_PROVIDERS.PAYPAL, PayPalPaymentProvider);
PaymentProviderFactory.registerProvider(PAYMENT_PROVIDERS.CARD, CardPaymentProvider);
PaymentProviderFactory.registerProvider(PAYMENT_PROVIDERS.SANTANDER, SantanderPaymentProvider);

export { PaymentProviderFactory };
export default PaymentProviderFactory;
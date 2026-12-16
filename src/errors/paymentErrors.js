export class GatewayError extends Error {
  constructor(message = "Payment was declined.") {
    super(message);
    this.name = "GatewayError";
  }
}

export class NetworkError extends Error {
  constructor(message = "Unable to connect to the payment gateway.") {
    super(message);
    this.name = "NetworkError";
  }
}
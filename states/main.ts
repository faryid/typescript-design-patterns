interface State {
    order: Order;

    verifyPayment();
    cancelOrder();
    shipOrder();
}

class PaymentPendingState implements State {
    order: Order;

    constructor(order: Order) {
        this.order = order;
    }

    verifyPayment() {
        console.log("Payment verified! Shipping soon.");
        this.order.setState(this.order.orderBeingPrepared);
    }

    cancelOrder() {
        console.log("Cancelling your unpaid order...");
        this.order.setState(this.order.cancelledOrderState);
    }

    shipOrder() {
        console.log("Cannot ship order when payment is pending.");
    }
}

class OrderBeingPrepared implements State {
    order: Order;

    constructor(order: Order) {
        this.order = order;
    }

    verifyPayment() {
        console.log("Payment is already verified.");
    }

    cancelOrder() {
        console.log("Cancelling your order... You will be refunded.");
        this.order.setState(this.order.cancelledOrderState);
    }

    shipOrder() {
        console.log("Shipping your order now...");
        this.order.setState(this.order.orderShippedState);
    }
}

class CancelledOrderState implements State {
    order: Order;

    constructor(order: Order) {
        this.order = order;
    }

    public verifyPayment() {
        console.log("The order is cancelled, you cannot pay anymore.");
    }

    public cancelOrder() {
        console.log("This order is already cancelled.");
        this.order.setState(this.order.cancelledOrderState);
    }

    public shipOrder() {
        console.log("The order is cancelled, you cannot ship anymore.");
    }
}

class OrderShippedState implements State {
    order: Order;

    constructor(order: Order) {
        this.order = order;
    }

    verifyPayment() {
        console.log("Payment is already verified.");
    }

    cancelOrder() {
        console.log("You cannot cancel an order that has been shipped.");
    }
    
    shipOrder() {
        console.log("Order is already been shipped.");
    }
}

class Order {
  public currentState: State;

  public paymentPendingState: State;
  public orderBeingPrepared: State;
  public cancelledOrderState: State;
  public orderShippedState: State;

  /**
   *
   */
  constructor() {
    this.paymentPendingState = new PaymentPendingState(this);
    this.orderBeingPrepared = new OrderBeingPrepared(this);
    this.cancelledOrderState = new CancelledOrderState(this);
    this.orderShippedState = new OrderShippedState(this);

    this.setState(this.paymentPendingState);
  }

  public setState(state: State) {
    this.currentState = state;
  }

  public getState(): State {
    return this.currentState;
  }
}

const order = new Order();

console.log("Order state: " + (<any> order.getState()).constructor.name);

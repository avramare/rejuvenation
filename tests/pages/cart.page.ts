import { Page } from '@playwright/test';
import type { SelfHeal } from '../../src/self-heal';

export class CartPage {
  constructor(
    private readonly page: Page,
    private readonly sh: SelfHeal
  ) { }

  url(): string {
    return this.page.url();
  }

  title() {
    return this.sh.find({
      key: 'cart.title',
      primary: ".title--legacy",
      intent: 'The Cart page heading',
      fallbacks: { text: 'Your Cart', role: { role: 'heading' } },
    })
  }

  removeBackpackFromCart() {
    return this.sh.find({
      key: 'cart.removeBackpackFromCart',
      primary: "#remove-backpack-btn--legacy",
      intent: "The 'Remove Sauce Labs backpack ' from cart button",
      fallbacks: {
        testId: "remove-sauce-labs-backpack",
        role: { role: "button", name: "Remove" }
      },
    })
  }

  checkout () {
    return this.sh.find({
      key: "cart.checkout",
      primary:"#checkout-btn",
      intent: "The checkout button on the cart page",
      fallbacks: {
        role: { role: "button", name: "Checkout"},
        testId: "checkout"
      },
    });
  }

  continueShopping () {
    return this.sh.find({
      key: "cart.continue-shopping",
      primary: "#continue-shopping-btn",
      intent: "The continue shopping button on the cart page",
      fallbacks: {
        testId: "continue-shopping"
      },
    })
  }
}
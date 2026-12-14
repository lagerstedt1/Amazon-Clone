import {addToCart, cart, loadFromStorage, updateDeliveryOption} from '../../data/cart.js';

describe('test suite: addToCart', () => {
it('adds an existing product to the cart', () => {
  spyOn(localStorage, 'setItem');
 spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });
  loadFromStorage();

  addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  expect(cart.length).toEqual(1);
  expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  expect(cart[0].quantity).toEqual(2);

  
  expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2,
    deliveryOptionId: '1'
  }]));

});
  beforeEach(() => {
it('adds a new product to the cart', () => {
  spyOn(localStorage, 'setItem');

  spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([]);
  });
  loadFromStorage();

  addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  expect(cart.length).toEqual(1);
  expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
  expect(cart[0].quantity).toEqual(1);
  expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 1,
    deliveryOptionId: '1'
  }]));
});
        });

});

describe('test suite: update delivery option', () => {
  beforeEach(() => {
     spyOn(localStorage, 'setItem');
  });
  it('updates the delivery option of a cart product', () => {
 spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });
  loadFromStorage();

  updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '3');
  expect(cart.length).toEqual(1);
  expect(cart[0].quantity).toEqual(1);
  expect(cart[0].deliveryOptionId).toEqual('3');
  expect(localStorage.setItem).toHaveBeenCalledTimes(1);

  expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '3'
  }]));
});
it('does not update the delivery option if the product is not in the cart', () => {
  spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });
  loadFromStorage();
    updateDeliveryOption('e43638ce', '3');
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
  expect(localStorage.setItem).toHaveBeenCalledTimes(0);
});
});
});
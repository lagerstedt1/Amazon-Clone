import {addToCart, cart, loadFromStorage, removeFromCart} from '../../data/cart.js';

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

    describe('test suite: remove an item from the cart', () => {
      beforeEach(() => {
          spyOn(localStorage, 'setItem');
      });
    it('removes a product', () => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });
  loadFromStorage();
      removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
      expect(cart.length).toBe(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toContain('cart', JSON.stringify([]));
    });
      
  document.querySelector(`.js-delete-link-${productId1}`).click();
  expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
  expect(document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);
   expect(document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
  expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText
    ).toEqual('Intermediate Size Basketball');
   expect(cart.length).toEqual(1);
   expect(cart[0].productId).toEqual(productId2);
   document.querySelector('.js-test-container').innerHTML = `
`;
      it('does nothing if there is no item', () => {
      spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();
        removeFromCart('does-not-exist')
        expect(cart.length).toEqual(0);
        expect(cart[0].quantity).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
        }]));
      });
});
});
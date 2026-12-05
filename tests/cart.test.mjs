import assert from 'node:assert/strict'
import test from 'node:test'
import { addCartItem } from '../src/cart.mjs'

const product = { id: 8, name: 'Gift Hamper', price: '€49.90' }

test('adding the same product and options increases the existing cart line', () => {
  const firstAdd = addCartItem([], product, ['Genre: Fantasy'], 2)
  const secondAdd = addCartItem(firstAdd, product, ['Genre: Fantasy'], 1)

  assert.equal(secondAdd.length, 1)
  assert.equal(secondAdd[0].quantity, 3)
})

test('different customizations remain separate and quantities stay within checkout limits', () => {
  const initialCart = addCartItem([], product, ['Genre: Fantasy'], 98)
  const cart = addCartItem(initialCart, product, ['Genre: Fantasy'], 5)
  const separateCustomization = addCartItem(cart, product, ['Genre: Mystery'], 1)

  assert.equal(separateCustomization[0].quantity, 99)
  assert.equal(separateCustomization.length, 2)
  assert.deepEqual(separateCustomization[1].options, ['Genre: Mystery'])
})

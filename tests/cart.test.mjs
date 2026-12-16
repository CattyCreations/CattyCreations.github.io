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

test('different uploaded photos remain separate cart items even with the same name', () => {
  const product = { id: 25, name: 'Personalised Couple Mug', price: '€16.90' }
  const options = ['Name: Alex', 'Photo: portrait.png']
  const firstPhoto = {
    photoKey: 'personalisation/11111111111111111111111111111111.png',
    photoToken: 'a'.repeat(64),
  }
  const secondPhoto = {
    photoKey: 'personalisation/22222222222222222222222222222222.png',
    photoToken: 'b'.repeat(64),
  }

  const firstAdd = addCartItem([], product, options, 1, firstPhoto)
  const samePhotoAddedAgain = addCartItem(firstAdd, product, options, 1, firstPhoto)
  const differentPhotoAdded = addCartItem(samePhotoAddedAgain, product, options, 1, secondPhoto)

  assert.equal(differentPhotoAdded.length, 2)
  assert.equal(differentPhotoAdded[0].quantity, 2)
  assert.equal(differentPhotoAdded[1].quantity, 1)
  assert.equal(differentPhotoAdded[1].photoUpload.photoKey, secondPhoto.photoKey)
})

export function addCartItem(currentItems, product, options = [], quantityToAdd = 1) {
  const optionKey = JSON.stringify(options)
  const existingItem = currentItems.find((item) =>
    (item.productId ?? item.id) === product.id &&
    JSON.stringify(item.options ?? []) === optionKey
  )

  if (existingItem) {
    return currentItems.map((item) => (
      item.id === existingItem.id
        ? { ...item, quantity: Math.min(99, item.quantity + quantityToAdd) }
        : item
    ))
  }

  return [...currentItems, {
    ...product,
    id: options.length > 0 ? `${product.id}-${encodeURIComponent(optionKey)}` : product.id,
    productId: product.id,
    quantity: Math.min(99, quantityToAdd),
    options,
  }]
}

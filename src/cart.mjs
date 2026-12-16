export function addCartItem(currentItems, product, options = [], quantityToAdd = 1, photoUpload = null) {
  const optionKey = JSON.stringify(options)
  const existingItem = currentItems.find((item) =>
    (item.productId ?? item.id) === product.id &&
    JSON.stringify(item.options ?? []) === optionKey &&
    (item.photoUpload?.photoKey ?? null) === (photoUpload?.photoKey ?? null)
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
    id: photoUpload
      ? `${product.id}-${encodeURIComponent(JSON.stringify([options, photoUpload.photoKey]))}`
      : options.length > 0
        ? `${product.id}-${encodeURIComponent(optionKey)}`
        : product.id,
    productId: product.id,
    quantity: Math.min(99, quantityToAdd),
    options,
    ...(photoUpload ? { photoUpload } : {}),
  }]
}

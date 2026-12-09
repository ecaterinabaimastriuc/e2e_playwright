export const products = {
  backpack: { id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { id: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { id: 'sauce-labs-bolt-t-shirt', name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
} as const;

export type Product = (typeof products)[keyof typeof products];

export function findProduct(name: string): Product {
  const product = Object.values(products).find((item) => item.name === name);
  if (!product) {
    throw new Error(`Unknown product "${name}"`);
  }
  return product;
}

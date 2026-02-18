const products = [
{ id: 1, name: "Laptop", price: 1200 },
{ id: 2, name: "Mouse", price: 25 },
{ id: 3, name: "Desk", price: 300 },
{ id: 4, name: "Chair", price: 150 }
];
const warehouse = [
[1, 2, 3],
[4, 1, 2],
[3, 4, 1]
];

function analyzeWarehouse(products, warehouse) {

  //  Flatten the Matrix
  const flatWarehouse = warehouse.flat();

  //  Nested Loops → Count items & calculate total value
  let totalItemsStored = 0;
  let totalInventoryValue = 0;

  for (let i = 0; i < warehouse.length; i++) {
    for (let j = 0; j < warehouse[i].length; j++) {
      totalItemsStored++;

      const productId = warehouse[i][j];
      const product = products.find(p => p.id === productId);

      if (product) {
        totalInventoryValue += product.price;
      }
    }
  }

  // Count Product Frequency
  const frequency = {};

  for (let id of flatWarehouse) {
    frequency[id] = (frequency[id] || 0) + 1;
  }

  let mostStoredProductId = null;
  let maxCount = 0;

  for (let id in frequency) {
    if (frequency[id] > maxCount) {
      maxCount = frequency[id];
      mostStoredProductId = Number(id);
    }
  }

  const mostStoredProduct = products.find(p => p.id === mostStoredProductId)?.name;

  //  map()
  const productDescriptions = products.map(
    p => `${p.name} costs $${p.price}`
  );

  const convertedPrices = products.map(
    p => ({ ...p, price: p.price * 1.2 })
  );

  // Sorting & Reverse
  const sortedAscending = [...products].sort((a, b) => a.price - b.price);

  const sortedDescending = [...products].sort((a, b) => b.price - a.price);

  const reversedAscending = [...sortedAscending].reverse();

  // filter() and reduce()
  const expensiveProducts = products.filter(p => p.price > 200);

  const totalValueAllProducts = products.reduce(
    (sum, p) => sum + p.price,
    0
  );

  const mostExpensiveProduct = products.reduce(
    (max, p) => (p.price > max.price ? p : max),
    products[0]
  );

  // Return required object
  return {
    totalItemsStored,
    totalInventoryValue,
    mostStoredProduct,
    sortedAscending,
    sortedDescending,
    expensiveProducts
  };
}
console.log(analyzeWarehouse(products, warehouse));
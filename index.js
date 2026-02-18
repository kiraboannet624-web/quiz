// data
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

//  solution :

function analyzeWarehouse(products, warehouse) { 
  const flatWarehouse = warehouse.flat();
  const productCounts = {};
  flatWarehouse.forEach(id => {
    productCounts[id] = ( productCounts[id] || 0) + 1;
  });
  return productCounts;
} 
console.log("one daimension:", analyzeWarehouse(products, warehouse));

// total item stored in the warehouse

function totalItems(warehouse) {
  return warehouse.flat().length;
}
console.log("Total items in warehouse:", totalItems(warehouse));

// total inventory value


function totalInventoryValue(products, warehouse) {
  const productMap = {};
  products.forEach(product => {
    productMap[product.id] = product.price;
  });
  return warehouse.flat().reduce((total, id) => {
    return total + (productMap[id] || 0);
  }, 0);
}
console.log("Total inventory value:", totalInventoryValue(products, warehouse));

//most stored product

function mostStoredProduct(products, warehouse) {
  const productCounts = analyzeWarehouse(products, warehouse);
  let maxCount = 0;
  let mostStoredProduct = null;
  for (const id in productCounts) {
    if (productCounts[id] > maxCount) {
      maxCount = productCounts[id];
      mostStoredProduct = products.find(p => p.id == id);
    }
  }
  return mostStoredProduct;
}
console.log("Most stored product:", mostStoredProduct(products, warehouse));

// sortedAscending

function sortedAscending(products) {
  return products.slice().sort((a, b) => a.price - b.price).reverse();
}
console.log("Ascending order:", sortedAscending(products));

// sortedDescending

function sortedDescending(products) {
  return products.slice().sort((a, b) => b.price - a.price);
}
console.log("Descending order:", sortedDescending(products).reverse());

// exepensive product

function mostExpensiveProduct(products) {
  return products.reduce((max, product) => (product.price > max.price ? product : max), products[0]);
}
console.log("Expensive product:", mostExpensiveProduct(products));
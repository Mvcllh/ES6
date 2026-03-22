const store = {
    name: "Tech Store",
    address: {
    city: "Bishkek",
    street: "Chуй 120"
},
  products: [
    { 
        id: 1,
        title: "iPhone 14", 
        price: 900, 
        category: "smartphones", 
        rating: 4.8, 
        info: { 
            brand: "Apple", 
            stock: 12 } 
    },
    {
        id: 2,
         title: "Samsung Galaxy S23",
        price: 850, 
        category: "smartphones", 
        rating: 4.7, 
        info: { 
            brand: "Samsung",
             stock: 7 } },
    { 
        id: 3, 
        title: "AirPods Pro", 
        price: 250, 
        category: "accessories", 
        rating: 4.9, 
        info: { 
            brand: "Apple", 
            stock: 20 } }
  ],
  user: {
    id: 101,
    name: "Ali",
    contacts: { email: "ali@mail.com" }
  }
};


const { name, products, user } = store;
const { city, street } = store.address;

console.log(`Магазин: ${name}`);
console.log(`Магазин находится по адресу: ${city}, ${street}`);
console.log("Товары:", products);
console.log("Пользователь:", user);


const newProduct = {
    id: 4,
    title: "Xiaomi Power Bank",
    price: 40,
    category: "accessories",
    rating: 4.5,
    info: {
        brand: "Xiaomi",
        stock: 15
    }
};

const allProducts = [...products, newProduct];
console.log("Все товары (включая новый):", allProducts);


function sumPrices(...prices) {
  return prices.reduce((acc, curr) => acc + curr, 0);
}


console.log("Сумма цен (100, 200, 300):", sumPrices(100, 200, 300)); // 600
console.log("Сумма всех товаров из стора:", sumPrices(...allProducts.map(p => p.price)));

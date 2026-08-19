const products = [
    { id: 1, name: "Laptop", price: 2000, category: "electronics", amount: 20 },
    { id: 2, name: "Phone", price: 1000, category: "electronics", amount: 2 },
    { id: 3, name: "Book", price: 20, category: "book", amount: 10 },
    { id: 4, name: "Keyboard", price: 100, category: "electronics", amount: 0 },
    { id: 5, name: "Mouse", price: 50, category: "accessory", amount: 15 }
];

console.log("===== PRODUCT LIST =====");

for (const product of products) {
    console.log(
        `ID: ${product.id} | ${product.name} | $${product.price} | ${product.category} | Amount: ${product.amount}`
    );
}

console.log("===== AVAILABLE PRODUCTS =====");

for (const product of products) {
    if (product.amount > 0) {
        console.log(product.name);
    }
}

console.log("===== OUT OF STOCK =====");

for (const product of products) {
    if (product.amount === 0) {
        console.log(product.name);
    }
}

let totalAmount = 0;

for (const product of products) {
    totalAmount += product.amount;
}

console.log("Total amount:", totalAmount);

let totalValue = 0;

for (const product of products) {
    totalValue += product.price * product.amount;
}

console.log("Total inventory value:", totalValue);

let totalPrice = 0;

for (const product of products) {
    totalPrice += product.price;
}

let averagePrice = totalPrice / products.length;

console.log("Average price:", averagePrice);

let mostExpensive = products[0];

for (const product of products) {
    if (product.price > mostExpensive.price) {
        mostExpensive = product;
    }
}

console.log(
    "Most expensive product:",
    mostExpensive.name,
    "-",
    mostExpensive.price
);

let largestAmount = products[0];

for (const product of products) {
    if (product.amount > largestAmount.amount) {
        largestAmount = product;
    }
}

console.log(
    "Product with largest amount:",
    largestAmount.name,
    "-",
    largestAmount.amount
);

for (const product of products) {
    if (product.id === 3) {
        console.log(
            "Product with ID 3:",
            product.name,
            "-",
            product.price,
            "-",
            product.category,
            "-",
            product.amount
        );
    }
}

const category = "electronics";

console.log("===== ELECTRONICS =====");

for (const product of products) {
    if (product.category === category) {
        console.log(product.name);
    }
}

let electronics = 0;
let book = 0;
let accessory = 0;

for (const product of products) {
    if (product.category === "electronics") {
        electronics++;
    } else if (product.category === "book") {
        book++;
    } else if (product.category === "accessory") {
        accessory++;
    }
}

console.log("Electronics:", electronics);
console.log("Book:", book);
console.log("Accessory:", accessory);

console.log("===== PRODUCT CLASSIFICATION =====");

for (const product of products) {
    if (product.price >= 1000) {
        console.log(product.name, "→ Premium");
    } else if (product.price >= 100) {
        console.log(product.name, "→ Medium");
    } else {
        console.log(product.name, "→ Cheap");
    }
}
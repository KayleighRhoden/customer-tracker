//  Code Challenge 3
let customers = [
    {
        name: "Abigail Turner",
        email: "abigail.turner345@gmail.com",
        purchases: ["Notebook", "Pen"]
},
{
    name:"Gabriella Martinez",
    email: "gabriellamartiniez876@gmail.com",
    purchases: ["Backpack","Water Bottle"]
},
{
    name: "Dylan Cooper",
    email: "dylancooper903@gmail.com",
    purchases: ["Laptop"]
}
];


customers.push({
    name: "Ethan Brooks",
    email: "ethanbrooks438@gmail.com",
    purchases: ["Headphones"]
});
customers.shift();

customers[0].email= "gabriellamartinez876@gmail.com";
customers[1].purchases.push("Mouse Pad");

customers.forEach(customer => {
console.log(`${customer.name} | ${customer.email} | Purchases: ${customer.purchases.length}`)    
});
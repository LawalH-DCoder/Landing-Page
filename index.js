const transactions = [
  { id: 1, amount: 200 },
  {
    id: 2,
    amount: 1500,
  },
  {
    id: 3,
    amount: 5000,
  },
];

function GetTransactionsGreaterThan1000Id({ transactions }) {
  return transactions
    .filter((transaction) => transaction.amount > 1000)
    ?.map((transaction) => transaction.id);
}

console.log(GetTransactionsGreaterThan1000Id(transactions));

const cart = [
  { item: "Book", price: 15 },
  { item: "Book", price: 5 },
  { item: "laptop", price: 900 },
];

cart.reduce((acc, item) => item.price + acc, 0);

const groupByItemName = cart.reduce((acc, cartItem) => {
  const key = cartItem.item;
  acc[key] = acc[key] ?? [];
  acc[key].push(cartItem);
  return acc;
}, {});

console.log(Array.find((user) => user.id === 2)?.name);

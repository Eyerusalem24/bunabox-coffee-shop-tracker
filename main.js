// ============================================================
// BunaBox – Coffee Shop Order Tracker
// BeXpert Week One Project
// ============================================================

// ---------- 1. Variables, Values, Data Types, Operators ----------
const shopName = "BunaBox Coffee";
const shopLocation = "Addis Ababa, Ethiopia";
const taxRate = 0.15; // 15% VAT
const currency = "ETB";

// ---------- 2. Objects & Nested Objects ----------
const coffeeShop = {
  name: shopName,
  location: shopLocation,
  openingHours: { open: "07:00", close: "20:00" },
  staff: ["Meron", "Dawit", "Hanna"],
  contact: {
    phone: "+251-900-000000",
    email: "hello@bunabox.et",
  },
};

// ---------- 3. Arrays of Objects (Customer Orders) ----------
const orders = [
  {
    id: 101,
    customer: "Abebe",
    items: [
      { product: "Espresso", price: 45, quantity: 2 },
      { product: "Croissant", price: 60, quantity: 1 },
    ],
    paid: true,
  },
  {
    id: 102,
    customer: "Selam",
    items: [
      { product: "Macchiato", price: 55, quantity: 3 },
      { product: "Cheesecake", price: 90, quantity: 1 },
    ],
    paid: false,
  },
  {
    id: 103,
    customer: "Kalkidan",
    items: [
      { product: "Latte", price: 70, quantity: 1 },
      { product: "Espresso", price: 45, quantity: 1 },
      { product: "Muffin", price: 50, quantity: 2 },
    ],
    paid: true,
  },
  {
    id: 104,
    customer: "Yonas",
    items: [{ product: "Americano", price: 50, quantity: 2 }],
    paid: true,
  },
];

// ---------- 4. Functions & Parameters ----------
/**
 * Calculates the subtotal of a single order.
 * @param {Object} order - An order object containing items.
 * @returns {number} Subtotal before tax.
 */
function calculateOrderSubtotal(order) {
  return order.items.reduce(
    (sum, { price, quantity }) => sum + price * quantity,
    0
  );
}

/**
 * Calculates tax for a given amount.
 */
const calculateTax = (amount) => amount * taxRate;

/**
 * Calculates the final total (subtotal + tax).
 */
const calculateOrderTotal = (order) =>
  calculateOrderSubtotal(order) + calculateTax(calculateOrderSubtotal(order));

// ---------- 5. Arrow Functions & Callbacks ----------
const formatMoney = (amount) =>
  `${amount.toFixed(2)} ${currency}`;

const isPaid = (order) => order.paid === true;

// ---------- 6. Control Flow & Logic ----------
const totalRevenue = orders
  .filter(isPaid) // callback
  .reduce((sum, order) => sum + calculateOrderTotal(order), 0);

const outstandingPayments = orders
  .filter((order) => !isPaid(order))
  .reduce((sum, order) => sum + calculateOrderTotal(order), 0);

// ---------- 7. Most Expensive Order ----------
const mostExpensiveOrder = orders.reduce((max, order) => {
  const total = calculateOrderTotal(order);
  return total > calculateOrderTotal(max) ? order : max;
}, orders[0]);

// ---------- 8. Search Function (optional chaining) ----------
function findOrderByCustomer(name) {
  return (
    orders.find(
      (order) => order.customer?.toLowerCase() === name?.toLowerCase()
    ) || null
  );
}

// ---------- 9. Unique Products (Set + Array methods) ----------
const uniqueProducts = [
  ...new Set(orders.flatMap((order) => order.items.map((i) => i.product))),
];

// ---------- 10. Destructuring, Spread, Rest ----------
const { name: displayName, location: displayLocation, contact } = coffeeShop;

function buildSummary({ staff, ...rest }) {
  // rest operator
  return {
    ...rest, // spread operator
    staffCount: staff.length,
  };
}

// ---------- 11. Strings & JSON ----------
function stringifyOrder(order) {
  const { id, customer, paid } = order;
  return JSON.stringify({ id, customer, paid });
}

// ---------- 12. Report Generation ----------
function generateReport() {
  console.log("=".repeat(55));
  console.log(`   ${displayName.toUpperCase()} – DAILY REPORT`);
  console.log("=".repeat(55));
  console.log(`Location : ${displayLocation}`);
  console.log(`Contact  : ${contact?.phone} | ${contact?.email}`);
  console.log(`Hours    : ${coffeeShop.openingHours.open} – ${coffeeShop.openingHours.close}`);
  console.log("-".repeat(55));

  // Per-order breakdown
  console.log("ORDER BREAKDOWN:");
  orders.forEach((order) => {
    const subtotal = calculateOrderSubtotal(order);
    const tax = calculateTax(subtotal);
    const total = subtotal + tax;
    const status = order.paid ? "PAID" : "PENDING";
    console.log(
      `#${order.id} ${order.customer.padEnd(10)} | Sub: ${formatMoney(
        subtotal
      )} | Tax: ${formatMoney(tax)} | Total: ${formatMoney(total)} | ${status}`
    );
    console.log(`     JSON → ${stringifyOrder(order)}`);
  });

  console.log("-".repeat(55));
  console.log(`Revenue Collected   : ${formatMoney(totalRevenue)}`);
  console.log(`Outstanding Payments: ${formatMoney(outstandingPayments)}`);
  console.log(
    `Most Expensive Order: #${mostExpensiveOrder.id} (${mostExpensiveOrder.customer}) – ${formatMoney(
      calculateOrderTotal(mostExpensiveOrder)
    )}`
  );
  console.log("-".repeat(55));
  console.log(`Unique Products (${uniqueProducts.length}): ${uniqueProducts.join(", ")}`);
  console.log("-".repeat(55));

  // Search demo
  const searchName = "Selam";
  const found = findOrderByCustomer(searchName);
  console.log(
    `Search "${searchName}" → ${
      found ? `Order #${found.id}, total ${formatMoney(calculateOrderTotal(found))}` : "Not found"
    }`
  );

  // Summary object using destructuring + spread + rest
  const summary = buildSummary(coffeeShop);
  console.log("-".repeat(55));
  console.log("SHOP SUMMARY OBJECT:");
  console.log(JSON.stringify(summary, null, 2));
  console.log("=".repeat(55));
}

// ---------- 13. Run Program ----------
generateReport();
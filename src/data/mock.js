export const stats = {
  todayOrders: 25,
  totalRevenue: 628.40,
  pending: 5,
  completed: 20
};

export const orders = [
  { id: 269843, platform: 'Zomato', platformKey: 'zomato', customer: 'Richard Howell', phone: '555-123-4587', items: '2x Margherita, 1x Pepsi', amount: 18.00, status: 'Pending', date: '2025-10-20' },
  { id: 259436, platform: 'Swiggy', platformKey: 'swiggy', customer: 'Maria Gonzales', phone: '555-987-7890', items: '1x Veg Biryani', amount: 12.50, status: 'Processing', date: '2025-10-19' },
  { id: 259177, platform: 'Own', platformKey: 'own', customer: 'Jess Patel', phone: '555-901-2345', items: '1x Pasta Alfredo, 2x Water', amount: 22.75, status: 'Processing', date: '2025-10-18' },
  { id: 259105, platform: 'Own', platformKey: 'own', customer: 'Jess Patel', phone: '555-901-2345', items: '3x Paneer Tikka', amount: 19.50, status: 'Pending', date: '2025-10-17' },
  { id: 258917, platform: 'Zomato', platformKey: 'zomato', customer: 'Jess Patel', phone: '555-901-2345', items: '1x Chicken Biryani, 1x Pepsi', amount: 10.00, status: 'Cancelled', date: '2025-10-16' }
];

export const products = [
  {
    id: 1,
    name: "Paneer Tikka",
    price: 180,
    stock: 20,
    category: "Starter"
  },
  {
    id: 2,
    name: "Chicken Biryani",
    price: 250,
    stock: 15,
    category: "Main Course"
  },
  {
    id: 3,
    name: "Veg Biryani",
    price: 200,
    stock: 18,
    category: "Main Course"
  },
  {
    id: 4,
    name: "Masala Dosa",
    price: 120,
    stock: 25,
    category: "South Indian"
  }
];

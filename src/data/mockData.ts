export const kpiData = {
  totalSales: { value: "₹9,965,040.00", trend: "+12.5%", isPositive: true },
  revenue: { value: "₹6,738,440.00", trend: "+8.2%", isPositive: true },
  orders: { value: "1,245", trend: "-2.4%", isPositive: false },
  pendingCredits: { value: "₹996,000.00", trend: "+4.1%", isPositive: false },
  returningCustomers: { value: "48%", trend: "+1.2%", isPositive: true },
  monthlyGrowth: { value: "18.4%", trend: "+2.1%", isPositive: true },
};

export const salesData = [
  { name: "Mon", sales: 320000, revenue: 192000 },
  { name: "Tue", sales: 240000, revenue: 111840 },
  { name: "Wed", sales: 160000, revenue: 784000 },
  { name: "Thu", sales: 222400, revenue: 312640 },
  { name: "Fri", sales: 151200, revenue: 384000 },
  { name: "Sat", sales: 191200, revenue: 304000 },
  { name: "Sun", sales: 279200, revenue: 344000 },
];

export const paymentMethods = [
  { name: "Credit Card", value: 400 },
  { name: "PayPal", value: 300 },
  { name: "Crypto", value: 300 },
  { name: "Bank Transfer", value: 200 },
];

export const topProducts = [
  {
    id: "PROD-001",
    name: "MacBook Pro M3 Max",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop",
    unitsSold: 245,
    revenue: "₹6,860,000",
    stockStatus: "In Stock",
    stockValue: 85,
  },
  {
    id: "PROD-002",
    name: "Sony WH-1000XM5",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop",
    unitsSold: 412,
    revenue: "₹13,151,040",
    stockStatus: "Low Stock",
    stockValue: 15,
  },
  {
    id: "PROD-003",
    name: "iPhone 15 Pro",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop",
    unitsSold: 856,
    revenue: "₹68,411,520",
    stockStatus: "In Stock",
    stockValue: 60,
  },
  {
    id: "PROD-004",
    name: "LG UltraGear OLED",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&h=100&fit=crop",
    unitsSold: 120,
    revenue: "₹9,590,400",
    stockStatus: "Out of Stock",
    stockValue: 0,
  },
];

export const customerCredits = [
  { id: "CUST-8472", name: "Acme Corp", amount: "₹340,000", status: "Overdue", dueDate: "2026-05-01", risk: "High" },
  { id: "CUST-9123", name: "Global Tech", amount: "₹144,000", status: "Pending", dueDate: "2026-05-15", risk: "Low" },
  { id: "CUST-2231", name: "Startup Inc", amount: "₹520,000", status: "Pending", dueDate: "2026-05-12", risk: "Medium" },
  { id: "CUST-4412", name: "Local Shop", amount: "₹72,000", status: "Paid", dueDate: "2026-04-28", risk: "Low" },
];

export const activityFeed = [
  { id: 1, type: "order", message: "New order #8921 placed by John Doe", time: "5 mins ago" },
  { id: 2, type: "payment", message: "Payment of ₹96,000 received from Acme Corp", time: "1 hour ago" },
  { id: 3, type: "alert", message: "Credit overdue for Customer CUST-8472", time: "3 hours ago" },
  { id: 4, type: "stock", message: "LG UltraGear OLED is out of stock", time: "5 hours ago" },
  { id: 5, type: "order", message: "New order #8920 placed by Jane Smith", time: "Yesterday" },
];

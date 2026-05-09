import express from "express";
import cors from "cors";
import { kpiData, salesData, paymentMethods, topProducts, customerCredits, activityFeed } from "./data/mockData";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/kpi", (req, res) => {
  res.json(kpiData);
});

app.get("/api/sales", (req, res) => {
  res.json({ salesData, paymentMethods });
});

app.get("/api/products", (req, res) => {
  let products = [...topProducts];
  const { search, sortBy, sortOrder } = req.query;

  // Search
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q));
  }

  // Sort
  if (sortBy && typeof sortBy === 'string') {
    products.sort((a, b) => {
      const aRaw = a[sortBy as keyof typeof a];
      const bRaw = b[sortBy as keyof typeof b];

      let aVal: any = aRaw;
      let bVal: any = bRaw;

      // Handle currency strings like "₹6,860,000" by parsing them into numbers
      if (typeof aRaw === 'string' && aRaw.startsWith('₹')) {
        aVal = parseFloat(aRaw.replace(/[^0-9.-]+/g,""));
        bVal = parseFloat((bRaw as string).replace(/[^0-9.-]+/g,""));
      }

      if (aVal < bVal) return sortOrder === 'desc' ? 1 : -1;
      if (aVal > bVal) return sortOrder === 'desc' ? -1 : 1;
      return 0;
    });
  }

  res.json(products);
});

app.get("/api/customers", (req, res) => {
  let customers = [...customerCredits];
  const { search, status, sortBy, sortOrder } = req.query;

  // Search
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    customers = customers.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.id.toLowerCase().includes(q)
    );
  }

  // Filter by Status
  if (status && typeof status === 'string' && status !== 'All') {
    customers = customers.filter(c => c.status === status);
  }

  // Sort
  if (sortBy && typeof sortBy === 'string') {
    customers.sort((a, b) => {
      const aRaw = a[sortBy as keyof typeof a];
      const bRaw = b[sortBy as keyof typeof b];

      let aVal: any = aRaw;
      let bVal: any = bRaw;

      // Handle currency strings like "₹340,000"
      if (typeof aRaw === 'string' && aRaw.startsWith('₹')) {
        aVal = parseFloat(aRaw.replace(/[^0-9.-]+/g,""));
        bVal = parseFloat((bRaw as string).replace(/[^0-9.-]+/g,""));
      }
      
      // Handle Date strings like "2026-05-01"
      if (sortBy === 'dueDate') {
        aVal = new Date(aRaw as string).getTime();
        bVal = new Date(bRaw as string).getTime();
      }

      if (aVal < bVal) return sortOrder === 'desc' ? 1 : -1;
      if (aVal > bVal) return sortOrder === 'desc' ? -1 : 1;
      return 0;
    });
  }

  res.json(customers);
});

app.get("/api/activity", (req, res) => {
  res.json(activityFeed);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

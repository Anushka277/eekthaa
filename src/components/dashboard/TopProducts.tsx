import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { MoreHorizontal, Search, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "../../lib/utils";

type Product = {
  id: string;
  name: string;
  image: string;
  unitsSold: number;
  revenue: string;
  stockStatus: string;
  stockValue: number;
};

export function TopProducts({ className }: { className?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<string>("revenue");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          search,
          sortBy,
          sortOrder
        });
        const res = await fetch(`http://localhost:3001/api/products?${queryParams}`);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    
    // Simple debounce
    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
  }, [search, sortBy, sortOrder]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };

  const getSortIcon = (column: string) => {
    if (sortBy !== column) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" />;
    return sortOrder === "asc" ? <ArrowUp className="w-3 h-3 ml-1 text-primary" /> : <ArrowDown className="w-3 h-3 ml-1 text-primary" />;
  };

  return (
    <Card className={cn("col-span-1 lg:col-span-2 flex flex-col h-full", className)}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 gap-4">
        <CardTitle>Top Products</CardTitle>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-9 pr-4 rounded-md bg-secondary border-none text-sm focus:outline-none focus:ring-1 focus:ring-primary w-[200px]"
            />
          </div>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 rounded-t-md">
              <tr>
                <th className="px-4 py-3 rounded-tl-md cursor-pointer hover:bg-secondary/80 transition-colors" onClick={() => handleSort('name')}>
                  <div className="flex items-center">Product {getSortIcon('name')}</div>
                </th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 cursor-pointer hover:bg-secondary/80 transition-colors" onClick={() => handleSort('unitsSold')}>
                  <div className="flex items-center">Units Sold {getSortIcon('unitsSold')}</div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-secondary/80 transition-colors" onClick={() => handleSort('revenue')}>
                  <div className="flex items-center">Revenue {getSortIcon('revenue')}</div>
                </th>
                <th className="px-4 py-3 rounded-tr-md"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Loading...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">No products found.</td>
                </tr>
              ) : (
                products.map((product, idx) => (
                  <motion.tr 
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-10 h-10 rounded-md object-cover border border-border"
                      />
                      <div className="font-medium">{product.name}</div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={
                        product.stockStatus === "In Stock" ? "success" : 
                        product.stockStatus === "Low Stock" ? "warning" : "destructive"
                      }>
                        {product.stockStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span>{product.unitsSold}</span>
                        <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full bg-primary", 
                              product.stockStatus === "Out of Stock" && "bg-destructive",
                              product.stockStatus === "Low Stock" && "bg-yellow-500"
                            )} 
                            style={{ width: `${Math.max(product.stockValue, 5)}%` }} 
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium">{product.revenue}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

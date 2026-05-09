import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, AlertTriangle, Filter } from "lucide-react";
import { cn } from "../../lib/utils";

type Customer = {
  id: string;
  name: string;
  amount: string;
  status: string;
  dueDate: string;
  risk: string;
};

export function CustomerCredit({ className }: { className?: string }) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState<string>("dueDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          search,
          status,
          sortBy,
          sortOrder
        });
        const res = await fetch(`http://localhost:3001/api/customers?${queryParams}`);
        const data = await res.json();
        setCustomers(data);
      } catch (error) {
        console.error("Failed to fetch customers:", error);
      } finally {
        setLoading(false);
      }
    };
    
    const timeout = setTimeout(fetchCustomers, 300);
    return () => clearTimeout(timeout);
  }, [search, status, sortBy, sortOrder]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const getSortIcon = (column: string) => {
    if (sortBy !== column) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" />;
    return sortOrder === "asc" ? <ArrowUp className="w-3 h-3 ml-1 text-primary" /> : <ArrowDown className="w-3 h-3 ml-1 text-primary" />;
  };

  return (
    <Card className={cn("col-span-1 lg:col-span-2 flex flex-col h-full", className)}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 gap-4">
        <CardTitle>Customer Credit</CardTitle>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-9 pr-4 rounded-md bg-secondary border-none text-sm focus:outline-none focus:ring-1 focus:ring-primary w-[160px]"
            />
          </div>
          
          <div className="relative group">
            <div className="flex items-center gap-2 h-8 px-3 rounded-md bg-secondary text-sm border border-transparent cursor-pointer hover:border-border">
              <Filter className="w-4 h-4" /> {status}
            </div>
            <div className="absolute right-0 top-full mt-1 w-32 bg-popover border border-border rounded-md shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 p-1">
              {['All', 'Pending', 'Paid', 'Overdue'].map(s => (
                <div 
                  key={s} 
                  className={cn("px-2 py-1 text-sm rounded hover:bg-secondary cursor-pointer", status === s && "bg-secondary font-medium")}
                  onClick={() => setStatus(s)}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 rounded-t-md">
              <tr>
                <th className="px-4 py-3 rounded-tl-md">Customer</th>
                <th className="px-4 py-3 cursor-pointer hover:bg-secondary/80 transition-colors" onClick={() => handleSort('amount')}>
                  <div className="flex items-center">Amount {getSortIcon('amount')}</div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-secondary/80 transition-colors" onClick={() => handleSort('dueDate')}>
                  <div className="flex items-center">Due Date {getSortIcon('dueDate')}</div>
                </th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-tr-md">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Loading...</td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">No customers found.</td>
                </tr>
              ) : (
                customers.map((credit, idx) => (
                  <motion.tr 
                    key={credit.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium">{credit.name}</div>
                      <div className="text-xs text-muted-foreground">{credit.id}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold">{credit.amount}</td>
                    <td className="px-4 py-3">{credit.dueDate}</td>
                    <td className="px-4 py-3">
                      <Badge variant={
                        credit.status === "Paid" ? "success" : 
                        credit.status === "Overdue" ? "destructive" : "warning"
                      }>
                        {credit.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {credit.risk === "High" && <AlertTriangle className="w-4 h-4 text-destructive" />}
                        <span className={
                          credit.risk === "High" ? "text-destructive font-medium" : 
                          credit.risk === "Medium" ? "text-yellow-600 dark:text-yellow-400 font-medium" : "text-green-600 dark:text-green-400"
                        }>
                          {credit.risk}
                        </span>
                      </div>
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

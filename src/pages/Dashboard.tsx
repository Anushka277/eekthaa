import { KPIGrid } from "../components/dashboard/KPIGrid";
import { SalesAnalytics } from "../components/dashboard/SalesAnalytics";
import { TopProducts } from "../components/dashboard/TopProducts";
import { CustomerCredit } from "../components/dashboard/CustomerCredit";
import { ActivityFeed } from "../components/dashboard/ActivityFeed";
import { motion } from "framer-motion";
import { Download, Sparkles } from "lucide-react";
import { Button } from "../components/ui/Button";

export function Dashboard() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your store today.</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="hidden sm:flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20 shadow-sm">
            <Sparkles className="w-4 h-4" />
            AI Insight: Sales increased by 18% this week
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export
          </Button>
        </motion.div>
      </div>

      <KPIGrid />
      <SalesAnalytics />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TopProducts />
        <ActivityFeed />
        <CustomerCredit />
      </div>
    </>
  );
}

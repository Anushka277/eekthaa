import { TopProducts as TopProductsTable } from "../components/dashboard/TopProducts";
import { motion } from "framer-motion";

export function Products() {
  return (
    <>
      <div className="mb-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold tracking-tight">Products Management</h1>
          <p className="text-muted-foreground">Manage your inventory, view performance, and restock items.</p>
        </motion.div>
      </div>

      <div className="flex-1">
        <TopProductsTable className="h-auto" />
      </div>
    </>
  );
}

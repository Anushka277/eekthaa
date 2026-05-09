import { ActivityFeed as ActivityFeedTable } from "../components/dashboard/ActivityFeed";
import { motion } from "framer-motion";

export function Transactions() {
  return (
    <>
      <div className="mb-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold tracking-tight">Transactions & Activity</h1>
          <p className="text-muted-foreground">Monitor real-time payments, orders, and stock updates.</p>
        </motion.div>
      </div>

      <div className="flex-1 max-w-4xl">
        <ActivityFeedTable className="h-auto" />
      </div>
    </>
  );
}

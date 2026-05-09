import { CustomerCredit as CustomerCreditTable } from "../components/dashboard/CustomerCredit";
import { motion } from "framer-motion";

export function Customers() {
  return (
    <>
      <div className="mb-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold tracking-tight">Customer Database</h1>
          <p className="text-muted-foreground">View customer credits, outstanding balances, and risk assessments.</p>
        </motion.div>
      </div>

      <div className="flex-1">
        <CustomerCreditTable className="h-auto" />
      </div>
    </>
  );
}

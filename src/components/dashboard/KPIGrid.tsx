import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, IndianRupee, ShoppingBag, Users, CreditCard, Activity } from "lucide-react";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { Card, CardContent } from "../ui/Card";
import { cn } from "../../lib/utils";

const sparklineDataPos = [
  { value: 10 }, { value: 20 }, { value: 15 }, { value: 25 }, { value: 22 }, { value: 30 }, { value: 40 }
];

const sparklineDataNeg = [
  { value: 40 }, { value: 30 }, { value: 35 }, { value: 25 }, { value: 28 }, { value: 20 }, { value: 15 }
];

const cards = [
  { title: "Total Sales", key: "totalSales", icon: IndianRupee, color: "text-blue-500", bg: "bg-blue-500/10" },
  { title: "Revenue", key: "revenue", icon: Activity, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { title: "Orders", key: "orders", icon: ShoppingBag, color: "text-purple-500", bg: "bg-purple-500/10" },
  { title: "Pending Credits", key: "pendingCredits", icon: CreditCard, color: "text-orange-500", bg: "bg-orange-500/10" },
  { title: "Returning Customers", key: "returningCustomers", icon: Users, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { title: "Monthly Growth", key: "monthlyGrowth", icon: TrendingUp, color: "text-rose-500", bg: "bg-rose-500/10" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function KPIGrid() {
  const [kpiData, setKpiData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/kpi")
      .then(res => res.json())
      .then(data => setKpiData(data))
      .catch(err => console.error("Error fetching KPI data", err));
  }, []);

  if (!kpiData) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[1,2,3,4,5,6].map(i => (
          <Card key={i} className="h-[120px] animate-pulse bg-secondary/50" />
        ))}
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
    >
      {cards.map((card) => {
        const data = kpiData[card.key as keyof typeof kpiData];
        const sparklineData = data.isPositive ? sparklineDataPos : sparklineDataNeg;
        const trendColor = data.isPositive ? "text-emerald-500" : "text-destructive";

        return (
          <motion.div key={card.key} variants={itemVariants}>
            <Card className="relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{card.title}</p>
                    <h3 className="text-2xl font-bold tracking-tight">{data.value}</h3>
                  </div>
                  <div className={cn("p-2 rounded-lg", card.bg)}>
                    <card.icon className={cn("w-5 h-5", card.color)} />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className={cn("flex items-center text-sm font-medium", trendColor)}>
                    {data.isPositive ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {data.trend}
                  </div>
                  
                  <div className="h-10 w-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparklineData}>
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke={data.isPositive ? "#10b981" : "#ef4444"} 
                          strokeWidth={2} 
                          dot={false}
                          isAnimationActive={true}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

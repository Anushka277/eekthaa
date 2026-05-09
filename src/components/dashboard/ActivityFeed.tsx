import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { ShoppingCart, IndianRupee, AlertCircle, Package } from "lucide-react";
import { cn } from "../../lib/utils";

export function ActivityFeed({ className }: { className?: string }) {
  const [activityFeed, setActivityFeed] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/activity")
      .then(res => res.json())
      .then(data => setActivityFeed(data))
      .catch(err => console.error("Error fetching activity data", err));
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case "order": return <ShoppingCart className="w-4 h-4 text-blue-500" />;
      case "payment": return <IndianRupee className="w-4 h-4 text-emerald-500" />;
      case "alert": return <AlertCircle className="w-4 h-4 text-destructive" />;
      case "stock": return <Package className="w-4 h-4 text-yellow-500" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getBg = (type: string) => {
    switch(type) {
      case "order": return "bg-blue-500/10";
      case "payment": return "bg-emerald-500/10";
      case "alert": return "bg-destructive/10";
      case "stock": return "bg-yellow-500/10";
      default: return "bg-secondary";
    }
  };

  return (
    <Card className={cn("col-span-1 lg:col-span-1", className)}>
      <CardHeader>
        <CardTitle>Activity Feed</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {activityFeed.length === 0 ? (
            <div className="animate-pulse bg-secondary/50 h-24 rounded-md w-full" />
          ) : (
            activityFeed.map((activity, idx) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="relative flex items-start gap-4 mb-6"
              >
                <div className="absolute left-[-24px] top-1 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-background border border-border shadow-sm">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center", getBg(activity.type))}>
                    {getIcon(activity.type)}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">{activity.message}</p>
                  <time className="text-xs text-muted-foreground">{activity.time}</time>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

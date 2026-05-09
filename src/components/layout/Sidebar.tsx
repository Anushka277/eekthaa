import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  ChevronLeft
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: ShoppingCart, label: "Products", path: "/products" },
  { icon: Users, label: "Customers", path: "/customers" },
  { icon: CreditCard, label: "Transactions", path: "/transactions" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "glass border-r border-border fixed left-0 top-0 h-screen z-40 transition-all duration-300 flex flex-col",
        isOpen ? "w-64" : "w-20 sm:w-20 w-0 -translate-x-full sm:translate-x-0"
      )}
    >
      <div className="flex items-center justify-between p-4 h-16 border-b border-border/50">
        <div className={cn("flex items-center gap-2 overflow-hidden", !isOpen && "hidden")}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
            M
          </div>
          <span className="font-bold text-lg whitespace-nowrap">MerchantPay</span>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsOpen(!isOpen)}
          className={cn("hidden sm:flex", !isOpen && "mx-auto")}
        >
          {isOpen ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      <div className="flex-1 py-6 px-3 flex flex-col gap-2 overflow-y-auto">
        {navItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={idx} to={item.path} className="w-full">
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  !isOpen && "justify-center px-2"
                )}
              >
                <item.icon className={cn("w-5 h-5", isOpen && "mr-3")} />
                {isOpen && <span>{item.label}</span>}
              </Button>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border/50">
        <Button variant="ghost" className={cn("w-full text-destructive hover:text-destructive hover:bg-destructive/10 justify-start", !isOpen && "justify-center px-2")}>
          <LogOut className={cn("w-5 h-5", isOpen && "mr-3")} />
          {isOpen && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  );
}

export const menuItems = [
  { icon: "🏠", label: "Dashboard"  },
  { icon: "📊", label: "Analytics"  },
  { icon: "👥", label: "Users"      },
  { icon: "📚", label: "Subjects"   },
  { icon: "📦", label: "Products"   },
  { icon: "🛒", label: "Orders"     },
  { icon: "📋", label: "Reports"    },
  { icon: "⚙️", label: "Settings"   },
];

export const stats = [
  { title: "Total Revenue", value: "$84,254", change: "+12.5%", up: true,  icon: "◈", color: "var(--accent-1)" },
  { title: "Active Users",  value: "12,890",  change: "+8.2%",  up: true,  icon: "◇", color: "var(--accent-2)" },
  { title: "New Orders",    value: "3,421",   change: "-2.4%",  up: false, icon: "⬟", color: "var(--accent-3)" },
  { title: "Conversion",    value: "4.67%",   change: "+1.1%",  up: true,  icon: "◆", color: "var(--accent-4)" },
];

export const recentOrders = [
  { id: "#ORD-8821", customer: "Aria Nakamura",  product: "Diamond Pro Plan",   amount: "$299", status: "Completed"  },
  { id: "#ORD-8820", customer: "Lucas Ferreira", product: "Analytics Suite",    amount: "$149", status: "Pending"    },
  { id: "#ORD-8819", customer: "Mira Okonkwo",   product: "Starter Pack",       amount: "$49",  status: "Completed"  },
  { id: "#ORD-8818", customer: "Ethan Bryce",    product: "Enterprise License", amount: "$999", status: "Processing" },
  { id: "#ORD-8817", customer: "Sofia Alvarez",  product: "Diamond Pro Plan",   amount: "$299", status: "Completed"  },
];

export const topProducts = [
  { name: "Diamond Pro Plan",   sales: 84, pct: 84 },
  { name: "Enterprise License", sales: 61, pct: 61 },
  { name: "Analytics Suite",    sales: 47, pct: 47 },
  { name: "Starter Pack",       sales: 35, pct: 35 },
];

export const weekData = [65, 78, 55, 90, 72, 88, 95];
export const days     = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
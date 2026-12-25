export type ChartType = "bar" | "line" | "pie";

export type MonthlySales = {
  month: string;
  sales: number;
  orders: number;
  profit: number;
};

export type CategorySales = {
  category: string;
  sales: number;
};

export type SalesDashboardData = {
  year: number;
  totalSales: number;
  totalOrders: number;
  totalProfit: number;
  averageOrderValue: number;
  growthRate: number | null;
  monthlySales: MonthlySales[];
  categorySales: CategorySales[];
};

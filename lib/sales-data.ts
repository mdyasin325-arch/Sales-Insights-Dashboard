import type { SalesDashboardData } from "@/types/sales";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Synthetic demonstration values, not actual reported company revenue.
const annualMonthlySales: Record<number, number[]> = {
  2022: [26400, 29100, 31400, 28700, 34200, 36800, 35400, 39200, 36100, 41700, 45600, 52800],
  2023: [30200, 32600, 35100, 33800, 37400, 40900, 39800, 43600, 42100, 46800, 51700, 58400],
  2024: [34800, 36500, 40200, 38900, 42800, 46100, 44900, 48700, 47200, 52600, 57900, 64600],
};

export function getSalesData(year: number): SalesDashboardData | null {
  const monthlyValues = annualMonthlySales[year];
  if (!monthlyValues) return null;

  const monthlySales = monthlyValues.map((sales, index) => {
    const orders = Math.round(sales / (142 + (index % 4) * 7));
    return {
      month: months[index],
      sales,
      orders,
      profit: Math.round(sales * (0.17 + (index % 3) * 0.012)),
    };
  });

  const totalSales = monthlySales.reduce((sum, item) => sum + item.sales, 0);
  const totalOrders = monthlySales.reduce((sum, item) => sum + item.orders, 0);
  const totalProfit = monthlySales.reduce((sum, item) => sum + item.profit, 0);
  const previousYearValues = annualMonthlySales[year - 1];
  const previousYearTotal = previousYearValues?.reduce((sum, value) => sum + value, 0);
  const growthRate = previousYearTotal
    ? ((totalSales - previousYearTotal) / previousYearTotal) * 100
    : null;

  const categoryShares = [
    { category: "Technology", share: 0.42 },
    { category: "Office supplies", share: 0.34 },
    { category: "Furniture", share: 0.24 },
  ];
  const categorySales = categoryShares.map(({ category, share }) => ({
    category,
    sales: Math.round(totalSales * share),
  }));

  return {
    year,
    totalSales,
    totalOrders,
    totalProfit,
    averageOrderValue: totalSales / totalOrders,
    growthRate,
    monthlySales,
    categorySales,
  };
}

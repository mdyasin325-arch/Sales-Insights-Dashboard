# Northstar — Sales Insights Dashboard

A responsive yearly sales dashboard built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**. It demonstrates atomic component composition, an API route, year selection, a custom sales threshold, and interactive chart types.

## Features

- **Year selector:** switch between 2022, 2023, and 2024.
- **KPI cards:** total sales, total orders, average order value, and total profit.
- **Interactive charts:** switch between bar, line, and pie visualizations.
- **Custom threshold:** filter monthly/category chart values using a minimum USD sales amount.
- **API route:** the UI fetches year-specific JSON from `/api/sales?year=2024`.
- **Responsive layout:** desktop sidebar and mobile-friendly dashboard layout.
- **Print/export view:** use the Export view button to print or save the dashboard as PDF from the browser.

## Tech stack

- Next.js `15.5.31`
- React `19.1.1`
- TypeScript `5.8`
- Tailwind CSS `3.4`
- Recharts `2.15`
- Lucide React icons

## Atomic structure

```text
components/
├── atoms/          # Button, Input, Pill
├── molecules/      # KPI card
├── organisms/      # Chart switcher, chart, monthly breakdown
└── templates/      # Dashboard composition and page-level state
app/
├── api/sales/      # JSON Route Handler
├── dashboard/      # Dashboard page
└── ...             # Root layout and redirect
lib/                # Demo data and formatting helpers
types/              # Shared TypeScript types
```

The dashboard page stays intentionally lightweight: it mounts the dashboard template, while reusable UI and data-fetching behavior live in separate components.

## Dataset and data notes

The layout and retail-sales categories are inspired by Kaggle's **[Sample Superstore dataset by Vivek468](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)**. Public references describe that dataset as a US retail order dataset covering **2014–2017**. The task asks for 2022, 2023, and 2024, so the numbers in this project are **synthetic demonstration data** generated for those requested years. They are not actual Kaggle observations, audited company results, or real-world revenue.

To use the original Kaggle records instead, download the dataset under its Kaggle terms, normalize its `Order Date`, `Sales`, `Profit`, and `Category` fields, then replace `lib/sales-data.ts` with aggregation logic for the years available in the CSV. The cited Kaggle dataset does not itself provide 2022–2024 records.

## Getting started

### Requirements

- Node.js 20.9+ (Node.js 22 recommended)
- npm 10+

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/dashboard`.

### Production build

```bash
npm run build
npm run start
```

## API

`GET /api/sales?year=2024`

Supported years: `2022`, `2023`, and `2024`. The API returns the selected year's totals, monthly sales, and category sales, calculated from `lib/sales-data.ts`.

## Replace the demo API with live data

1. Add the provider URL and credentials to environment variables (never commit secrets).
2. Fetch the upstream service from `app/api/sales/route.ts`.
3. Validate and map its response to `SalesDashboardData` in `types/sales.ts`.
4. Keep the API key on the server; do not expose it in client-side code.

An `.env.example` file is included as a placeholder.

## Project scripts

- `npm run dev` — local development
- `npm run build` — production compilation
- `npm run start` — serve the production build
- `npm run lint` — lint the codebase

## Notes

- Currency is currently formatted in USD to match the US retail Superstore reference data.
- KPI totals always reflect the full selected year; the threshold only filters chart data.
- The pie chart shows category sales, while bar and line charts show monthly sales.

## GitHub repository

Published at [mdyasin325-arch/Sales-Insights-Dashboard](https://github.com/mdyasin325-arch/Sales-Insights-Dashboard).

Clone and run locally:

```bash
git clone https://github.com/mdyasin325-arch/Sales-Insights-Dashboard.git
cd Sales-Insights-Dashboard
npm install
npm run dev
```

Do not commit `.env` files or API secrets.

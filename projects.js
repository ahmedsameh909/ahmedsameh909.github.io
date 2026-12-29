'use strict';

// Gallery entries contain a file stem, title and optional explanation.
// Each section points to the first image in that part of the gallery.
const projects = [
  {
    id: "lens",
    group: "odoo",
    featured: true,
    title: "Lens Dashboard",
    summary: "Build charts from Odoo records, compare teams and open the orders behind a sales total.",
    detail: "Choose a data source or describe a chart in plain English. A local assistant suggests a chart, and the editor previews it using the records you can access. Lens Pro adds team comparisons, automatic refresh and Excel exports.",
    tags: ["Odoo 17–20", "Python", "OWL", "TF-IDF"],
    url: "https://github.com/ahmedsameh909/Lens-DashBoard",
    label: "Free version on GitHub",
    store: "https://apps.odoo.com/apps/modules/lens_dashboard_pro",
    storeLabel: "Lens Pro on Odoo Apps",
    video: "https://www.youtube.com/watch?v=3j1Hk9PiqKQ",
    sections: {"Lens Pro": 0, "Free version": 5},
    tint: "#b1abf3",
    gallery: [
      ["lens-pro-dashboard", "Lens Pro · Monthly sales by team", "Compare sales teams and see which customers and products account for the most revenue."],
      ["lens-pro-editor", "Lens Pro · Sales chart editor", "Group orders by month and stack the sales teams in a single column for each month."],
      ["lens-pro-operations", "Lens Pro · Service operations", "Review hours worked, tasks by stage and staffing across departments."],
      ["lens-pro-comparison", "Lens Pro · Field and workshop hours", "Choose service visits as the data source and compare the hours logged by each team."],
      ["lens-pro-workbook", "Lens Pro · Excel export", "The exported workbook pairs the monthly totals with a chart of team hours."],
      ["lens-dashboard", "Sales performance and top products"],
      ["sources-en", "Finding an Odoo data source"],
      ["fields-en", "Sales order fields and data types"],
      ["lens-editor", "Building a chart with a live preview"],
      ["lens-mobile", "Sales dashboard on mobile"]
    ]
  },
  {
    id: "expiry",
    group: "odoo",
    featured: true,
    title: "Smart Expiry Management",
    summary: "Spot batches likely to expire unsold and review transfers between warehouses before stock goes to waste.",
    detail: "The module compares available batches with recent deliveries and returns to estimate unsold units and their cost. Planners can review holds, transfers and markdowns. Managers approve each proposal before reserving the exact lot in Odoo. A markdown review leaves checkout prices unchanged.",
    tags: ["Odoo 17–20", "Inventory", "Python", "OWL"],
    url: "mailto:Ahmedsameh90908@gmail.com?subject=Smart%20Expiry%20Management%20demo",
    label: "Request a demo",
    store: "https://apps.odoo.com/apps/modules/smart_expiry_management",
    storeLabel: "Odoo Apps Store",
    video: "https://www.youtube.com/watch?v=iMFY4QxFikE",
    tint: "#91d7c5",
    gallery: [
      ["overview", "Stock expiry review with demo inventory"],
      ["lot", "Comparing the same batch at two branches"],
      ["forecast", "Demand and remaining units by lot"],
      ["reserve", "Reviewing a transfer decision"],
      ["markdown", "Markdown review"],
      ["mobile", "Expiry review on mobile"]
    ]
  },
  {
    id: "pulse",
    group: "odoo",
    featured: true,
    title: "EnterprisePulse AI",
    summary: "Trace revenue, profit and stock levels from a warehouse dashboard down to individual order lines.",
    detail: "Our Odoo 18 graduation project uses 20 PostgreSQL views to organize retail data for demand forecasting and stockout analysis. The demo covers 6,000 products and 21,600 orders over 90 days. Follow SKU HM-00751 from the product record to the original order, or inspect how point-of-sale data is mapped and checked.",
    status: "Graduation project in development",
    tags: ["Odoo 18", "PostgreSQL", "OWL", "Python"],
    url: "https://github.com/ahmedsameh909/enterprise-pulse-ai-odoo",
    sections: {"Dashboard": 0, "Sales": 8, "Order details": 12, "Customers": 18, "Stock & supply": 20, "Data sources": 30, "Mobile": 35},
    tint: "#b7a2ee",
    gallery: [
      ["pulse-01-overview", "Business overview", "The cards summarize revenue, orders, gross profit and average order value. The chart compares consecutive periods, and the ring shows the share of orders by channel."],
      ["pulse-02-full-overview", "Full dashboard", "The dashboard brings together sales trends, leading products, inventory health, purchasing and fulfillment for the selected warehouse."],
      ["pulse-03-kpis", "Sales KPIs", "Each card shows the change from the preceding period. The second row lists units sold, discounts, cost of sales, gross margin and returned units."],
      ["pulse-04-date-filter", "Warehouse and date filters", "Select a warehouse and choose Custom dates. Set the start and end dates, then choose Apply to update the figures."],
      ["pulse-05-profit-comparison", "Profit and channel mix", "The bars compare daily gross profit with the prior period. The ring shows each sales channel’s share of revenue."],
      ["pulse-06-product-stock", "Top products and inventory health", "Top products by revenue appear beside a breakdown of inventory availability. Open Stock details to review products that need replenishment."],
      ["pulse-07-operations", "Purchasing and fulfillment overview", "Supplier spend appears alongside counts of deliveries, late deliveries, returns and receipts."],
      ["pulse-08-report-directory", "All reports", "Search for a report to open its Odoo record list. These lists use their own filters, independent of the dashboard dates and warehouse."],
      ["pulse-09-product-sales", "Product sales", "Compare product revenue in the chart and review costs, profit, discounts and returns in the table."],
      ["pulse-10-department-sales-chart", "Revenue by department", "The chart ranks the top eight departments by revenue. Use the metric selector to compare profit or units sold."],
      ["pulse-11-all-departments", "Profit across all departments", "Select All results and Gross profit, then expand the chart to compare departments side by side."],
      ["pulse-12-daily-sales-chart", "Daily sales", "The line tracks daily revenue across the selected period."],
      ["pulse-13-product-record", "Product record", "The HM-00751 milk product form shows department, shelf life, price, cost and record provenance."],
      ["pulse-14-filter-product", "Find a product by SKU", "Enter HM-00751 in the table search to isolate one product. Open the result row to inspect the underlying sales order lines."],
      ["pulse-15-sales-lines", "Sales order lines", "The order lines for HM-00751 show quantity, unit price, discount, cost and profit for each order."],
      ["pulse-16-sale-order", "Sales order details", "Order HM-SO-021600 includes the milk line alongside the other products. Channel, delivery and source details appear below the lines."],
      ["pulse-17-daily-aggregate", "Daily product totals", "One daily record summarizes units, orders, discounts and profit for a product at a specific location."],
      ["pulse-18-store-family", "Daily sales by product family", "The record links a store, product family and date to sales, promotion and holiday information."],
      ["pulse-19-customer-segments", "Customer segments", "Compare customer counts, orders, revenue and average order value across loyalty segments. Walk-in orders are tracked separately."],
      ["pulse-20-repeat-customers-chart", "Repeat customers", "This report ranks customers who placed at least two orders during the selected period by their order count."],
      ["pulse-21-low-stock", "Low stock", "The chart ranks products by the shortfall against their reorder point. The table also shows availability, safety stock and lead time."],
      ["pulse-22-stock-snapshot", "Inventory stock snapshot", "The record shows one product at a specific location and time, including the reorder level, safety stock and data source."],
      ["pulse-23-stock-history", "Stock history", "Each date shows a recorded stock balance, separating available units from reserved units."],
      ["pulse-24-risk-profile", "Supply risk profile", "The profile links a product, supplier and location to lead time and a sample stockout risk value."],
      ["pulse-25-suppliers", "Supplier purchasing", "Compare spend, purchase orders, lead times and on-time receipts for each supplier."],
      ["pulse-26-purchase-trend-chart", "Daily purchasing", "Each bar shows confirmed purchase spend before tax, grouped by order date."],
      ["pulse-27-supply-terms", "Product sourcing terms", "Supplier terms include unit cost, minimum quantity, order multiple and delivery lead time."],
      ["pulse-28-supplier-kpis", "Monthly supplier KPIs", "The monthly record combines purchase cost, quantity, average lead time, on-time rate and defect rate."],
      ["pulse-29-fulfillment", "Fulfillment", "The carrier report shows deliveries, late arrivals and on-time delivery rates by shipping mode."],
      ["pulse-30-returned-products-chart", "Returned products", "The report groups customer returns by product using the completion date of the return transfer."],
      ["pulse-31-source-datasets", "Source datasets", "The register shows each source’s provider, format, time grain, record count and processing status."],
      ["pulse-32-field-mappings", "Field mappings", "The example maps item_code to product_id by SKU and shows transformation rules and validation status for each field."],
      ["pulse-33-quality-flags", "Data quality flags", "Sample flags identify the issue, severity, affected field and resolution status, including a return with no matching ticket."],
      ["pulse-34-weather-context", "Weather context", "A sample weather record links a location and timestamp to temperature, precipitation and wind speed."],
      ["pulse-35-load-market", "Demo market setup", "This confirmation dialog describes the full training import. Check the database and company before starting. The other screenshots use a smaller sample."],
      ["pulse-36-mobile-kpis", "Mobile KPIs", "The mobile layout places two KPI cards per row beneath the warehouse and date controls."],
      ["pulse-37-mobile-charts", "Mobile sales charts", "The mobile view stacks the sales trend above the revenue breakdown by channel."],
      ["pulse-38-mobile-departments", "Department sales on mobile", "The phone layout shows sales KPIs and the leading departments by revenue, with metric and chart controls."]
    ]
  },
  {
    id: "recruiting",
    group: "odoo",
    title: "HR Automation",
    summary: "Collect applications through an API and sync candidate status with n8n workflows.",
    detail: "The recruitment module brings external applications into Odoo and sends status changes through webhooks, so recruiters can track applicants in the same place. These dashboards use Lens with sample records in Odoo 18.",
    tags: ["Odoo 18", "n8n", "Webhooks", "REST API"],
    url: "https://github.com/ahmedsameh909/Hr_Automation",
    sections: {"Lens dashboards": 0, "Odoo screens": 4},
    cover: "recruiting-applicants",
    tint: "#9ab8e1",
    gallery: [
      ["recruiting-overview", "Recruitment overview", "Track monthly application volume and see how many candidates reached the shortlist or joined the team. · Lens on Odoo 18 · Sample data"],
      ["recruiting-roles", "Hiring plans", "Compare planned openings across departments and check which hiring requests have budget approval. · Lens on Odoo 18 · Sample data"],
      ["recruiting-profiles", "Applicant experience", "Compare experience across roles, then review language skills and preferred working arrangements. · Lens on Odoo 18 · Sample data"],
      ["recruiting-scores", "Candidate evaluation", "See how average scores vary by position, application month and hiring stage. · Lens on Odoo 18 · Sample data"],
      ["recruiting-applicants", "Applicants by hiring stage", "Odoo 18 · Sample records in the HR Automation module."],
      ["recruiting-openings", "Job requisitions and budget approvals", "Odoo 18 · Sample records in the HR Automation module."]
    ]
  },
  {
    id: "legal",
    group: "odoo",
    title: "Legal Management",
    summary: "Manage cases, hearing dates and contracts from one workspace in Odoo.",
    detail: "Automatic case numbers keep records consistent. Guided forms handle common actions, and access rules separate responsibilities across the legal team. These dashboards use Lens with sample records in Odoo 18.",
    tags: ["Odoo 18", "ORM", "QWeb"],
    url: "https://github.com/ahmedsameh909/Legal-Management",
    sections: {"Lens dashboards": 0, "Odoo screens": 4},
    cover: "legal-overview",
    tint: "#b3aadf",
    gallery: [
      ["legal-overview", "Legal operations", "Review the monthly hearing schedule alongside case status, court workload and active agreements. · Lens on Odoo 18 · Sample data"],
      ["legal-claims", "Case portfolio", "Compare the total value of claims by court, client and case status. · Lens on Odoo 18 · Sample data"],
      ["legal-hearings", "Hearing schedule", "Check upcoming hearings and compare attendance and postponements across the caseload. · Lens on Odoo 18 · Sample data"],
      ["legal-contracts", "Legal agreements", "Review contract values by start month and agreement type, including the number set to renew automatically. · Lens on Odoo 18 · Sample data"],
      ["legal-case-board", "Cases by litigation stage", "Odoo 18 · Sample records in the Legal Management module."],
      ["legal-hearing-list", "Hearing dates and courtrooms", "Odoo 18 · Sample records in the Legal Management module."],
      ["legal-contract-board", "Agreements by status", "Odoo 18 · Sample records in the Legal Management module."]
    ]
  },
  {
    id: "real-estate",
    group: "odoo",
    title: "Real Estate Rentals",
    summary: "Link properties and rental units to tenant contracts, installments and printable leases.",
    detail: "A rental contract generates its payment schedule automatically. Property managers can follow each unit through the rental cycle and print the lease as a PDF from Odoo. These dashboards use Lens with sample records in Odoo 18.",
    tags: ["Odoo", "QWeb PDF", "Python"],
    url: "https://github.com/ahmedsameh909/real_estate_addon",
    sections: {"Lens dashboards": 0, "Odoo screens": 4},
    cover: "real-estate-overview",
    tint: "#89cec7",
    gallery: [
      ["real-estate-overview", "Rental portfolio", "Compare monthly rent due with unit occupancy and lease status across the portfolio. · Lens on Odoo 18 · Sample data"],
      ["real-estate-units", "Properties and units", "Check vacancies and maintenance needs, then compare average rent across properties. · Lens on Odoo 18 · Sample data"],
      ["real-estate-leases", "Lease agreements", "Spot months with many expiring leases and compare contract values by status. · Lens on Odoo 18 · Sample data"],
      ["real-estate-payments", "Rental payments", "Separate paid, outstanding and overdue rent and identify the leases with the largest overdue balances. · Lens on Odoo 18 · Sample data"],
      ["real-estate-unit-board", "Units by occupancy and maintenance status", "Odoo 18 · Sample records in the Real Estate Rentals module."],
      ["real-estate-properties", "Buildings and owners", "Odoo 18 · Sample records in the Real Estate Rentals module."],
      ["real-estate-contract-list", "Lease dates, rent and status", "Odoo 18 · Sample records in the Real Estate Rentals module."],
      ["real-estate-installments", "Rental payment schedule", "Odoo 18 · Sample records in the Real Estate Rentals module."]
    ]
  },
  {
    id: "apis",
    group: "odoo",
    title: "Odoo REST API Integration",
    summary: "Connect external tools to Odoo records through authenticated requests and input validation.",
    detail: "The job application controller is a working example of how the API receives candidate data, checks the request and creates a record with the Odoo ORM. This demo console shows the four requests and responses from a local Odoo 18 test run with fictional applicant data.",
    tags: ["REST API", "Python", "JSON"],
    url: "https://github.com/ahmedsameh909/Hr_Automation/blob/main/controllers/job_application_api.py",
    tint: "#9b9cdd",
    gallery: [
      ["apis-step-1", "Open a requisition", "POST /api/job_requisition/create · HTTP 200 · Local Odoo 18 test run."],
      ["apis-step-2", "Approve the budget", "POST /api/job_requisition/update · HTTP 200 · Local Odoo 18 test run."],
      ["apis-step-3", "Register an applicant", "POST /api/job_applicant/create · HTTP 200 · Local Odoo 18 test run."],
      ["apis-step-4", "Shortlist the applicant", "POST /api/job_applicant/update · HTTP 200 · Local Odoo 18 test run."]
    ]
  },
  {
    id: "whatsapp",
    group: "odoo",
    title: "WhatsApp–Odoo Connector",
    status: "Project concept",
    summary: "A concept for taking customer orders in WhatsApp and passing confirmed details to Odoo.",
    detail: "The proposed assistant answers product questions, collects the order and asks the customer to confirm before sending the details to the sales API. The four Lens dashboards show sample store orders, inventory and deliveries.",
    tags: ["Odoo 18", "AI agent", "WhatsApp"],
    sections: {"Store screens": 0, "Lens dashboards": 5},
    cover: "whatsapp-overview",
    tint: "#86cbb7",
    gallery: [
      ["whatsapp-products", "Product catalog in Odoo"],
      ["whatsapp-orders", "Customer orders and their status"],
      ["whatsapp-order-cancelled-detail", "Cancelled order details"],
      ["whatsapp-order-delivered-detail", "Delivered order details"],
      ["whatsapp-deliveries", "Delivery tracking"],
      ["whatsapp-overview", "Store orders", "Follow orders from placement to delivery and see which products customers order in the largest quantities. · Lens on Odoo 18 · Sample data"],
      ["whatsapp-products-stock", "Catalog stock", "Check available quantities by product, category and brand. · Lens on Odoo 18 · Sample data"],
      ["whatsapp-dispatch", "Delivery performance", "Compare completed deliveries by courier and destination and check how many parcels are still in transit. · Lens on Odoo 18 · Sample data"],
      ["whatsapp-demand", "Product demand", "Compare order frequency with unit volume and see which products are waiting to ship. · Lens on Odoo 18 · Sample data"]
    ]
  },
  {
    id: "retail",
    group: "data",
    featured: true,
    title: "Retail Sales Intelligence",
    summary: "Explore sales trends, customer segments and product returns in Excel, then compare regional sales and profit in Power BI.",
    detail: "I used Power Query to clean the sales data and Power Pivot to connect it to customer, store and product tables. A separate Power BI report breaks down orders by year, product category and shipping method.",
    tags: ["Excel", "Power BI", "Power Query", "Power Pivot"],
    tint: "#968ad0",
    gallery: [
      ["retail-sales", "Excel · Sales trends and customer income"],
      ["retail-demographics", "Excel · Customer demographics and top stores"],
      ["retail-products", "Excel · Product sales and returns"],
      ["retail-powerbi-profit", "Power BI · Sales, costs and profit"],
      ["retail-powerbi-regions", "Power BI · Regions and shipping methods"],
      ["retail-powerbi-orders", "Power BI · Orders by product category"],
      ["retail-product-description", "Power BI · Product descriptions by frequency"]
    ]
  },
  {
    id: "churn",
    group: "data",
    featured: true,
    title: "Customer Churn Analytics",
    summary: "Measure customer retention with DAX and identify the segments losing the most customers.",
    tags: ["Power BI", "DAX", "Power Query"],
    tint: "#f3ba9c",
    gallery: [
      ["churn-overview", "Churn rates and reasons for leaving"],
      ["churn-groups", "Customer groups and churn categories"],
      ["churn-plans", "Calls, data usage and service plans"],
      ["churn-payments", "Payment methods and contract terms"],
      ["churn-age", "Churn by age group"]
    ]
  },
  {
    id: "health",
    group: "data",
    featured: true,
    title: "Heart Attack Prediction",
    summary: "A machine learning study using over 445,000 records, with a Streamlit interface and Gemini assistant.",
    detail: "I prepared the features and balanced the training data using SMOTE before fitting an XGBoost classifier. The app demonstrates the model for educational use.",
    tags: ["Python", "XGBoost", "Streamlit", "Gemini"],
    url: "https://github.com/ahmedsameh909/Health-Care-Project",
    demo: "https://health-care-project-i3vmqwg32fnnchrct2q5kv.streamlit.app/",
    tint: "#d694a2",
    gallery: [
      ["health-app", "Streamlit input form and AI assistant"],
      ["health-age", "Reported heart attacks by age group"],
      ["health-conditions", "Health conditions across age groups"],
      ["health-smoking", "Reported heart attacks by smoking status"],
      ["health-map", "Geographic distribution of reported cases"],
      ["health-correlation", "Correlation matrix for the model inputs"]
    ]
  },
  {
    id: "finance",
    group: "data",
    title: "Project Financial Analytics",
    summary: "A freelance Excel dashboard for comparing budgets, revenue and completion across client projects.",
    tags: ["Excel", "Financial analysis", "Reporting"],
    sections: {"Original Excel report": 0, "Sample dashboards": 1},
    detail: "The first image shows the original Excel workbook. Four additional dashboards use illustrative figures to explore the same metrics.",
    cover: "finance-demo-1",
    tint: "#9dbad4",
    gallery: [
      ["finance-performance", "Project costs, payments, completion and outstanding revenue"],
      ["finance-demo-1", "Budget and spending · Demo", "Illustrative data based on the measures in the Excel report."],
      ["finance-demo-2", "Expense comparison · Demo", "Illustrative data based on the measures in the Excel report."],
      ["finance-demo-3", "Client receipts and balances · Demo", "Illustrative data based on the measures in the Excel report."],
      ["finance-demo-4", "Project completion · Demo", "Illustrative data based on the measures in the Excel report."]
    ]
  },
  {
    id: "plant",
    group: "data",
    title: "Plant Operations",
    summary: "Track production yields, response times to alarms and utility consumption in an industrial KPI dashboard.",
    tags: ["Excel", "Manufacturing", "KPIs"],
    sections: {"Original Excel report": 0, "Sample dashboards": 1},
    detail: "The first image shows the original Excel workbook. Four additional dashboards use illustrative figures to explore the same metrics.",
    cover: "plant-demo-1",
    tint: "#82caba",
    gallery: [
      ["plant-operations", "Production, alarm events and resource consumption"],
      ["plant-demo-1", "Production by plant · Demo", "Illustrative data based on the measures in the Excel report."],
      ["plant-demo-2", "Alarm workload and response time · Demo", "Illustrative data based on the measures in the Excel report."],
      ["plant-demo-3", "Daily utility usage · Demo", "Illustrative data based on the measures in the Excel report."],
      ["plant-demo-4", "Consumption per tonne · Demo", "Illustrative data based on the measures in the Excel report."]
    ]
  },
  {
    id: "atlas",
    group: "data",
    title: "Atlas Labs HR Analytics",
    summary: "Compare workforce demographics, performance and attrition across four connected reports.",
    tags: ["Power BI", "DAX", "HR analytics"],
    cover: "atlas-1",
    tint: "#83c7b4",
    gallery: [
      ["atlas-dashboard-overview-and-details", "Report overview"],
      ["atlas-1", "Workforce metrics"],
      ["atlas-2", "Demographics"],
      ["atlas-3", "Performance tracker"],
      ["atlas-4", "Attrition"]
    ]
  },
  {
    id: "jobs",
    group: "data",
    title: "Data Science Job Market",
    summary: "Explore over 9,500 job postings by role, employer, skills and experience level.",
    tags: ["Power BI", "DAX", "Data modeling"],
    cover: "ds-job-market-jobs-copy",
    tint: "#9eadf5",
    gallery: [
      ["ds-job-market-home", "Report navigation"],
      ["ds-job-market-jobs-copy", "Jobs overview"],
      ["ds-job-market-skills", "Skills in demand"],
      ["jobs-skills-summary", "Skill comparison across four roles", "An English summary of the Power BI report using the percentages shown in the skills table."]
    ]
  },
  {
    id: "railway",
    group: "data",
    title: "Indian Railway Bookings",
    summary: "Explore ticket prices, booking patterns and revenue across four Indian Railways travel classes.",
    detail: "These six English charts summarize my Power BI report using the rounded figures shown in the original visuals. The original screenshots are available in Arabic on GitHub.",
    url: "https://github.com/ahmedsameh909/ahmedsameh909.github.io/tree/main/assets/originals/railway",
    label: "Original Power BI screenshots",
    tags: ["Power BI", "Time series", "Revenue"],
    tint: "#9fbadb",
    gallery: [
      ["rail-summary-1", "Revenue and share by travel class"],
      ["rail-summary-2", "Fares and class revenue"],
      ["rail-summary-3", "Confirmed bookings and ticket prices"],
      ["rail-summary-4", "Cancellations by travel class"],
      ["rail-summary-5", "Waitlists and confirmed bookings"],
      ["rail-summary-6", "Booking patterns by day of the week"]
    ]
  }
];

// Localized text is always [English, Arabic]. Gallery items are [filename, English caption, Arabic caption].
const github = 'https://github.com/ahmedsameh909/';
const projects = [
  {
    id: 'lens', group: 'odoo', featured: true,
    title: 'Lens Dashboard', icon: 'layout-dashboard', color: 'violet',
    summary: ['Build charts from Odoo records with a visual editor or a question in English or Arabic.',
      'أنشئ رسومًا من سجلات أودو بالمحرر المرئي أو اكتب طلبك بالعربية أو الإنجليزية.'],
    detail: ['Choose a model, group orders by month or customer, and preview the result before saving. A local assistant matches short requests to chart templates without an external API. Click a bar to open the orders behind it. Each dashboard respects the user’s company and record permissions.',
      'اختر مصدر البيانات، واجمع الطلبات حسب الشهر أو العميل، وعاين الرسم قبل حفظه. يطابق المساعد المحلي الطلبات القصيرة مع قوالب الرسوم دون خدمة خارجية. اضغط على أي عمود لعرض الطلبات المرتبطة به حسب صلاحيات المستخدم والشركة.'],
    tags: ['Odoo 17–20', 'Python', 'OWL', 'TF-IDF'],
    url: github + 'Lens-DashBoard',
    gallery: [
      ['sales-ar', 'Sales by customer and period', 'المبيعات حسب العميل والفترة'],
      ['editor-ar', 'Previewing monthly sales in the chart editor', 'معاينة المبيعات الشهرية في محرر الرسم'],
      ['sources-en', 'Searching the available data sources', 'البحث في مصادر البيانات المتاحة'],
      ['fields-en', 'Field names and data types', 'أسماء الحقول وأنواع البيانات'],
      ['fields-ar', 'Finding sales order fields in Arabic', 'البحث في حقول أوامر البيع بالعربية'],
      ['finance-ar', 'Finance dashboard', 'لوحة المالية']
    ]
  },
  {
    id: 'expiry', group: 'odoo', featured: true,
    title: 'Smart Expiry Management', icon: 'calendar-clock', color: 'mint',
    summary: ['Spot batches likely to expire unsold and review transfers between warehouses before stock goes to waste.',
      'حدّد الدفعات المعرّضة لانتهاء الصلاحية قبل بيعها، وراجع فرص نقلها بين المخازن لتقليل الهدر.'],
    detail: ['The module compares available batches with recent deliveries and returns to estimate unsold units and their cost. Planners can review holds, transfers and markdowns. Managers approve each proposal before reserving the exact lot in Odoo. A markdown review leaves checkout prices unchanged.',
      'تقارن الإضافة الكميات المتاحة بالتسليمات والمرتجعات الأخيرة لتقدير الكميات المتوقع بقاؤها وتكلفتها. يراجع مسؤول المخزون الدفعات الموقوفة ومقترحات النقل والخصم. يعتمد المدير المقترح قبل حجز الدفعة للتحويل، وتُسجَّل قرارات الخصم دون تغيير أسعار البيع تلقائيًا.'],
    tags: ['Odoo 18', 'Inventory', 'Python', 'OWL'],
    url: 'mailto:Ahmedsameh90908@gmail.com?subject=Smart%20Expiry%20Management%20demo',
    label: ['Request a demo', 'اطلب عرضًا تجريبيًا'],
    gallery: [
      ['overview', 'Stock expiry review with demo inventory', 'مراجعة صلاحية مخزون تجريبي'],
      ['lot', 'Comparing the same batch at two branches', 'مقارنة رصيد نفس الدفعة في فرعين'],
      ['forecast', 'Demand and remaining units by lot', 'الطلب والكميات المتبقية لكل دفعة'],
      ['reserve', 'Reviewing a transfer decision', 'مراجعة قرار نقل المخزون'],
      ['markdown', 'Markdown review', 'مراجعة مقترح الخصم'],
      ['mobile', 'Expiry review on mobile', 'مراجعة الصلاحية على الهاتف']
    ]
  },
  {
    id: 'pulse', group: 'odoo', featured: true,
    title: 'EnterprisePulse AI', icon: 'activity', color: 'blue',
    summary: ['Explore sales, profit and stock across warehouses in one Odoo dashboard built for demand analysis.',
      'تابع المبيعات والأرباح والمخزون عبر المستودعات من لوحة أودو موحدة لتحليل الطلب.'],
    detail: ['Our graduation project connects Odoo operations to the data needed for demand forecasting and stockout analysis. The latest update adds a business overview, warehouse and date comparisons, and drill-down reports for sales, customers, stock, purchasing and fulfillment. Twenty PostgreSQL views organize the underlying data. Users can export filtered reports to CSV.',
      'يربط مشروع تخرجنا عمليات أودو بالبيانات اللازمة لتوقع الطلب وتحليل مخاطر نفاد المخزون. يضم التحديث لوحة أعمال ومقارنات بين المستودعات والفترات وتقارير تفصيلية للمبيعات والعملاء والمخزون والمشتريات والتسليم. تنظّم ٢٠ واجهة عرض في PostgreSQL البيانات الأساسية، ويمكن تصدير التقارير بعد تصفيتها بصيغة CSV.'],
    status: ['Graduation project in development', 'مشروع تخرج قيد التطوير'],
    tags: ['Odoo 18', 'PostgreSQL', 'OWL', 'Python'],
    url: github + 'enterprise-pulse-ai-odoo',
    gallery: [
      ['Enterprise-Pulse-Dashboard', 'Business overview with sales trends and inventory status', 'نظرة عامة على المبيعات وحالة المخزون'],
      ['Enterprise-Pulse-Departments', 'Comparing sales by department', 'مقارنة المبيعات حسب القسم']
    ]
  },
  {
    id: 'recruiting', group: 'odoo', title: 'HR Automation', icon: 'users', color: 'peach',
    summary: ['Collect applications through an API and sync candidate status with n8n workflows.',
      'استقبل طلبات التوظيف عبر واجهة برمجية وزامن حالات المتقدمين مع مسارات n8n.'],
    detail: ['The recruitment module brings external applications into Odoo and sends status changes through webhooks, so recruiters can track applicants in the same place.',
      'تجمع الإضافة طلبات التقديم الخارجية في أودو، وترسل تحديثات الحالة عبر Webhooks ليتمكن فريق التوظيف من متابعة المتقدمين في مكان واحد.'],
    tags: ['Odoo 18', 'n8n', 'Webhooks', 'REST API'], url: github + 'Hr_Automation'
  },
  {
    id: 'legal', group: 'odoo', title: 'Legal Management', icon: 'scale', color: 'blue',
    summary: ['Manage cases, hearing dates and contracts from one workspace in Odoo.',
      'أدر القضايا ومواعيد الجلسات والعقود من مكان واحد داخل أودو.'],
    detail: ['Automatic case numbers keep records consistent. Guided forms handle common actions, and access rules separate responsibilities across the legal team.',
      'يضمن الترقيم التلقائي اتساق سجلات القضايا، وتوجّه نماذج الإدخال المستخدم في الخطوات المتكررة، بينما توزّع الصلاحيات حسب مسؤوليات أعضاء الفريق.'],
    tags: ['Odoo 18', 'ORM', 'QWeb'], url: github + 'Legal-Management'
  },
  {
    id: 'real-estate', group: 'odoo', title: 'Real Estate Rentals', icon: 'building-2', color: 'mint',
    summary: ['Link properties and rental units to tenant contracts, installments and printable leases.',
      'اربط العقارات والوحدات بعقود المستأجرين والأقساط ونسخ العقود الجاهزة للطباعة.'],
    detail: ['A rental contract generates its payment schedule automatically. Property managers can follow each unit through the rental cycle and print the lease as a PDF from Odoo.',
      'ينشئ العقد جدول الدفعات تلقائيًا. ويمكن لمدير العقار متابعة كل وحدة طوال فترة الإيجار وطباعة العقد من أودو بصيغة PDF.'],
    tags: ['Odoo', 'QWeb PDF', 'Python'], url: github + 'real_estate_addon'
  },
  {
    id: 'apis', group: 'odoo', title: 'Odoo REST API Integration', icon: 'workflow', color: 'violet',
    summary: ['Connect external tools to Odoo records through authenticated requests and input validation.',
      'اربط الأدوات الخارجية بسجلات أودو مع التحقق من هوية المرسل والبيانات الواردة.'],
    detail: ['The job application controller is a working example of how the API receives candidate data, checks the request and creates a record with the Odoo ORM.',
      'توضّح واجهة التقديم للوظائف كيف تستقبل الخدمة بيانات المتقدم وتتحقق من الطلب ثم تنشئ السجل باستخدام Odoo ORM.'],
    tags: ['REST API', 'Python', 'JSON'], url: github + 'Hr_Automation/blob/main/controllers/job_application_api.py'
  },
  {
    id: 'whatsapp', group: 'odoo', title: 'WhatsApp–Odoo Connector', icon: 'messages-square', color: 'mint',
    status: ['Project concept', 'فكرة مشروع'],
    summary: ['A concept for taking customer orders in WhatsApp and passing confirmed details to Odoo.',
      'تصوّر لاستقبال طلبات العملاء على واتساب وإرسال تفاصيلها إلى أودو بعد التأكيد.'],
    detail: ['The proposed assistant answers product questions, collects the order and asks the customer to confirm before sending the details to the sales API.',
      'يجيب المساعد المقترح عن أسئلة المنتجات، ويجمع تفاصيل الطلب، ثم يطلب تأكيد العميل قبل إرسال البيانات إلى واجهة المبيعات.'],
    tags: ['Odoo 18', 'AI agent', 'WhatsApp'],
    gallery: [
      ['whatsapp-products', 'Product catalog in Odoo', 'كتالوج المنتجات في أودو'],
      ['whatsapp-orders', 'Customer orders and their status', 'قائمة الطلبات وحالة كل طلب'],
      ['whatsapp-order-cancelled-detail', 'Cancelled order details', 'تفاصيل طلب ملغي'],
      ['whatsapp-order-delivered-detail', 'Delivered order details', 'تفاصيل طلب تم تسليمه'],
      ['whatsapp-deliveries', 'Delivery tracking', 'متابعة عمليات التوصيل']
    ]
  },
  {
    id: 'retail', group: 'data', featured: true, title: 'Retail Sales Intelligence', icon: 'shopping-bag', color: 'violet',
    summary: ['Explore sales trends, customer segments and product returns in Excel, then compare regional sales and profit in Power BI.',
      'استكشف اتجاهات المبيعات وشرائح العملاء ومرتجعات المنتجات في Excel، وقارن المبيعات والأرباح حسب المنطقة في Power BI.'],
    detail: ['I used Power Query to clean the sales data and Power Pivot to connect it to customer, store and product tables. A separate Power BI report breaks down orders by year, product category and shipping method.',
      'نظّفت بيانات المبيعات باستخدام Power Query وربطتها بجداول العملاء والمتاجر والمنتجات عبر Power Pivot. وفي تقرير مستقل على Power BI، حلّلت الطلبات حسب السنة وفئة المنتج وطريقة الشحن.'],
    tags: ['Excel', 'Power BI', 'Power Query', 'Power Pivot'],
    gallery: [
      ['retail-sales', 'Excel · Sales trends and customer income', 'Excel · اتجاهات المبيعات ودخل العملاء'],
      ['retail-demographics', 'Excel · Customer demographics and top stores', 'Excel · خصائص العملاء وأفضل المتاجر'],
      ['retail-products', 'Excel · Product sales and returns', 'Excel · مبيعات المنتجات والمرتجعات'],
      ['retail-powerbi-profit', 'Power BI · Sales, costs and profit', 'Power BI · المبيعات والتكاليف والأرباح'],
      ['retail-powerbi-regions', 'Power BI · Regions and shipping methods', 'Power BI · المبيعات حسب المنطقة وطريقة الشحن'],
      ['retail-powerbi-orders', 'Power BI · Orders by product category', 'Power BI · الطلبات حسب فئة المنتج']
    ]
  },
  {
    id: 'churn', group: 'data', featured: true, title: 'Customer Churn Analytics', icon: 'chart-pie', color: 'blue',
    summary: ['Measure customer retention with DAX and identify the segments losing the most customers.',
      'قياس الاحتفاظ بالعملاء باستخدام DAX وتحديد الشرائح الأعلى في معدلات فقد العملاء.'],
    tags: ['Power BI', 'DAX', 'Power Query'],
    gallery: [
      ['churn-overview', 'Churn rates and reasons for leaving', 'معدلات فقد العملاء وأسباب المغادرة'],
      ['churn-groups', 'Customer groups and churn categories', 'شرائح العملاء وفئات المغادرة'],
      ['churn-plans', 'Calls, data usage and service plans', 'المكالمات واستهلاك البيانات والباقات'],
      ['churn-payments', 'Payment methods and contract terms', 'طرق الدفع وأنواع العقود'],
      ['churn-age', 'Churn by age group', 'معدلات فقد العملاء حسب الفئة العمرية']
    ]
  },
  {
    id: 'health', group: 'data', featured: true, title: 'Heart Attack Prediction', icon: 'heart-pulse', color: 'peach',
    summary: ['A machine learning study using over 445,000 records, with a Streamlit interface and Gemini assistant.',
      'مشروع تعلّم آلي باستخدام أكثر من ٤٤٥ ألف سجل، بواجهة Streamlit ومساعد Gemini.'],
    detail: ['I prepared the features and balanced the training data using SMOTE before fitting an XGBoost classifier. The app demonstrates the model for educational use.',
      'جهّزت خصائص البيانات ووازنت فئات التدريب باستخدام SMOTE قبل تدريب نموذج XGBoost. يعرض التطبيق النموذج لأغراض تعليمية.'],
    tags: ['Python', 'XGBoost', 'Streamlit', 'Gemini'], url: github + 'Health-Care-Project',
    demo: 'https://health-care-project-i3vmqwg32fnnchrct2q5kv.streamlit.app/',
    gallery: [
      ['health-app', 'Streamlit input form and AI assistant', 'واجهة التطبيق ومساعد الذكاء الاصطناعي'],
      ['health-age', 'Reported heart attacks by age group', 'الحالات المُبلّغ عنها حسب الفئة العمرية'],
      ['health-conditions', 'Health conditions across age groups', 'توزيع الحالات الصحية على الفئات العمرية'],
      ['health-smoking', 'Reported heart attacks by smoking status', 'معدلات الحالات حسب حالة التدخين'],
      ['health-map', 'Geographic distribution of reported cases', 'التوزيع الجغرافي للحالات المُبلّغ عنها'],
      ['health-correlation', 'Correlation matrix for the model inputs', 'مصفوفة الارتباط بين متغيرات النموذج']
    ]
  },
  {
    id: 'finance', group: 'data', title: 'Project Financial Analytics', icon: 'chart-line', color: 'mint',
    summary: ['A freelance Excel dashboard for comparing budgets, revenue and completion across client projects.',
      'لوحة Excel لعميل مستقل لمقارنة الميزانيات والإيرادات ونسب الإنجاز عبر مشاريع متعددة.'],
    tags: ['Excel', 'Financial analysis', 'Reporting'],
    gallery: [
      ['finance-performance', 'Project costs, payments, completion and outstanding revenue', 'تكاليف المشروعات والمدفوعات ونِسب الإنجاز والمستحقات']
    ]
  },
  {
    id: 'plant', group: 'data', title: 'Plant Operations', icon: 'factory', color: 'violet',
    summary: ['Track production yields, response times to alarms and utility consumption in an industrial KPI dashboard.',
      'متابعة عائد الإنتاج وزمن الاستجابة للإنذارات واستهلاك المرافق في لوحة مؤشرات صناعية.'],
    tags: ['Excel', 'Manufacturing', 'KPIs'],
    gallery: [
      ['plant-operations', 'Production, alarm events and resource consumption', 'الإنتاج والإنذارات واستهلاك الموارد']
    ]
  },
  {
    id: 'atlas', group: 'data', title: 'Atlas Labs HR Analytics', icon: 'users', color: 'mint',
    summary: ['Compare workforce demographics, performance and attrition across four connected reports.',
      'قارن خصائص القوى العاملة والأداء ومعدلات ترك العمل عبر أربعة تقارير مترابطة.'],
    tags: ['Power BI', 'DAX', 'HR analytics'],
    gallery: [
      ['atlas-dashboard-overview-and-details', 'Report overview', 'ملخص التقرير'],
      ['atlas-1', 'Workforce metrics', 'مؤشرات القوى العاملة'],
      ['atlas-2', 'Demographics', 'الخصائص الديموغرافية'],
      ['atlas-3', 'Performance tracker', 'متابعة الأداء'],
      ['atlas-4', 'Attrition', 'معدلات ترك العمل']
    ]
  },
  {
    id: 'jobs', group: 'data', title: 'Data Science Job Market', icon: 'briefcase-business', color: 'blue',
    summary: ['Explore over 9,500 job postings by role, employer, skills and experience level.',
      'استكشف أكثر من ٩٥٠٠ إعلان وظيفة حسب المسمّى والشركة والمهارات والخبرة.'],
    tags: ['Power BI', 'DAX', 'Data modeling'],
    gallery: [
      ['ds-job-market-home', 'Report navigation', 'الصفحة الرئيسية للتقرير'],
      ['ds-job-market-jobs-copy', 'Jobs overview', 'نظرة عامة على الوظائف'],
      ['ds-job-market-skills', 'Skills in demand', 'المهارات المطلوبة'],
      ['ds-job-market-description-analysis', 'Job description analysis', 'تحليل الوصف الوظيفي']
    ]
  },
  {
    id: 'railway', group: 'data', title: 'Indian Railway Bookings', icon: 'train-front', color: 'peach',
    summary: ['Break down rail bookings, cancellations and seasonal revenue by ticket class.',
      'حلّل حجوزات القطارات والإلغاءات وتغيّر الإيرادات الموسمية حسب درجة التذكرة.'],
    tags: ['Power BI', 'Time series', 'Revenue'],
    gallery: [
      ['railway-1', 'Ticket prices', 'أسعار التذاكر'],
      ['railway-2', 'First class', 'الدرجة الأولى'],
      ['railway-3', 'Second class', 'الدرجة الثانية'],
      ['railway-4', 'Third class', 'الدرجة الثالثة'],
      ['railway-5', 'Reserved tickets', 'التذاكر المحجوزة'],
      ['railway-6', 'Overall bookings', 'إجمالي الحجوزات']
    ]
  }
];

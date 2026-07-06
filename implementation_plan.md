# Role-Based Dashboard System with Full Working Features

Transform the placeholder admin dashboard into a fully functional, role-based system where every sidebar tab works, every panel is interactive, and each role (Admin, Manager, Sales) sees features appropriate to their access level.

## User Review Required

> [!IMPORTANT]
> **Login Icon Change**: The navbar user icon (`fa-user`) will be changed to a login/sign-in icon (`fa-sign-in-alt`).

> [!IMPORTANT]
> **Data is Demo/Mock**: Since there is no backend, all data (orders, customers, invoices, products) will be realistic mock data stored in JavaScript arrays. The UI will be fully functional — sorting, expanding, filtering — but the data resets on page reload.

> [!WARNING]
> **This is a large change** affecting all 3 files (HTML, CSS, JS). The dashboard HTML section will be fully rebuilt, and ~300+ lines of new JavaScript logic will be added. The existing authentication and luxury auth portal will be preserved exactly as-is.

---

## Proposed Changes

### 1. Navbar Icon Fix
#### [MODIFY] [index.html](file:///c:/Users/jknar/OneDrive/Desktop/store/index.html)
- Change `<i class="far fa-user">` → `<i class="fas fa-sign-in-alt">` on the `#admin-login-btn` button (line 57)

---

### 2. Role-Based Sidebar Navigation
#### [MODIFY] [index.html](file:///c:/Users/jknar/OneDrive/Desktop/store/index.html)
The sidebar menu will dynamically show/hide items based on role:

| Sidebar Tab | Admin | Manager | Sales/Customer |
|---|---|---|---|
| 🏠 Dashboard (KPIs) | ✅ | ✅ | ✅ |
| 📦 Products (Inventory) | ✅ | ✅ | ❌ |
| 🛒 Orders (All) | ✅ | ✅ | ❌ |
| 👥 Customers (CRM) | ✅ | ❌ | ❌ |
| 📊 Analytics | ✅ | ❌ | ❌ |
| 🧾 Billing / Invoices | ✅ | ✅ (own) | ✅ (own) |
| ⚙️ Settings | ✅ | ❌ | ❌ |
| 🛍️ My Purchases | ❌ | ❌ | ✅ |

---

### 3. Dashboard Tab Content (All Working)

Each sidebar tab will have its own `<div class="tab-content" id="tab-{name}">` panel that shows/hides when the corresponding sidebar link is clicked.

#### Tab: Dashboard Home (`dash-home`)
- **Admin**: 4 KPI cards (Revenue, Orders, Customers, Avg Order Value) + Recent Orders table + System Status
- **Manager**: 3 KPI cards (Team Sales, Pending Orders, Returns) + Recent Orders assigned to them
- **Sales/Customer**: 2 KPI cards (My Orders, Total Spent) + My Recent Purchases

#### Tab: Products (`dash-products`) — Admin & Manager only
- Product inventory table with columns: SKU, Name, Category, Price, Stock, Status
- 8 realistic Kanchipuram saree products with details
- Each row has View/Edit action buttons (styled, non-functional for demo)

#### Tab: Orders (`dash-orders`) — Admin & Manager only  
- Full orders table: Order #, Customer, Date, Items, Amount, Status, Actions
- 10 realistic orders with expandable row details
- Status badges: Paid, Pending, Shipped, Delivered, Cancelled
- Click "View" to expand and see line items (product name, qty, unit price, total)

#### Tab: Customers (`dash-customers`) — Admin only
- Customer directory: Name, Email, Phone, Total Orders, Total Spent, Last Order Date
- 8 realistic Indian customer profiles
- Click "View Orders" to filter the orders list by that customer

#### Tab: Analytics (`dash-analytics`) — Admin only
- Revenue summary cards (This Month, Last Month, Growth %)
- Top 5 selling products table
- Monthly sales trend (CSS-only bar chart)

#### Tab: Billing / Invoices (`dash-billing`) — All roles
- **Admin**: Sees ALL invoices across all customers
- **Manager**: Sees invoices related to orders they manage
- **Sales/Customer**: Sees only their own invoices
- Invoice table: Invoice #, Customer, Date, Amount, Status, Actions
- **Expandable Invoice Detail** (the key feature): Click "View Invoice" to see:
  - Invoice header: JS Silks logo, Invoice #, Date, Due Date
  - Customer details: Name, Address, Phone, Email
  - Line items table: S.No, Product Name, HSN Code, Qty, Unit Price, Discount, Tax (GST), Total
  - Subtotal, CGST (9%), SGST (9%), Grand Total
  - Payment status and method

#### Tab: Settings (`dash-settings`) — Admin only
- Store information form (Store Name, Email, Phone, Address)
- Tax configuration (GST %)
- Payment gateway status toggles

#### Tab: My Purchases (`dash-purchases`) — Sales/Customer only
- Personal purchase history showing their orders
- Each order expandable to show full invoice detail (same format as billing)

---

### 4. File Changes Summary

#### [MODIFY] [index.html](file:///c:/Users/jknar/OneDrive/Desktop/store/index.html)
- Change login icon to `fa-sign-in-alt`
- Add `data-role` attributes to sidebar nav items for visibility control
- Rebuild `#admin-dashboard-ui` `.dashboard-content` with tab panels for each section
- Add Billing tab to sidebar (`dash-billing`)
- Add My Purchases tab (`dash-purchases`)

#### [MODIFY] [style.css](file:///c:/Users/jknar/OneDrive/Desktop/store/style.css)
- Add `.tab-content` show/hide styles
- Add invoice detail modal/panel styles
- Add product table, customer card, analytics chart styles
- Add expandable row animation styles
- Add invoice print-friendly layout
- Responsive adjustments for all new panels

#### [MODIFY] [script.js](file:///c:/Users/jknar/OneDrive/Desktop/store/script.js)
- Add mock data arrays: `MOCK_PRODUCTS`, `MOCK_ORDERS`, `MOCK_CUSTOMERS`, `MOCK_INVOICES`
- Implement working sidebar tab switching (replace placeholder logic)
- Implement role-based sidebar visibility on login
- Implement expandable order/invoice detail rows
- Implement customer → orders drill-down
- Implement invoice detail panel with full breakdown
- Role-specific KPI rendering on dashboard home

---

## Verification Plan

### Manual Verification
1. Open the site → verify the navbar icon is now a login/sign-in icon instead of user silhouette
2. Login as **Admin** (`admin@mail.com` / `admin@123`) → verify ALL 7 sidebar tabs are visible and working
3. Click each tab → verify content renders (Products table, Orders table with expandable rows, Customers list, Analytics charts, Billing with invoice detail, Settings form)
4. Click "View Invoice" on any billing row → verify full invoice breakdown appears (line items, GST, totals, customer details)
5. Logout → Login as **Manager** (`manager1@mail.com` / `manager1@123`) → verify only Dashboard, Products, Orders, Billing tabs appear
6. Logout → Login as **Sales** (`sales@mail.com` / `sales@123`) → verify only Dashboard, Billing, My Purchases tabs appear
7. Verify expandable invoice detail shows all required fields (Invoice #, customer name, items with qty/unit price, HSN code, GST breakdown, grand total)

# VendorBridge - Procurement & Vendor Management ERP

## 1. Concept & Vision

VendorBridge is a sophisticated procurement management platform that transforms chaotic procurement workflows into streamlined digital processes. The design language evokes **professional trust with modern efficiency** — think Bloomberg Terminal meets Notion. The interface feels like a command center for procurement operations: data-dense yet organized, with clear visual hierarchies that make complex workflows feel manageable. Every interaction reinforces confidence and control.

## 2. Design Language

### Aesthetic Direction
**Corporate Modern with Warm Accents** — Clean, professional interface with strategic use of warm colors to humanize data-heavy screens. Inspired by enterprise tools like Linear and Stripe Dashboard, but with a distinctive identity through typography and spatial rhythm.

### Color Palette
```
Primary:        #1E3A5F (Deep Navy)
Secondary:      #3B82F6 (Bright Blue)
Accent:         #F59E0B (Amber - for CTAs and highlights)
Success:        #10B981 (Emerald)
Warning:        #EF4444 (Red - for alerts/rejections)
Background:     #F8FAFC (Slate 50)
Surface:        #FFFFFF (White cards)
Text Primary:   #1E293B (Slate 800)
Text Secondary: #64748B (Slate 500)
Border:         #E2E8F0 (Slate 200)
```

### Typography
- **Headings**: "Plus Jakarta Sans" (700, 600) — Modern geometric sans with distinctive character
- **Body**: "Inter" — Excellent readability for data-dense interfaces
- **Monospace**: "JetBrains Mono" — For PO numbers, invoice IDs, codes

### Spatial System
- Base unit: 4px
- Card padding: 24px
- Section gaps: 32px
- Page margins: 40px (desktop), 16px (mobile)

### Motion Philosophy
- **Entrance**: Staggered fade-up (200ms, 50ms delay between items)
- **State changes**: Quick transitions (150ms) for hover/active states
- **Page transitions**: Smooth fade (200ms) with subtle slide
- **Data updates**: Subtle pulse animation for real-time elements
- **Modals**: Scale from 95% + fade (250ms, ease-out)

### Visual Assets
- **Icons**: Lucide React — consistent 24px size, 1.5px stroke
- **Charts**: Recharts with custom styling
- **Empty states**: Custom SVG illustrations
- **Avatars**: Generated initials with gradient backgrounds

## 3. Layout & Structure

### Application Shell
- **Left Sidebar** (260px): Navigation with role-based menu items, user profile at bottom
- **Main Content**: Fluid width with max-width 1400px, centered
- **Top Bar**: Breadcrumbs, search, notifications bell, quick actions

### Page Structure Patterns
1. **List Pages** (Vendors, RFQs, POs): Filter bar → Data table with pagination → Quick actions
2. **Detail Pages** (Vendor detail, RFQ detail): Header with status → Tab navigation → Content sections
3. **Form Pages** (Create RFQ, Submit Quote): Multi-step wizard with progress indicator
4. **Dashboard**: Metric cards row → Charts section → Activity feed sidebar

### Responsive Strategy
- Desktop (>1200px): Full sidebar, multi-column layouts
- Tablet (768-1200px): Collapsible sidebar, adjusted grid
- Mobile (<768px): Bottom navigation, single column, stacked cards

## 4. Features & Interactions

### 1. Authentication System
- **Login**: Email/password with validation, "Remember me" option
- **Signup**: Multi-step (credentials → profile → role selection)
- **Forgot Password**: Email input → Success message with simulated reset
- **Session**: JWT-based auth stored in localStorage, auto-redirect if expired

### 2. Dashboard
- **Metric Cards**: Pending Approvals, Active RFQs, Monthly Spend, Vendor Count
- **Quick Actions**: Create RFQ, Add Vendor, View Approvals
- **Recent Activity**: Timeline of last 10 procurement events
- **Charts**: Monthly spend trend (line), RFQ status distribution (donut)

### 3. Vendor Management
- **List View**: Searchable, filterable table with status badges
- **Create/Edit**: Modal form with validation
- **Detail View**: Profile tab (contact, GST, category) | History tab (RFQs, POs)
- **Actions**: Activate/Deactivate, Edit, View Details

### 4. RFQ Management
- **Create RFQ**: 
  - Step 1: Basic info (title, description, category)
  - Step 2: Line items (add multiple products with quantity)
  - Step 3: Vendor assignment (multi-select)
  - Step 4: Deadline & attachments
- **RFQ Detail**: Status timeline, invited vendors, received quotations count
- **Actions**: Send to vendors, Close RFQ, Compare quotations

### 5. Quotation Submission (Vendor Portal)
- **Receive RFQ**: Notification with Accept/Decline
- **Submit Quote**: Line item pricing, delivery date, terms, notes
- **Edit Quote**: Allowed until RFQ deadline
- **Track Status**: View which quotations are selected

### 6. Quotation Comparison
- **Side-by-Side**: Compare all quotations for an RFQ
- **Visual Indicators**: Green for lowest price, calendar icon for delivery
- **Comparison Matrix**: Price, delivery, vendor rating, terms
- **Actions**: Select quotation for approval, View vendor details

### 7. Approval Workflow
- **Pending Queue**: List of items awaiting approval (RFQ→Quotation→PO)
- **Approval Detail**: Request summary, cost breakdown, vendor info, history
- **Actions**: Approve (with remarks) | Reject (mandatory reason)
- **Timeline**: Visual progression of approval stages

### 8. Purchase Order Generation
- **Auto-generation**: From approved quotation
- **PO Document**: Formatted with company header, vendor details, line items
- **PDF Download**: Formatted document generation
- **Email**: Send PO directly to vendor email
- **Status Tracking**: Created → Sent → Acknowledged → Fulfilled

### 9. Invoice Generation
- **Create from PO**: Auto-populate with PO details
- **Calculations**: Subtotal, tax (GST 18%), total
- **Actions**: Preview, Download PDF, Print, Send Email
- **Invoice Preview**: Professional formatted document

### 10. Activity Logs & Notifications
- **Notification Center**: Bell icon with badge count, dropdown panel
- **Activity Timeline**: Filterable by type (RFQ, Quote, Approval, PO, Invoice)
- **Log Entry**: Timestamp, user, action, entity link

### 11. Reports & Analytics
- **Vendor Performance**: Rating trends, order history, delivery accuracy
- **Procurement Stats**: Total spend, order count, average order value
- **Spending by Category**: Pie chart breakdown
- **Monthly Trends**: Line chart showing 12-month procurement pattern

## 5. Component Inventory

### Navigation Components
- **Sidebar**: Fixed left, logo at top, nav items with icons, user profile at bottom
- **Top Bar**: Breadcrumbs, global search, notification bell, user dropdown
- **Mobile Nav**: Bottom tab bar with 5 key actions

### Data Display
- **Data Table**: Sortable columns, row hover highlight, checkbox selection, pagination
- **Metric Card**: Icon, label, value, trend indicator (up/down arrow with percentage)
- **Status Badge**: Rounded pill with color-coded background (Draft/Active/Pending/Approved/Rejected)
- **Timeline**: Vertical line with event nodes, timestamps, descriptions

### Form Components
- **Input Field**: Label, input, helper text, error state with red border + message
- **Select Dropdown**: Searchable options, clear button
- **Multi-Select**: Checkbox list with "Select All" option
- **Date Picker**: Calendar popup, quick selectors (Today, Tomorrow, +7 days)
- **File Upload**: Drag-drop zone, file list with remove option
- **Checkbox/Radio**: Custom styled with animation on check

### Feedback Components
- **Button**: Primary (amber), Secondary (outlined), Danger (red), sizes (sm/md/lg)
- **Toast Notification**: Slide in from top-right, auto-dismiss after 5s, manual close
- **Modal**: Centered overlay, header with close button, scrollable body, sticky footer
- **Loading Spinner**: Animated ring, matches brand color
- **Empty State**: Illustration, title, description, action button

### Document Components
- **PDF Preview**: Rendered document preview in modal
- **Print View**: Print-optimized CSS, page breaks
- **Document Header**: Company logo, document type, number, date

## 6. Technical Approach

### Frontend Architecture
- **Framework**: React 18 with Vite
- **State Management**: React Context + useReducer for global state
- **Routing**: React Router v6 with protected routes
- **Styling**: CSS Modules with CSS variables for theming
- **Charts**: Recharts library
- **PDF Generation**: jsPDF for invoice/PO documents
- **Icons**: Lucide React

### Data Model

```typescript
// User
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'procurement_officer' | 'vendor' | 'manager';
  avatar?: string;
  createdAt: Date;
}

// Vendor
interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstNumber: string;
  category: string;
  address: string;
  status: 'active' | 'inactive' | 'pending';
  rating: number;
  createdAt: Date;
}

// RFQ (Request for Quotation)
interface RFQ {
  id: string;
  title: string;
  description: string;
  category: string;
  deadline: Date;
  status: 'draft' | 'open' | 'closed' | 'awarded';
  createdBy: string;
  assignedVendors: string[];
  items: RFQItem[];
  createdAt: Date;
}

// Quotation
interface Quotation {
  id: string;
  rfqId: string;
  vendorId: string;
  totalAmount: number;
  deliveryDate: Date;
  validUntil: Date;
  status: 'submitted' | 'under_review' | 'accepted' | 'rejected';
  items: QuotationItem[];
  notes: string;
  submittedAt: Date;
}

// Purchase Order
interface PurchaseOrder {
  id: string;
  poNumber: string; // Auto-generated: PO-2024-0001
  quotationId: string;
  vendorId: string;
  totalAmount: number;
  status: 'created' | 'sent' | 'acknowledged' | 'fulfilled';
  createdAt: Date;
}

// Invoice
interface Invoice {
  id: string;
  invoiceNumber: string; // Auto-generated: INV-2024-0001
  poId: string;
  vendorId: string;
  amount: number;
  taxAmount: number;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid';
  dueDate: Date;
  createdAt: Date;
}

// Activity Log
interface ActivityLog {
  id: string;
  type: 'rfq' | 'quotation' | 'approval' | 'po' | 'invoice';
  action: string;
  entityId: string;
  userId: string;
  timestamp: Date;
  details: string;
}
```

### Storage Strategy
- **localStorage**: User session, preferences, cached data
- **Mock API**: Simulated backend with artificial delays (300-800ms)
- **Initial Data**: Pre-seeded with sample vendors, RFQs, POs for demo

### Route Structure
```
/login
/signup
/dashboard
/vendors
/vendors/:id
/rfqs
/rfqs/create
/rfqs/:id
/rfqs/:id/compare
/quotations
/approvals
/purchase-orders
/purchase-orders/:id
/invoices
/invoices/:id
/reports
/activity
/settings
```
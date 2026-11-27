import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Download,
  ExternalLink,
  Factory,
  FileText,
  Layers,
  LayoutDashboard,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Users,
  Warehouse,
  X,
  type LucideIcon,
} from 'lucide-react';
import { CampusSuitePrototype } from '@/components/products/CampusSuitePrototype';
import { PulseCrmPrototype } from '@/components/products/PulseCrmPrototype';
import type { ProductCategory } from '@/types/cms';

interface ProductPrototypeLabProps {
  category: ProductCategory;
  productName?: string;
}

type ErpModuleName =
  | 'Executive Overview'
  | 'Procurement'
  | 'Finance & Ledger'
  | 'Inventory Control'
  | 'Warehouse (WMS)'
  | 'Sales & Orders'
  | 'Supply Chain'
  | 'Human Resources'
  | 'Manufacturing'
  | 'Reports & BI';

interface ErpMetric {
  label: string;
  value: string;
  note: string;
  status: string;
  color: string;
}

interface ErpChartPoint {
  period: string;
  primary: number;
  secondary: number;
}

interface ErpAllocation {
  label: string;
  percent: number;
  amount: string;
  color: string;
}

interface ErpModuleData {
  description: string;
  metrics: ErpMetric[];
  chart: {
    title: string;
    description: string;
    range: string;
    primaryLabel: string;
    secondaryLabel: string;
    points: ErpChartPoint[];
    summary: string;
  };
  allocation: {
    title: string;
    description: string;
    totalLabel: string;
    total: string;
    items: ErpAllocation[];
  };
}

const ERP_DASHBOARD_DATA: Record<ErpModuleName, ErpModuleData> = {
  'Executive Overview': {
    description: "Here's what's happening across your organization today.",
    metrics: [
      { label: 'Total Revenue', value: '$248,650', note: '+14.2% MoM', status: 'On Target', color: 'text-emerald-500' },
      { label: 'Total Expenses', value: '$84,320', note: '-3.1% Budget Variance', status: 'Under Cap', color: 'text-sky-500' },
      { label: 'Purchase Orders', value: '128', note: '18 pending authorization', status: 'Active', color: 'text-blue-500' },
      { label: 'Inventory Valuation', value: '$512,800', note: 'Global stock turn: 4.8x', status: '4 Hubs', color: 'text-violet-500' },
      { label: 'Pending Approvals', value: '18', note: '$42.8k hold total', status: 'Action Req.', color: 'text-rose-500' },
      { label: 'Active Suppliers', value: '64', note: '98.4% SLA performance', status: 'Qualified', color: 'text-amber-500' },
    ],
    chart: {
      title: 'Fiscal Performance Matrix',
      description: 'Monthly gross invoiced vs operational capital expenses',
      range: 'JAN – OCT FY24',
      primaryLabel: 'Revenue ($k)',
      secondaryLabel: 'Expenses ($k)',
      points: [
        { period: 'Jan', primary: 66, secondary: 39 }, { period: 'Feb', primary: 71, secondary: 42 },
        { period: 'Mar', primary: 76, secondary: 41 }, { period: 'Apr', primary: 74, secondary: 43 },
        { period: 'May', primary: 81, secondary: 46 }, { period: 'Jun', primary: 84, secondary: 45 },
        { period: 'Jul', primary: 83, secondary: 48 }, { period: 'Aug', primary: 87, secondary: 49 },
        { period: 'Sep', primary: 90, secondary: 51 }, { period: 'Oct', primary: 94, secondary: 50 },
      ],
      summary: 'Operating margin 66.1% · EBITDA trailing $1.14M',
    },
    allocation: {
      title: 'Procurement Allocation',
      description: 'Purchase orders across divisions',
      totalLabel: 'PO VALUE',
      total: '$148k',
      items: [
        { label: 'Manufacturing', percent: 42, amount: '$62.1k', color: '#2563eb' },
        { label: 'Logistics & Hub', percent: 28, amount: '$41.4k', color: '#38bdf8' },
        { label: 'R&D Prototypes', percent: 18, amount: '$26.6k', color: '#8b5cf6' },
        { label: 'Corporate Ops', percent: 12, amount: '$17.9k', color: '#fbbf24' },
      ],
    },
  },
  Procurement: {
    description: 'Live purchasing activity, supplier commitments and approvals.',
    metrics: [
      { label: 'Open RFQs', value: '12', note: '4 closing this week', status: 'In Progress', color: 'text-blue-500' },
      { label: 'Committed Spend', value: '$148,000', note: 'Across 4 divisions', status: 'Tracked', color: 'text-violet-500' },
      { label: 'Purchase Orders', value: '128', note: '18 awaiting authorization', status: 'Active', color: 'text-blue-500' },
      { label: 'Qualified Suppliers', value: '64', note: '98.4% SLA performance', status: 'Qualified', color: 'text-emerald-500' },
      { label: 'On-time Delivery', value: '96.2%', note: '+2.4% this quarter', status: 'On Target', color: 'text-emerald-500' },
      { label: 'Approval Time', value: '1.8 days', note: '-0.4 days vs last month', status: 'Improving', color: 'text-sky-500' },
    ],
    chart: {
      title: 'Procurement Spend & Orders',
      description: 'Monthly purchase order value and fulfilled volume',
      range: 'JAN – OCT FY24',
      primaryLabel: 'PO value',
      secondaryLabel: 'Orders fulfilled',
      points: [
        { period: 'Jan', primary: 52, secondary: 45 }, { period: 'Feb', primary: 58, secondary: 51 },
        { period: 'Mar', primary: 63, secondary: 57 }, { period: 'Apr', primary: 60, secondary: 55 },
        { period: 'May', primary: 68, secondary: 60 }, { period: 'Jun', primary: 73, secondary: 66 },
        { period: 'Jul', primary: 71, secondary: 69 }, { period: 'Aug', primary: 82, secondary: 73 },
        { period: 'Sep', primary: 87, secondary: 79 }, { period: 'Oct', primary: 93, secondary: 85 },
      ],
      summary: '128 active POs · average approval latency 1.8 days',
    },
    allocation: {
      title: 'Supplier Allocation',
      description: 'Committed PO value by supplier group',
      totalLabel: 'COMMITTED',
      total: '$148k',
      items: [
        { label: 'Manufacturing', percent: 42, amount: '$62.1k', color: '#2563eb' },
        { label: 'Logistics', percent: 28, amount: '$41.4k', color: '#38bdf8' },
        { label: 'R&D', percent: 18, amount: '$26.6k', color: '#8b5cf6' },
        { label: 'Corporate', percent: 12, amount: '$17.9k', color: '#fbbf24' },
      ],
    },
  },
  'Finance & Ledger': {
    description: 'Track cash position, ledger health and financial performance.',
    metrics: [
      { label: 'Total Revenue', value: '$248,650', note: '+14.2% quarter over quarter', status: 'On Target', color: 'text-emerald-500' },
      { label: 'Operating Expenses', value: '$84,320', note: '-3.1% vs budget', status: 'Under Cap', color: 'text-sky-500' },
      { label: 'Accounts Receivable', value: '$126,400', note: '42 invoices outstanding', status: 'Monitor', color: 'text-amber-500' },
      { label: 'Accounts Payable', value: '$72,650', note: '18 due this week', status: 'Scheduled', color: 'text-blue-500' },
      { label: 'Operating Margin', value: '66.1%', note: '+3.4% above target', status: 'Healthy', color: 'text-emerald-500' },
      { label: 'Ledger Reconciled', value: '98.6%', note: 'Last sync 10:41 AM', status: 'Synced', color: 'text-violet-500' },
    ],
    chart: {
      title: 'Revenue & Expense Ledger',
      description: 'Monthly income and expense movement',
      range: 'JAN – OCT FY24',
      primaryLabel: 'Revenue ($k)',
      secondaryLabel: 'Expenses ($k)',
      points: [
        { period: 'Jan', primary: 62, secondary: 39 }, { period: 'Feb', primary: 67, secondary: 42 },
        { period: 'Mar', primary: 72, secondary: 41 }, { period: 'Apr', primary: 71, secondary: 43 },
        { period: 'May', primary: 77, secondary: 46 }, { period: 'Jun', primary: 81, secondary: 45 },
        { period: 'Jul', primary: 79, secondary: 48 }, { period: 'Aug', primary: 85, secondary: 49 },
        { period: 'Sep', primary: 89, secondary: 51 }, { period: 'Oct', primary: 95, secondary: 50 },
      ],
      summary: '66.1% operating margin · $1.14M trailing EBITDA',
    },
    allocation: {
      title: 'Expense Breakdown',
      description: 'Operating spend by cost center',
      totalLabel: 'THIS QUARTER',
      total: '$84.3k',
      items: [
        { label: 'Operations', percent: 38, amount: '$32.0k', color: '#2563eb' },
        { label: 'Technology', percent: 27, amount: '$22.8k', color: '#38bdf8' },
        { label: 'Logistics', percent: 21, amount: '$17.7k', color: '#8b5cf6' },
        { label: 'Corporate', percent: 14, amount: '$11.8k', color: '#fbbf24' },
      ],
    },
  },
  'Inventory Control': {
    description: 'Review stock levels, turnover and replenishment risks.',
    metrics: [
      { label: 'Inventory Valuation', value: '$512,800', note: 'Across 4 active hubs', status: '4 Hubs', color: 'text-violet-500' },
      { label: 'Active SKUs', value: '8,420', note: '97.8% catalog coverage', status: 'Tracked', color: 'text-blue-500' },
      { label: 'Low Stock Alerts', value: '3', note: 'Replenishment required', status: 'Action Req.', color: 'text-rose-500' },
      { label: 'Stock Turnover', value: '4.8x', note: '+0.6x year over year', status: 'Healthy', color: 'text-emerald-500' },
      { label: 'Fulfillment Rate', value: '98.7%', note: 'Across all warehouses', status: 'On Target', color: 'text-sky-500' },
      { label: 'Days on Hand', value: '22 days', note: 'Target range: 18–26', status: 'In Range', color: 'text-amber-500' },
    ],
    chart: {
      title: 'Inventory Health by Category',
      description: 'Stock availability compared with replenishment targets',
      range: 'CURRENT PERIOD',
      primaryLabel: 'Available stock',
      secondaryLabel: 'Safety stock',
      points: [
        { period: 'Raw', primary: 72, secondary: 48 }, { period: 'Parts', primary: 61, secondary: 46 },
        { period: 'Finish', primary: 88, secondary: 54 }, { period: 'Safety', primary: 45, secondary: 60 },
        { period: 'Tools', primary: 79, secondary: 50 }, { period: 'MRO', primary: 67, secondary: 43 },
      ],
      summary: '8,420 active SKUs · 3 items below safety stock',
    },
    allocation: {
      title: 'Inventory by Category',
      description: 'Stock value across product groups',
      totalLabel: 'ON HAND',
      total: '$512.8k',
      items: [
        { label: 'Components', percent: 36, amount: '$184.6k', color: '#2563eb' },
        { label: 'Finished Goods', percent: 31, amount: '$158.9k', color: '#38bdf8' },
        { label: 'Raw Materials', percent: 21, amount: '$107.7k', color: '#8b5cf6' },
        { label: 'MRO & Safety', percent: 12, amount: '$61.6k', color: '#fbbf24' },
      ],
    },
  },
  'Warehouse (WMS)': {
    description: 'Monitor inbound, outbound and fulfillment center performance.',
    metrics: [
      { label: 'Shipments Today', value: '1,284', note: 'Across 4 hubs', status: 'Active', color: 'text-blue-500' },
      { label: 'Inbound Loads', value: '42', note: '11 arrivals expected', status: 'Receiving', color: 'text-sky-500' },
      { label: 'Outbound Orders', value: '86', note: 'Ready for dispatch', status: 'Picking', color: 'text-violet-500' },
      { label: 'Space Utilization', value: '78.4%', note: 'Target below 85%', status: 'In Range', color: 'text-emerald-500' },
      { label: 'Pick Accuracy', value: '99.2%', note: '+0.8% month over month', status: 'Excellent', color: 'text-emerald-500' },
      { label: 'On-time Dispatch', value: '96.4%', note: 'Last 30 days', status: 'On Target', color: 'text-amber-500' },
    ],
    chart: {
      title: 'Warehouse Throughput',
      description: 'Inbound and outbound volume by distribution hub',
      range: 'THIS WEEK',
      primaryLabel: 'Outbound',
      secondaryLabel: 'Inbound',
      points: [
        { period: 'East', primary: 90, secondary: 63 }, { period: 'West', primary: 74, secondary: 55 },
        { period: 'Central', primary: 81, secondary: 66 }, { period: 'South', primary: 61, secondary: 48 },
        { period: 'North', primary: 69, secondary: 52 },
      ],
      summary: '1,284 shipments · 99.2% pick accuracy',
    },
    allocation: {
      title: 'Warehouse Capacity',
      description: 'Occupied floor capacity by distribution hub',
      totalLabel: 'TOTAL UTILIZED',
      total: '78.4%',
      items: [
        { label: 'Hub East', percent: 34, amount: '84%', color: '#2563eb' },
        { label: 'Hub West', percent: 28, amount: '76%', color: '#38bdf8' },
        { label: 'Central', percent: 22, amount: '72%', color: '#8b5cf6' },
        { label: 'South Hub', percent: 16, amount: '69%', color: '#fbbf24' },
      ],
    },
  },
  'Sales & Orders': {
    description: 'Track order intake, fulfillment and customer revenue trends.',
    metrics: [
      { label: 'Gross Order Value', value: '$248,650', note: '+14.2% this quarter', status: 'On Target', color: 'text-emerald-500' },
      { label: 'Orders Fulfilled', value: '1,126', note: '94 awaiting dispatch', status: 'Processing', color: 'text-blue-500' },
      { label: 'Average Order Value', value: '$220.83', note: '+5.6% quarter over quarter', status: 'Growing', color: 'text-violet-500' },
      { label: 'Return Rate', value: '2.4%', note: '-0.6% this month', status: 'Improving', color: 'text-sky-500' },
      { label: 'Active Customers', value: '4,820', note: '318 new this month', status: 'Growing', color: 'text-amber-500' },
      { label: 'Conversion Rate', value: '6.8%', note: '+1.2% month over month', status: 'Healthy', color: 'text-emerald-500' },
    ],
    chart: {
      title: 'Sales & Fulfillment Trend',
      description: 'Order revenue and completed fulfillment',
      range: 'JAN – OCT FY24',
      primaryLabel: 'Revenue',
      secondaryLabel: 'Orders fulfilled',
      points: [
        { period: 'Jan', primary: 51, secondary: 42 }, { period: 'Feb', primary: 56, secondary: 48 },
        { period: 'Mar', primary: 62, secondary: 53 }, { period: 'Apr', primary: 59, secondary: 52 },
        { period: 'May', primary: 68, secondary: 61 }, { period: 'Jun', primary: 73, secondary: 65 },
        { period: 'Jul', primary: 70, secondary: 67 }, { period: 'Aug', primary: 82, secondary: 74 },
        { period: 'Sep', primary: 88, secondary: 81 }, { period: 'Oct', primary: 95, secondary: 89 },
      ],
      summary: '1,126 fulfilled orders · $220.83 average order value',
    },
    allocation: {
      title: 'Order Mix',
      description: 'Order value by sales channel',
      totalLabel: 'ORDER VALUE',
      total: '$248.7k',
      items: [
        { label: 'Direct Sales', percent: 39, amount: '$96.9k', color: '#2563eb' },
        { label: 'Online Store', percent: 32, amount: '$79.6k', color: '#38bdf8' },
        { label: 'Partners', percent: 19, amount: '$47.2k', color: '#8b5cf6' },
        { label: 'Renewals', percent: 10, amount: '$24.9k', color: '#fbbf24' },
      ],
    },
  },
  'Supply Chain': {
    description: 'Follow supplier performance, freight spend and delivery risk.',
    metrics: [
      { label: 'On-time Delivery', value: '96.2%', note: '+2.4% this quarter', status: 'On Target', color: 'text-emerald-500' },
      { label: 'In Transit', value: '48 loads', note: '12 due within 24 hours', status: 'Moving', color: 'text-blue-500' },
      { label: 'Active Suppliers', value: '64', note: '98.4% SLA compliance', status: 'Qualified', color: 'text-violet-500' },
      { label: 'Freight Spend', value: '$28,420', note: '-4.2% vs budget', status: 'Under Cap', color: 'text-sky-500' },
      { label: 'Average Lead Time', value: '4.6 days', note: '-0.8 days month over month', status: 'Improving', color: 'text-amber-500' },
      { label: 'Stockout Risks', value: '3', note: 'Mitigation plans active', status: 'Action Req.', color: 'text-rose-500' },
    ],
    chart: {
      title: 'Supply Chain Delivery Performance',
      description: 'On-time delivery and inbound loads by week',
      range: 'LAST 10 WEEKS',
      primaryLabel: 'On-time delivery',
      secondaryLabel: 'Inbound loads',
      points: [
        { period: 'W1', primary: 72, secondary: 54 }, { period: 'W2', primary: 75, secondary: 59 },
        { period: 'W3', primary: 79, secondary: 62 }, { period: 'W4', primary: 76, secondary: 58 },
        { period: 'W5', primary: 81, secondary: 66 }, { period: 'W6', primary: 84, secondary: 70 },
        { period: 'W7', primary: 86, secondary: 68 }, { period: 'W8', primary: 89, secondary: 74 },
        { period: 'W9', primary: 92, secondary: 81 }, { period: 'W10', primary: 96, secondary: 85 },
      ],
      summary: '96.2% on-time delivery · average lead time 4.6 days',
    },
    allocation: {
      title: 'Freight Allocation',
      description: 'Logistics spend by transport mode',
      totalLabel: 'THIS PERIOD',
      total: '$28.4k',
      items: [
        { label: 'Ground Freight', percent: 44, amount: '$12.5k', color: '#2563eb' },
        { label: 'Air Freight', percent: 24, amount: '$6.8k', color: '#38bdf8' },
        { label: 'Ocean Freight', percent: 20, amount: '$5.7k', color: '#8b5cf6' },
        { label: 'Last Mile', percent: 12, amount: '$3.4k', color: '#fbbf24' },
      ],
    },
  },
  'Human Resources': {
    description: 'Review workforce levels, attendance and people operations.',
    metrics: [
      { label: 'Total Headcount', value: '642', note: 'Across 8 departments', status: 'Active', color: 'text-blue-500' },
      { label: 'Present Today', value: '618', note: '24 on approved leave', status: '96.3%', color: 'text-emerald-500' },
      { label: 'Open Positions', value: '18', note: '6 interviews scheduled', status: 'Hiring', color: 'text-violet-500' },
      { label: 'Monthly Payroll', value: '$1.28M', note: 'Next run in 4 days', status: 'Scheduled', color: 'text-sky-500' },
      { label: 'Attrition Rate', value: '2.1%', note: '-0.3% this quarter', status: 'Improving', color: 'text-amber-500' },
      { label: 'Training Complete', value: '92.4%', note: 'Compliance courses', status: 'On Track', color: 'text-emerald-500' },
    ],
    chart: {
      title: 'Workforce & Attendance',
      description: 'Monthly headcount and attendance rate',
      range: 'JAN – OCT FY24',
      primaryLabel: 'Headcount',
      secondaryLabel: 'Attendance',
      points: [
        { period: 'Jan', primary: 58, secondary: 83 }, { period: 'Feb', primary: 60, secondary: 85 },
        { period: 'Mar', primary: 62, secondary: 82 }, { period: 'Apr', primary: 64, secondary: 87 },
        { period: 'May', primary: 66, secondary: 89 }, { period: 'Jun', primary: 69, secondary: 86 },
        { period: 'Jul', primary: 72, secondary: 91 }, { period: 'Aug', primary: 75, secondary: 92 },
        { period: 'Sep', primary: 77, secondary: 90 }, { period: 'Oct', primary: 80, secondary: 96 },
      ],
      summary: '642 team members · 96.3% present today',
    },
    allocation: {
      title: 'Workforce by Department',
      description: 'Current headcount distribution',
      totalLabel: 'EMPLOYEES',
      total: '642',
      items: [
        { label: 'Manufacturing', percent: 36, amount: '231', color: '#2563eb' },
        { label: 'Operations', percent: 28, amount: '180', color: '#38bdf8' },
        { label: 'Technology', percent: 22, amount: '141', color: '#8b5cf6' },
        { label: 'Corporate', percent: 14, amount: '90', color: '#fbbf24' },
      ],
    },
  },
  Manufacturing: {
    description: 'Monitor production throughput, equipment efficiency and quality.',
    metrics: [
      { label: 'Units Produced', value: '12,840', note: '+8.6% vs last month', status: 'On Target', color: 'text-blue-500' },
      { label: 'Overall Equipment Effectiveness', value: '99.2%', note: '+1.4% this quarter', status: 'Excellent', color: 'text-emerald-500' },
      { label: 'Open Work Orders', value: '128', note: '18 awaiting materials', status: 'Active', color: 'text-violet-500' },
      { label: 'Defect Rate', value: '0.8%', note: '-0.3% month over month', status: 'Improving', color: 'text-sky-500' },
      { label: 'Downtime Today', value: '2.4 hrs', note: 'Below 3-hour target', status: 'In Range', color: 'text-amber-500' },
      { label: 'Capacity Used', value: '84.0%', note: 'Across 3 production lines', status: 'On Target', color: 'text-emerald-500' },
    ],
    chart: {
      title: 'Production Output vs Target',
      description: 'Daily completed units across production lines',
      range: 'LAST 10 DAYS',
      primaryLabel: 'Actual output',
      secondaryLabel: 'Production target',
      points: [
        { period: 'D1', primary: 63, secondary: 68 }, { period: 'D2', primary: 69, secondary: 70 },
        { period: 'D3', primary: 74, secondary: 72 }, { period: 'D4', primary: 71, secondary: 73 },
        { period: 'D5', primary: 79, secondary: 75 }, { period: 'D6', primary: 83, secondary: 78 },
        { period: 'D7', primary: 81, secondary: 80 }, { period: 'D8', primary: 88, secondary: 82 },
        { period: 'D9', primary: 91, secondary: 84 }, { period: 'D10', primary: 96, secondary: 86 },
      ],
      summary: '12,840 units produced · 0.8% defect rate',
    },
    allocation: {
      title: 'Production by Line',
      description: 'Output share across active manufacturing lines',
      totalLabel: 'OUTPUT',
      total: '12.8k',
      items: [
        { label: 'Robotics Unit', percent: 38, amount: '4.9k', color: '#2563eb' },
        { label: 'Assembly Line A', percent: 29, amount: '3.7k', color: '#38bdf8' },
        { label: 'Assembly Line B', percent: 21, amount: '2.7k', color: '#8b5cf6' },
        { label: 'Finishing', percent: 12, amount: '1.5k', color: '#fbbf24' },
      ],
    },
  },
  'Reports & BI': {
    description: 'Check analytics freshness, scheduled reports and data quality.',
    metrics: [
      { label: 'Reports Available', value: '42', note: '12 shared with your team', status: 'Ready', color: 'text-blue-500' },
      { label: 'Last Data Sync', value: '2 min ago', note: 'All sources responding', status: 'Synced', color: 'text-emerald-500' },
      { label: 'Active Dashboards', value: '18', note: '6 viewed today', status: 'Active', color: 'text-violet-500' },
      { label: 'KPI Exceptions', value: '3', note: 'Requires review', status: 'Action Req.', color: 'text-rose-500' },
      { label: 'Data Coverage', value: '98.4%', note: 'Across connected modules', status: 'Healthy', color: 'text-sky-500' },
      { label: 'Scheduled Reports', value: '16', note: 'Next delivery at 2:00 PM', status: 'Scheduled', color: 'text-amber-500' },
    ],
    chart: {
      title: 'Analytics Usage & Data Quality',
      description: 'Report runs and data validation score',
      range: 'LAST 10 WEEKS',
      primaryLabel: 'Report activity',
      secondaryLabel: 'Data quality',
      points: [
        { period: 'W1', primary: 44, secondary: 75 }, { period: 'W2', primary: 49, secondary: 77 },
        { period: 'W3', primary: 54, secondary: 79 }, { period: 'W4', primary: 52, secondary: 78 },
        { period: 'W5', primary: 61, secondary: 82 }, { period: 'W6', primary: 66, secondary: 84 },
        { period: 'W7', primary: 70, secondary: 86 }, { period: 'W8', primary: 78, secondary: 89 },
        { period: 'W9', primary: 84, secondary: 92 }, { period: 'W10', primary: 93, secondary: 98 },
      ],
      summary: '42 available reports · 98.4% data coverage',
    },
    allocation: {
      title: 'Data Sources',
      description: 'Connected data by operational area',
      totalLabel: 'CONNECTED',
      total: '98.4%',
      items: [
        { label: 'Finance', percent: 32, amount: '100%', color: '#2563eb' },
        { label: 'Operations', percent: 28, amount: '98%', color: '#38bdf8' },
        { label: 'Inventory', percent: 24, amount: '97%', color: '#8b5cf6' },
        { label: 'People & Sales', percent: 16, amount: '96%', color: '#fbbf24' },
      ],
    },
  },
};

/* 2. ERP Prototype: Executive dashboard and interactive operations */
function ErpInteractivePreview() {
  const [activeModule, setActiveModule] = useState<ErpModuleName>('Executive Overview');
  const [refreshed, setRefreshed] = useState(false);
  const [reorderedItems, setReorderedItems] = useState<string[]>([]);
  const [vouchers, setVouchers] = useState([
    { id: 'PO-4081', dept: 'Warehouse Logistics', item: 'Dock Conveyor Replacement', originator: 'E. Harrison', amount: '$3,240.00', status: 'Pending' },
    { id: 'PO-4082', dept: 'Cloud Infrastructure', item: 'Q4 Dedicated GPU Nodes', originator: 'S. Lindqvist', amount: '$1,850.00', status: 'Pending' },
    { id: 'PO-4085', dept: 'Heavy Machinery Spares', item: 'Critical Hydraulic Pumps', originator: 'V. Kulkarni', amount: '$14,500.00', status: 'Pending' },
  ]);

  const setStatus = (id: string, status: 'Approved' | 'Review') => {
    setVouchers((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
  };

  const modules: Array<{ label: ErpModuleName; icon: LucideIcon; badge?: string }> = [
    { label: 'Executive Overview', icon: LayoutDashboard },
    { label: 'Procurement', icon: ShoppingCart, badge: '12 RFQ' },
    { label: 'Finance & Ledger', icon: CircleDollarSign },
    { label: 'Inventory Control', icon: ClipboardList, badge: '3 Low' },
    { label: 'Warehouse (WMS)', icon: Warehouse },
    { label: 'Sales & Orders', icon: PackageCheck },
    { label: 'Supply Chain', icon: Truck },
    { label: 'Human Resources', icon: Users },
    { label: 'Manufacturing', icon: Factory },
    { label: 'Reports & BI', icon: BarChart3 },
  ];
  const moduleData = ERP_DASHBOARD_DATA[activeModule];
  let allocationStart = 0;
  const allocationGradient = moduleData.allocation.items
    .map((item) => {
      const start = allocationStart;
      allocationStart += item.percent;
      return `${item.color} ${start}% ${allocationStart}%`;
    })
    .join(', ');
  const inventoryAlerts = [
    { sku: 'IND-SEN-8849', name: 'Industrial Sensor Pack v2', location: 'Hub East A-14', left: 4, minimum: 25 },
    { sku: 'PN-VLV-4091', name: 'Pneumatic Valve #4 (High Temp)', location: 'Plant Central B-02', left: 12, minimum: 50 },
    { sku: 'SRV-CTR-9022', name: 'Servo Motor Controller 60A', location: 'Warehouse West C-08', left: 2, minimum: 15 },
  ];
  const auditEvents = [
    { label: 'LEDGER ACC-402', time: '10:41:02', title: 'AP Invoice 3-Way Match Passed', detail: 'Apex Foundry LLC · PO matched with Goods Receipt #GRN-9982, 0 variance.', amount: '+$18,920.00', status: 'POSTED' },
    { label: 'INVENTORY WMS', time: '10:38:44', title: 'Bulk Transfer Cleared Gate 4', detail: 'Shipment #TR-0814 received at East Distribution Center · 420 units checked in.', amount: '420 UNITS', status: 'VERIFIED' },
    { label: 'BANK FEED SEC', time: '10:32:19', title: 'ACH Wire Batch Released', detail: 'Treasury batch #WIRE-2024-X4 reconciled with institutional clearing.', amount: '-$124,300.00', status: 'ACKNOWLEDGED' },
    { label: 'SECURITY AUDIT', time: '10:27:08', title: 'Privileged Access Granted', detail: 'Administrator master-ledger audit checkpoint · hardware token verified.', amount: 'SHA-256 OK', status: 'ENCRYPTED' },
  ];

  return (
    <div
      data-testid="erp-dashboard"
      className="overflow-hidden rounded-xl border border-wvx-border bg-wvx-canvas text-wvx-text"
    >
      <div className="flex min-h-[680px]">
        <aside className="hidden w-52 shrink-0 border-r border-wvx-border bg-wvx-surface p-3 lg:block">
          <div className="mb-4 flex items-center gap-2 px-2 py-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-wide">CORE ERP</div>
              <div className="text-[9px] text-wvx-muted">ENTERPRISE ENGINE</div>
            </div>
          </div>
          <div className="mb-2 px-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-wvx-muted">
            Operations Architecture
          </div>
          <nav className="space-y-1" aria-label="ERP modules">
            {modules.map(({ label, icon: Icon, badge }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveModule(label)}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[10px] transition-colors ${
                  activeModule === label
                    ? 'bg-blue-600 text-white'
                    : 'text-wvx-secondary hover:bg-wvx-canvas-alt hover:text-wvx-text'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{label}</span>
                {badge && <span className="rounded bg-wvx-canvas/20 px-1 py-0.5 text-[8px]">{badge}</span>}
              </button>
            ))}
          </nav>
          <div className="mt-6 border-t border-wvx-border pt-3">
            <div className="flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] text-wvx-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> System secure
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-wvx-border bg-wvx-surface px-4 py-3">
            <div className="flex flex-wrap items-center gap-2 text-[10px]">
              <button type="button" className="inline-flex items-center gap-1 rounded-md border border-wvx-border px-2 py-1.5 text-wvx-secondary">
                Global Corp <ChevronDown className="h-3 w-3" />
              </button>
              <button type="button" className="inline-flex items-center gap-1 rounded-md border border-wvx-border px-2 py-1.5 text-wvx-secondary">
                FY 2024-25 Q3 <ChevronDown className="h-3 w-3" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 text-[9px] text-emerald-500 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online · 24ms
              </span>
              <button
                type="button"
                onClick={() => setRefreshed(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1.5 text-[10px] font-semibold text-white hover:bg-blue-700"
              >
                <RefreshCw className="h-3 w-3" /> {refreshed ? 'Data Refreshed' : 'Refresh Data'}
              </button>
            </div>
          </header>

          <nav className="flex gap-1 overflow-x-auto border-b border-wvx-border bg-wvx-surface p-2 lg:hidden" aria-label="ERP modules">
            {modules.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveModule(label)}
                aria-pressed={activeModule === label}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-2 text-[9px] ${
                  activeModule === label
                    ? 'bg-blue-600 text-white'
                    : 'text-wvx-secondary hover:bg-wvx-canvas-alt'
                }`}
              >
                <Icon className="h-3 w-3" /> {label}
              </button>
            ))}
          </nav>

          <main className="space-y-4 p-4 md:p-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="mb-1 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                  CORE ENTERPRISE ENGINE V4.12 <span className="text-wvx-muted">· SYNCED LIVE</span>
                </div>
                <h2 className="font-display text-xl font-bold tracking-tight md:text-2xl">
                  Good Morning, Administrator
                </h2>
                <p className="mt-1 text-xs text-wvx-secondary">
                  {moduleData.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[9px] text-wvx-secondary">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-wvx-border px-2 py-1.5">
                  <CalendarDays className="h-3 w-3" /> November 27, 2026
                </span>
                <button type="button" aria-label="Export executive summary" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-md border border-wvx-border px-2 py-1.5 hover:border-blue-500">
                  <Download className="h-3 w-3" /><span className="hidden sm:inline">Export Summary</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 xl:grid-cols-3 2xl:grid-cols-6">
              {moduleData.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-wvx-border bg-wvx-surface p-3">
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-[9px] font-medium text-wvx-secondary">{metric.label}</span>
                    <span className={`rounded px-1 py-0.5 text-[8px] font-semibold ${metric.color} bg-wvx-canvas-alt`}>
                      {metric.status}
                    </span>
                  </div>
                  <div className="mt-2 text-lg font-bold tabular-nums md:text-xl">{metric.value}</div>
                  <div className="mt-1 truncate text-[8px] text-wvx-muted">{metric.note}</div>
                </div>
              ))}
            </div>

            <section className="grid gap-3 md:grid-cols-3" aria-label="Operational facilities">
              {[
                { label: 'Discrete Unit 04', title: 'Advanced Robotics Workcell', status: '99.2% OEE', icon: Factory, color: 'from-slate-950 to-blue-950' },
                { label: 'Hub East Distribution', title: 'Automated Fulfillment Center', status: '98.7% Velocity', icon: Warehouse, color: 'from-slate-950 to-cyan-950' },
                { label: 'Quality Engineering', title: 'Metrology & Assay Labs', status: 'Zero Rejects', icon: ShieldCheck, color: 'from-slate-950 to-violet-950' },
              ].map(({ label, title, status, icon: Icon, color }) => (
                <div key={label} className={`relative flex min-h-28 items-end overflow-hidden rounded-lg bg-gradient-to-br ${color} p-4 text-white`}>
                  <Icon className="absolute right-4 top-3 h-12 w-12 text-white/15" />
                  <div className="relative min-w-0">
                    <div className="text-[8px] uppercase tracking-[0.16em] text-white/70">{label}</div>
                    <div className="mt-1 text-xs font-semibold">{title}</div>
                    <span className="mt-2 inline-flex rounded bg-blue-500 px-2 py-1 text-[8px] font-semibold">{status}</span>
                  </div>
                </div>
              ))}
            </section>

            <div className="grid gap-3 xl:grid-cols-5">
              <section className="rounded-lg border border-wvx-border bg-wvx-surface p-4 xl:col-span-3">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">{moduleData.chart.title}</h3>
                    <p className="mt-1 text-[9px] text-wvx-secondary">{moduleData.chart.description}</p>
                  </div>
                  <span className="text-[9px] text-wvx-muted">{moduleData.chart.range}</span>
                </div>
                <div className="mb-2 flex gap-3 text-[8px] text-wvx-secondary">
                  <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-blue-600" /> {moduleData.chart.primaryLabel}</span>
                  <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-blue-200" /> {moduleData.chart.secondaryLabel}</span>
                </div>
                <div className="flex h-36 items-end justify-between gap-1 border-b border-wvx-border px-1">
                  {moduleData.chart.points.map((item) => (
                    <div key={item.period} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <div className="flex h-[88%] w-full items-end justify-center gap-0.5">
                        <div className="w-2/5 rounded-t-sm bg-blue-600" style={{ height: `${item.primary}%` }} title={`${item.period}: ${moduleData.chart.primaryLabel}`} />
                        <div className="w-2/5 rounded-t-sm bg-blue-200" style={{ height: `${item.secondary}%` }} title={`${item.period}: ${moduleData.chart.secondaryLabel}`} />
                      </div>
                      <span className="pb-1 text-[8px] text-wvx-muted">{item.period}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-[9px] text-wvx-secondary">
                  {moduleData.chart.summary}
                </div>
              </section>

              <section className="rounded-lg border border-wvx-border bg-wvx-surface p-4 xl:col-span-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">{moduleData.allocation.title}</h3>
                    <p className="mt-1 text-[9px] text-wvx-secondary">{moduleData.allocation.description}</p>
                  </div>
                  <span className="text-[9px] text-wvx-muted">{moduleData.allocation.items.length} CATEGORIES</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-5">
                  <div className="relative h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${allocationGradient})` }}>
                    <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-wvx-surface">
                      <span className="text-sm font-bold">{moduleData.allocation.total}</span><span className="text-[8px] text-wvx-muted">{moduleData.allocation.totalLabel}</span>
                    </div>
                  </div>
                  <div className="min-w-[130px] flex-1 space-y-2">
                    {moduleData.allocation.items.map((allocation) => (
                      <div key={allocation.label} className="flex items-center gap-2 text-[9px]">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: allocation.color }} />
                        <span className="min-w-0 flex-1 truncate text-wvx-secondary">{allocation.label}</span>
                        <span className="font-semibold">{allocation.percent}%</span>
                        <span className="w-10 text-right text-wvx-muted">{allocation.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-wvx-border pt-3 text-[9px] text-wvx-secondary">
                  <Truck className="h-3.5 w-3.5 text-blue-600" /> {moduleData.allocation.description}
                </div>
              </section>
            </div>

            <section className="overflow-hidden rounded-lg border border-wvx-border bg-wvx-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wvx-border p-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold">Pending Executive Authorization</h3>
                  <span className="rounded bg-rose-500/10 px-1.5 py-1 text-[8px] font-semibold text-rose-500">3 HIGH TIER</span>
                </div>
                <button type="button" onClick={() => setActiveModule('Procurement')} className="text-[9px] font-medium text-blue-600 hover:underline">
                  View Procurement →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[660px] text-left text-[9px]">
                  <thead className="bg-wvx-canvas-alt text-[8px] uppercase tracking-wide text-wvx-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium">PO Voucher</th>
                      <th className="px-3 py-2 font-medium">Cost Center / Department</th>
                      <th className="px-3 py-2 font-medium">Valuation</th>
                      <th className="px-3 py-2 font-medium">Originator</th>
                      <th className="px-3 py-2 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-wvx-border">
                    {vouchers.map((voucher) => (
                      <tr key={voucher.id} className="hover:bg-wvx-canvas-alt/60">
                        <td className="whitespace-nowrap px-3 py-2.5 font-mono font-semibold text-blue-600">{voucher.id}</td>
                        <td className="px-3 py-2.5">
                          <div className="font-medium">{voucher.dept}</div><div className="text-wvx-muted">{voucher.item}</div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5 font-semibold">{voucher.amount}</td>
                        <td className="whitespace-nowrap px-3 py-2.5 text-wvx-secondary">{voucher.originator}</td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          {voucher.status === 'Pending' ? (
                            <div className="flex gap-1.5">
                              <button type="button" onClick={() => setStatus(voucher.id, 'Approved')} aria-label={`Approve ${voucher.id}`} className="rounded bg-emerald-500/10 px-2 py-1 font-semibold text-emerald-600 hover:bg-emerald-500/20">Approve</button>
                              <button type="button" onClick={() => setStatus(voucher.id, 'Review')} aria-label={`Review ${voucher.id}`} className="rounded border border-wvx-border px-2 py-1 text-wvx-secondary hover:border-blue-500">Review</button>
                            </div>
                          ) : (
                            <span className={`inline-flex items-center gap-1 font-semibold ${voucher.status === 'Approved' ? 'text-emerald-600' : 'text-amber-600'}`}>
                              <Check className="h-3 w-3" /> {voucher.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-wvx-border px-3 py-2 text-[8px] text-wvx-muted">
                <span>Authorization threshold requires executive approval above $10k.</span>
                <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Sample data · Not connected to live ERP</span>
              </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-wvx-border bg-wvx-surface">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-wvx-border p-3">
                <div>
                  <h3 className="text-sm font-semibold">Inventory Threshold Alerts</h3>
                  <p className="mt-1 text-[9px] text-wvx-secondary">
                    SKUs below replenishment limits across regional distribution centers.
                  </p>
                </div>
                <span className="rounded bg-rose-500/10 px-2 py-1 text-[8px] font-semibold text-rose-500">3 CRITICAL · LEAD &lt;48H</span>
              </div>
              <div className="divide-y divide-wvx-border">
                {inventoryAlerts.map((item, index) => {
                  const isQueued = reorderedItems.includes(item.sku);
                  const icons = [PackageCheck, Factory, Warehouse];
                  const ItemIcon = icons[index];
                  return (
                    <div key={item.sku} className="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-wvx-canvas-alt text-wvx-accent">
                          <ItemIcon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium">{item.name}</div>
                          <div className="mt-0.5 text-[9px] text-wvx-muted">SKU: {item.sku} · {item.location}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right text-[9px]">
                          <div className="font-semibold text-rose-500">{item.left} left</div>
                          <div className="text-wvx-muted">Minimum: {item.minimum}</div>
                        </div>
                        <button
                          type="button"
                          disabled={isQueued}
                          onClick={() => setReorderedItems((current) => [...current, item.sku])}
                          className="rounded-md border border-wvx-border px-2.5 py-1.5 text-[9px] font-medium text-wvx-accent hover:border-wvx-accent disabled:cursor-default disabled:opacity-60"
                        >
                          {isQueued ? 'Reorder queued' : 'Reorder'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-wvx-border px-3 py-2 text-[8px] text-wvx-muted">
                <span>Automated RFQ generation configured via EDI 850.</span>
                <button
                  type="button"
                  onClick={() => setReorderedItems(inventoryAlerts.map((item) => item.sku))}
                  className="font-semibold text-wvx-accent hover:underline"
                >
                  Queue All Reorders
                </button>
              </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-wvx-border bg-wvx-surface">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-wvx-border p-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">Audit Timeline &amp; Live Synchronizations</h3>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-1 text-[8px] font-semibold text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> STREAM ACTIVE
                    </span>
                  </div>
                  <p className="mt-1 text-[9px] text-wvx-secondary">
                    Double-entry reconciliation, EDI interchanges and ERP node state transitions.
                  </p>
                </div>
                <span className="font-mono text-[8px] text-wvx-muted">Kafka Broker ID: 0x48FA_US_EAST</span>
              </div>
              <div className="divide-y divide-wvx-border">
                {auditEvents.map((event) => (
                  <div key={event.label} className="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[8px] font-semibold uppercase tracking-wide text-wvx-accent">
                        <span>{event.label}</span><span className="text-wvx-muted">{event.time}</span>
                      </div>
                      <div className="mt-1 text-xs font-medium">{event.title}</div>
                      <p className="mt-0.5 text-[9px] text-wvx-secondary">{event.detail}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-[10px] font-semibold">{event.amount}</div>
                      <div className="mt-1 text-[8px] text-emerald-600">{event.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

function ErpPrototype() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-wvx-text">WEVAXIO Core ERP</h2>
          <p className="mt-1 text-xs text-wvx-muted">
            Complete dashboard preview with finance, procurement, inventory and audit sections.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://stitch.google.com/preview/2486208881520760295?node-id=166c6b967745477aae88fc1eaf46fe85"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border px-3 py-2 text-xs font-medium text-wvx-secondary hover:border-blue-600"
          >
            Open Stitch <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <ErpInteractivePreview />

      <details className="overflow-hidden rounded-xl border border-wvx-border bg-wvx-surface">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-wvx-text hover:text-wvx-accent">
          View Stitch prototype screenshot
        </summary>
        <div className="border-t border-wvx-border p-3">
          <img
            src="/prototypes/wevaxio-erp-dashboard.png"
            alt="Screenshot of the WEVAXIO Core ERP dashboard from the Stitch prototype"
            className="mx-auto h-auto w-full max-w-[740px] rounded-lg"
            loading="lazy"
          />
        </div>
      </details>
    </div>
  );
}

/* 3. School Management Prototype: Attendance & Fee Ledger */
function SchoolPrototype() {
  const [tab, setTab] = useState<'attendance' | 'fees'>('attendance');
  const [students, setStudents] = useState([
    { roll: '10A-01', name: 'Ananya Verma (Sample)', present: true, feeStatus: 'Paid' },
    { roll: '10A-02', name: 'Kabir Mehta (Sample)', present: true, feeStatus: 'Due ($120)' },
    { roll: '10A-03', name: 'Diya Mohanty (Sample)', present: false, feeStatus: 'Paid' },
  ]);

  const togglePresence = (roll: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.roll === roll ? { ...s, present: !s.present } : s))
    );
  };

  const markFeePaid = (roll: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.roll === roll ? { ...s, feeStatus: 'Paid' } : s))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-wvx-border bg-wvx-input p-1">
          <button
            type="button"
            onClick={() => setTab('attendance')}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              tab === 'attendance' ? 'bg-wvx-elevated text-wvx-text' : 'text-wvx-muted'
            }`}
          >
            Class Attendance
          </button>
          <button
            type="button"
            onClick={() => setTab('fees')}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              tab === 'fees' ? 'bg-wvx-elevated text-wvx-text' : 'text-wvx-muted'
            }`}
          >
            Fee Ledger
          </button>
        </div>
        <span className="font-mono text-xs text-wvx-accent">
          Present: {students.filter((s) => s.present).length}/{students.length}
        </span>
      </div>

      <div className="space-y-2">
        {students.map((s) => (
          <div
            key={s.roll}
            className="rounded-xl border border-wvx-border bg-wvx-input px-4 py-3 flex items-center justify-between gap-3"
          >
            <div>
              <span className="font-mono text-xs text-wvx-subtle mr-2">{s.roll}</span>
              <span className="text-sm font-medium text-wvx-text">{s.name}</span>
            </div>
            {tab === 'attendance' ? (
              <button
                type="button"
                onClick={() => togglePresence(s.roll)}
                className={`rounded-lg px-3 py-1 text-xs font-medium border ${
                  s.present
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500'
                    : 'border-rose-500/40 bg-rose-500/15 text-rose-500'
                }`}
              >
                {s.present ? 'Present' : 'Absent'}
              </button>
            ) : s.feeStatus === 'Paid' ? (
              <span className="text-xs font-mono text-emerald-500">Receipt Issued</span>
            ) : (
              <button
                type="button"
                onClick={() => markFeePaid(s.roll)}
                className="rounded-lg border border-wvx-accent/40 bg-wvx-elevated px-3 py-1 text-xs text-wvx-accent hover:border-wvx-accent"
              >
                Record Payment ({s.feeStatus})
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. E-Commerce Prototype: Storefront & Cart Simulator */
function EcommercePrototype() {
  const catalog = [
    { sku: 'SKU-01', name: 'Ergonomic Desk Lamp (Sample)', price: 79 },
    { sku: 'SKU-02', name: 'Mechanical Dock Hub (Sample)', price: 129 },
    { sku: 'SKU-03', name: 'Acoustic Studio Pad (Sample)', price: 45 },
  ];
  const [cart, setCart] = useState<Record<string, number>>({ 'SKU-01': 1 });

  const adjust = (sku: string, delta: number) => {
    setCart((prev) => {
      const nextVal = Math.max(0, (prev[sku] || 0) + delta);
      return { ...prev, [sku]: nextVal };
    });
  };

  const subtotal = catalog.reduce((acc, item) => acc + item.price * (cart[item.sku] || 0), 0);
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="text-wvx-muted">Interactive Headless Catalog & Cart Preview</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-wvx-accent tabular-nums">
          <ShoppingCart className="w-3.5 h-3.5" /> {totalCount} items · ${subtotal}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {catalog.map((item) => {
          const qty = cart[item.sku] || 0;
          return (
            <div key={item.sku} className="rounded-xl border border-wvx-border bg-wvx-input p-4 space-y-3">
              <div>
                <div className="font-mono text-[11px] text-wvx-subtle">{item.sku}</div>
                <div className="text-sm font-semibold text-wvx-text mt-0.5">{item.name}</div>
                <div className="font-mono text-sm text-wvx-accent mt-1 tabular-nums">${item.price}</div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-wvx-border">
                <button
                  type="button"
                  onClick={() => adjust(item.sku, -1)}
                  aria-label={`Remove ${item.name}`}
                  className="rounded-lg border border-wvx-border p-1.5 text-wvx-secondary hover:text-wvx-text"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-xs text-wvx-text tabular-nums">Qty: {qty}</span>
                <button
                  type="button"
                  onClick={() => adjust(item.sku, 1)}
                  aria-label={`Add ${item.name}`}
                  className="rounded-lg border border-wvx-accent/40 bg-wvx-elevated p-1.5 text-wvx-accent"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. Inventory Management Prototype: Multi-Warehouse Stock Thresholds */
function InventoryPrototype() {
  const [skus, setSkus] = useState([
    { code: 'INV-881', name: 'Thermal Label Rolls (Sample)', stock: 14, minThreshold: 12 },
    { code: 'INV-882', name: 'Smart IoT Sensor Module (Sample)', stock: 6, minThreshold: 10 },
    { code: 'INV-883', name: 'Shipping Cartons Pack (Sample)', stock: 38, minThreshold: 20 },
  ]);

  const updateStock = (code: string, delta: number) => {
    setSkus((prev) =>
      prev.map((item) =>
        item.code === code ? { ...item, stock: Math.max(0, item.stock + delta) } : item
      )
    );
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-wvx-muted">
        Adjust stock units to preview real-time low-stock threshold alerts:
      </div>
      <div className="space-y-2">
        {skus.map((item) => {
          const isLow = item.stock <= item.minThreshold;
          return (
            <div
              key={item.code}
              className="rounded-xl border border-wvx-border bg-wvx-input px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-wvx-accent">{item.code}</span>
                  {isLow && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 text-amber-500">
                      <AlertTriangle className="w-3 h-3" /> Reorder Needed (Min {item.minThreshold})
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-wvx-text mt-0.5">{item.name}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateStock(item.code, -2)}
                  className="rounded-lg border border-wvx-border px-2.5 py-1 text-xs font-mono text-wvx-secondary hover:text-wvx-text"
                >
                  -2
                </button>
                <span className="w-16 text-center font-mono text-sm font-semibold text-wvx-text tabular-nums">
                  {item.stock} units
                </span>
                <button
                  type="button"
                  onClick={() => updateStock(item.code, 5)}
                  className="rounded-lg border border-wvx-accent/40 bg-wvx-elevated px-2.5 py-1 text-xs font-mono text-wvx-accent"
                >
                  +5
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 6. Billing & Accounting Prototype: Live Invoice & Tax Calculator */
function BillingPrototype() {
  const [seats, setSeats] = useState(12);
  const [rate, setRate] = useState(29);
  const [taxRate, setTaxRate] = useState(18);

  const subtotal = seats * rate;
  const tax = Math.round((subtotal * taxRate) / 100);
  const total = subtotal + tax;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-7 space-y-3 rounded-xl border border-wvx-border bg-wvx-input p-4">
        <div className="text-xs font-mono text-wvx-accent">Live Invoice Line Builder</div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] text-wvx-muted mb-1">Seats / Qty</label>
            <input
              type="number"
              min={1}
              max={500}
              value={seats}
              onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-lg border border-wvx-border bg-wvx-surface px-2.5 py-1.5 font-mono text-xs text-wvx-text"
            />
          </div>
          <div>
            <label className="block text-[11px] text-wvx-muted mb-1">Unit Rate ($)</label>
            <input
              type="number"
              min={1}
              max={10000}
              value={rate}
              onChange={(e) => setRate(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-lg border border-wvx-border bg-wvx-surface px-2.5 py-1.5 font-mono text-xs text-wvx-text"
            />
          </div>
          <div>
            <label className="block text-[11px] text-wvx-muted mb-1">GST / Tax (%)</label>
            <input
              type="number"
              min={0}
              max={30}
              value={taxRate}
              onChange={(e) => setTaxRate(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-wvx-border bg-wvx-surface px-2.5 py-1.5 font-mono text-xs text-wvx-text"
            />
          </div>
        </div>
      </div>

      <div className="md:col-span-5 rounded-xl border border-wvx-accent/40 bg-wvx-elevated p-4 space-y-2 font-mono text-xs">
        <div className="flex justify-between text-wvx-secondary">
          <span>Subtotal</span>
          <span className="tabular-nums">${subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-wvx-secondary">
          <span>Tax ({taxRate}%)</span>
          <span className="tabular-nums">${tax.toLocaleString()}</span>
        </div>
        <div className="pt-2 border-t border-wvx-border flex justify-between text-sm font-bold text-wvx-text">
          <span>Invoice Total</span>
          <span className="text-wvx-accent tabular-nums">${total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

/* 7. HR Management Prototype: Internal Workforce Leave & Attendance */
function HrPrototype() {
  const [requests, setRequests] = useState([
    { id: 'LR-21', employee: 'S. Kulkarni (Operations)', dates: 'Dec 04 – Dec 05', type: 'Annual Leave', status: 'Pending' },
    { id: 'LR-22', employee: 'M. Behera (Support)', dates: 'Dec 09', type: 'Remote Work', status: 'Approved' },
  ]);

  const updateLeave = (id: string, status: string) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-wvx-muted">
        Internal Staff Leave & Attendance Approval Console (Sample Workspace):
      </div>
      <div className="space-y-2">
        {requests.map((r) => (
          <div
            key={r.id}
            className="rounded-xl border border-wvx-border bg-wvx-input px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="font-mono text-xs text-wvx-accent">
                {r.id} · {r.type}
              </div>
              <div className="text-sm font-medium text-wvx-text">
                {r.employee} — <span className="text-wvx-muted font-normal">{r.dates}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-wvx-secondary">{r.status}</span>
              <button
                type="button"
                onClick={() => updateLeave(r.id, 'Approved')}
                className="rounded-lg border border-emerald-500/40 px-2.5 py-1 text-xs text-emerald-500 hover:bg-emerald-500/10"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => updateLeave(r.id, 'Declined')}
                className="rounded-lg border border-rose-500/40 px-2.5 py-1 text-xs text-rose-500 hover:bg-rose-500/10"
              >
                Decline
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 8. AI-Powered Software Prototype: Grounded Knowledge Query Simulator */
function AiPrototype() {
  const presets = [
    {
      prompt: 'Which warehouse SKUs fall below reorder levels this week?',
      answer:
        'Detected 1 SKU below threshold: Smart IoT Sensor Module (INV-882) at 6 units vs minimum 10. Recommended reorder: +20 units.',
      citations: ['StockFlow Ledger · INV-882', 'Warehouse Policy #4.2'],
    },
    {
      prompt: 'Summarize open enterprise licensing quotes awaiting review.',
      answer:
        'Two sample accounts are currently in Proposal/Demo stages requiring private-VPC deployment specs and annual billing confirmation.',
      citations: ['Pulse CRM Pipeline', 'Licensing Matrix v2'],
    },
  ];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = presets[selectedIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {presets.map((p, idx) => (
          <button
            key={p.prompt}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`rounded-lg px-3 py-1.5 text-xs border transition-colors text-left ${
              selectedIdx === idx
                ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                : 'border-wvx-border bg-wvx-input text-wvx-muted'
            }`}
          >
            <Sparkles className="w-3 h-3 inline mr-1.5 text-wvx-accent" />
            {p.prompt}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-wvx-accent/40 bg-wvx-input p-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-wvx-accent">
          <span>Grounded Copilot Output (Simulated Preview)</span>
          <span>Schema-Validated</span>
        </div>
        <p className="text-sm text-wvx-text leading-relaxed">{current.answer}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {current.citations.map((cit) => (
            <span
              key={cit}
              className="inline-flex items-center gap-1 rounded bg-wvx-elevated px-2 py-0.5 font-mono text-[11px] text-wvx-secondary border border-wvx-border"
            >
              <FileText className="w-3 h-3 text-wvx-accent" /> {cit}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 9. Custom Business Software Prototype: Interactive Architecture Configurator */
function CustomSoftwarePrototype() {
  const modules = [
    { id: 'auth', label: 'JWT Auth & RBAC', layer: 'Security Boundary' },
    { id: 'api', label: 'Express REST + Zod', layer: 'Application API' },
    { id: 'db', label: 'MongoDB Schemas', layer: 'Persistence Layer' },
    { id: 'ui', label: 'React + TypeScript UI', layer: 'Operator Console' },
    { id: 'ai', label: 'AI Copilot Module', layer: 'Intelligence Add-On' },
    { id: 'mobile', label: 'iOS / Android Sync', layer: 'Mobile Extension' },
  ];
  const [enabled, setEnabled] = useState<string[]>(['auth', 'api', 'db', 'ui']);

  const toggle = (id: string) => {
    setEnabled((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedModules = useMemo(
    () => modules.filter((m) => enabled.includes(m.id)),
    [enabled]
  );

  return (
    <div className="space-y-4">
      <div className="text-xs text-wvx-muted">
        Toggle modules below to configure a custom MERN software blueprint:
      </div>
      <div className="flex flex-wrap gap-2">
        {modules.map((m) => {
          const active = enabled.includes(m.id);
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => toggle(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                active
                  ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                  : 'border-wvx-border bg-wvx-input text-wvx-muted'
              }`}
            >
              {active && <CheckCircle2 className="w-3.5 h-3.5 text-wvx-accent" />}
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-wvx-border bg-wvx-input p-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-xs text-wvx-accent">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Configured Stack Blueprint
          </span>
          <span>{selectedModules.length} Modules Selected</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1">
          {selectedModules.map((m) => (
            <div
              key={m.id}
              className="rounded-lg border border-wvx-border bg-wvx-surface px-3 py-2 text-xs"
            >
              <div className="text-wvx-subtle font-mono text-[10px]">{m.layer}</div>
              <div className="text-wvx-text font-medium mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductPrototypeLab({ category, productName }: ProductPrototypeLabProps) {
  const renderInteractiveModule = () => {
    switch (category) {
      case 'CRM Software':
        return <PulseCrmPrototype />;
      case 'ERP Software':
        return <ErpPrototype />;
      case 'School Management Software':
        return <CampusSuitePrototype />;
      case 'E-Commerce Software':
        return <EcommercePrototype />;
      case 'Inventory Management Software':
        return <InventoryPrototype />;
      case 'Billing & Accounting Software':
        return <BillingPrototype />;
      case 'HR Management Software':
        return <HrPrototype />;
      case 'AI-Powered Software':
        return <AiPrototype />;
      case 'Custom Business Software':
      default:
        return <CustomSoftwarePrototype />;
    }
  };

  return (
    <div className="surface-panel rounded-2xl overflow-hidden">
      <div className="border-b border-wvx-border bg-wvx-canvas-alt px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
          </div>
          <span className="font-mono text-xs text-wvx-text font-medium">
            {productName || category} — Interactive UI Prototype
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase sample-chip">
            Concept Preview · Sample Data
          </span>
          <Link
            to={`/request-demo?product=${encodeURIComponent(productName || category)}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-wvx-accent hover:underline"
          >
            Book Full Walkthrough <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="p-5 md:p-7">{renderInteractiveModule()}</div>
    </div>
  );
}


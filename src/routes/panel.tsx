import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import API_BASE from "../config";
import {
  Users, UserPlus, Key, Handshake, ShieldCheck, Layers, Plus, UserCheck,
  Clock, CheckCircle2, XCircle, Trash2, Settings, Package, FileText,
  Lock, Unlock, Wallet, CreditCard, ArrowDownCircle, ArrowUpCircle,
  Send, FileCheck, FileClock, FileX, ChevronLeft, ChevronDown,
  LayoutDashboard, Bell, Search, User, Menu, X, Edit,
  Banknote, Building2, Receipt, BarChart3, Globe, MessageSquare,
  Percent, UserCog, TrendingUp, Eye, EyeOff, Filter
} from "lucide-react";


export const Route = createFileRoute("/panel")({
  head: () => ({
    meta: [
      { title: "Mera Digital Pay — API Panel" },
      { name: "description", content: "Unified admin control panel for partners, services, operations & reports." },
    ],
  }),
  component: UnifiedPanel,
});

/* =============================== DATA =============================== */

type SidebarSection = {
  label: string;
  icon: any;
  items: { name: string; badge?: number }[];
};

const sidebarSections: SidebarSection[] = [
  {
    label: "Partner Section",
    icon: Users,
    items: [
      { name: "All Partner" },
      { name: "API Partner" },
      { name: "B2B Partner" },
      { name: "Reseller Partner" },
      { name: "BL Partner" },
      { name: "Add Partner" },
      { name: "All Adhikari" },
      { name: "Pending AEPS KYC" },
      { name: "Approve AEPS KYC" },
      { name: "Reject AEPS KYC" },
      { name: "AEPS KYC Delete" },
    ],
  },
  {
    label: "Service Section",
    icon: Settings,
    items: [
      { name: "Add Service" },
      { name: "Package Manage" },
      { name: "Add Package" },
      { name: "All API Detail" },
      { name: "All Partner Detail" },
    ],
  },
  {
    label: "Fund Manage",
    icon: Wallet,
    items: [
      { name: "Partner Amount Lock" },
      { name: "Partner Amount Release" },
      { name: "Partner Amount Wallet Maintain" },
      { name: "All Partner Wallet Credit" },
      { name: "All Partner Wallet Debit" },
    ],
  },
  {
    label: "Fund Request Manage",
    icon: Send,
    items: [
      { name: "All Partner Fund Request" },
      { name: "API Partner Fund Request" },
      { name: "B2B Partner Fund Request" },
      { name: "Reseller Partner Fund Request" },
      { name: "Approve Fund Request" },
      { name: "Pending Fund Request" },
      { name: "Reject Fund Request" },
    ],
  },
  {
    label: "Payout Request",
    icon: Banknote,
    items: [
      { name: "Payout Request All" },
      { name: "Payout Request API Partner" },
      { name: "Payout Request B2B Partner" },
    ],
  },
  {
    label: "BBPS Request",
    icon: Receipt,
    items: [
      { name: "BBPS Request All" },
      { name: "BBPS API Partner Request" },
      { name: "BBPS Reseller Partner Request" },
    ],
  },
  {
    label: "Banking",
    icon: Building2,
    items: [
      { name: "Bank Account Opening All" },
      { name: "Credit Card All" },
      { name: "Personal Loan All" },
      { name: "Business Loan All" },
      { name: "Bank BC All" },
      { name: "Seller Registration All" },
      { name: "M ATM Request All" },
      { name: "Banking Link Update" },
    ],
  },
  {
    label: "Billing",
    icon: FileText,
    items: [
      { name: "Recharge Billing" },
      { name: "TDS Billing" },
      { name: "GST Billing" },
    ],
  },
  {
    label: "Settings & Reports",
    icon: Settings,
    items: [
      { name: "Transaction History" },
      { name: "Commission" },
      { name: "Website Setting" },
      { name: "Complain All" },
      { name: "Commission Set" },
    ],
  },
  {
    label: "API SYSTEM",
    icon: Globe,
    items: [
      { name: "API Panel Keys" },
      { name: "IP Whitelisting" },
      { name: "API Docs" },
    ],
  },
  {
    label: "Manage Staff",
    icon: UserCog,
    items: [
      { name: "All Staff" },
      { name: "Add Staff" },
      { name: "Staff Permissions" },
    ],
  },
  {
    label: "Modules",
    icon: Layers,
    items: [
      { name: "Service Categories" },
      { name: "All Cities" },
      { name: "User Types" },
      { name: "All Service" },
      { name: "All Plans" },
      { name: "All Commission Slots" },
      { name: "All Announcements" },
    ],
  },
  {
    label: "Company Bank",
    items: [
      { name: "View All Banks" },
    ],
  },
  {
    label: "User Manager",
    items: [
      { name: "View All Users" },
    ],
  },
];

/* ---- Sample table data ---- */
const partnerTableData: any[] = [];
const kycTableData: any[] = [];
const serviceTableData: any[] = [];
const fundRequestData: any[] = [];
const walletData: any[] = [];
const payoutData: any[] = [];
const bbpsData: any[] = [];
const bankingData: any[] = [];
const billingData: any[] = [];
const txnHistoryData: any[] = [];
const complainData: any[] = [];

import React from 'react';

const partnerStats = [
  { label: 'Total Partners', value: '0', icon: Users, gradient: 'from-blue-500 to-indigo-600' },
  { label: 'API Partners', value: '0', icon: Key, gradient: 'from-emerald-500 to-teal-600' },
  { label: 'B2B Partners', value: '0', icon: Handshake, gradient: 'from-purple-500 to-violet-600' },
  { label: 'Reseller Partners', value: '0', icon: Layers, gradient: 'from-orange-500 to-amber-600' },
];
const fundStats = [
  { label: 'Total Fund Requests', value: '0', icon: Send, gradient: 'from-cyan-500 to-blue-600' },
  { label: 'Pending Requests', value: '0', icon: FileClock, gradient: 'from-amber-500 to-orange-600' },
  { label: 'Approved Requests', value: '0', icon: FileCheck, gradient: 'from-emerald-500 to-green-600' },
  { label: 'Rejected Requests', value: '0', icon: FileX, gradient: 'from-rose-500 to-red-600' },
];
const staffData: any[] = [];

/* =============================== COMPONENT =============================== */


import { AdvancedTransactionTable, ModernStatusBadge } from "../components/AdvancedTransactionTable";

function UnifiedPanel() {
  const navigate = useNavigate({ from: '/panel' });
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate({ to: '/login' });
      }
    }
  }, [navigate]);

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("Partner Section");
  const [activePage, setActivePage] = useState("All Partner");
  const [searchQuery, setSearchQuery] = useState("");

  const handleNavClick = (name: string) => {
    setActivePage(name);
    setMobileOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside
        className={`${collapsed ? "w-16" : "w-72"} ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:sticky top-0 h-screen flex-shrink-0 bg-sidebar text-sidebar-foreground transition-all duration-300 overflow-hidden flex flex-col border-r border-sidebar-border z-50`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
          <img src="/logo.png" alt="Mera Digital" className="w-10 h-10 rounded-lg shadow-sm flex-shrink-0" />
          {!collapsed && (
            <div className="leading-tight">
              <p className="font-bold tracking-wide">Mera Digital</p>
              <p className="font-bold text-sky-500 tracking-wide -mt-0.5">Pay</p>
            </div>
          )}
          <button className="lg:hidden ml-auto" onClick={() => setMobileOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User */}
        {!collapsed && (
          <div className="px-4 py-4 flex items-center gap-3 border-b border-sidebar-border">
            <div className="h-11 w-11 rounded-full bg-sidebar-accent flex items-center justify-center">
              <User className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-semibold">Hello Admin</p>
              <p className="text-xs opacity-70">Unified Control Panel</p>
            </div>
          </div>
        )}

        {/* Nav links */}
        <div className="px-3 py-3 border-b border-sidebar-border space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-sidebar-accent transition-colors"
          >
            <LayoutDashboard className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>Main Dashboard</span>}
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
          {sidebarSections.map((s) => (
            <div key={s.label}>
              <button
                onClick={() => setOpenSection(openSection === s.label ? null : s.label)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-sidebar-accent text-sm transition-colors"
              >
                <s.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left truncate font-medium">{s.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${openSection === s.label ? "rotate-180" : ""}`}
                    />
                  </>
                )}
              </button>
              {!collapsed && openSection === s.label && (
                <div className="ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3">
                  {s.items.map((it) => (
                    <button
                      key={it.name}
                      onClick={() => handleNavClick(it.name)}
                      className={`w-full flex items-center justify-between text-xs py-1.5 px-2 rounded transition-colors ${activePage === it.name
                          ? "bg-accent text-accent-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent"
                        }`}
                    >
                      <span className="truncate">{it.name}</span>
                      {it.badge !== undefined && (
                        <span className="text-[10px] bg-sidebar-accent/60 px-1.5 py-0.5 rounded-full ml-1">{it.badge}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="m-3 flex items-center justify-center gap-2 rounded-md bg-sidebar-accent py-2 text-xs hover:bg-sidebar-accent/70 transition-colors"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          {!collapsed && "Collapse"}
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 bg-card border-b border-border px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Admin Control Panel</h1>
              <p className="text-xs text-muted-foreground">{activePage} · Mera Digital Pay API Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-muted px-3 py-1.5 rounded-md text-sm">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                className="bg-transparent outline-none w-48"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="relative h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-secondary">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Dynamic content based on active page */}
          <PageContent activePage={activePage} searchQuery={searchQuery} setActivePage={setActivePage} />

          <footer className="text-center text-xs text-muted-foreground py-4">
            Powered by <span className="font-semibold text-foreground">MERA DIGITAL</span> · Mera Digital Pay © 2026
          </footer>
        </div>
      </main>
    </div>
  );
}

/* =============================== PAGE CONTENT =============================== */

function PageContent({ activePage, searchQuery, setActivePage }: { activePage: string; searchQuery: string; setActivePage?: (p: string) => void }) {
  switch (activePage) {
    /* -------- PARTNER SECTION -------- */
    case "All Partner":
    case "API Partner":
    case "B2B Partner":
    case "Reseller Partner":
    case "BL Partner":
      return <PartnerListPage activePage={activePage} searchQuery={searchQuery} setActivePage={setActivePage} />;
    case "Add Partner":
      return <AddPartnerPage />;
    case "All Adhikari":
      return <AdhikariPage />;
    case "Pending AEPS KYC":
    case "Approve AEPS KYC":
    case "Reject AEPS KYC":
    case "AEPS KYC Delete":
      return <KYCPage activePage={activePage} />;

    /* -------- SERVICE SECTION -------- */
    case "All Service":
    case "Add Service":
    case "All API Detail":
    case "All Partner Detail":
      return <ServicePage activePage={activePage} />;

    /* -------- MODULES -------- */
    case "Service Categories":
      return <ServiceCategoriesPage />;
    case "All Cities":
      return <AllCitiesPage />;
    case "User Types":
      return <UserTypesPage />;
    case "All Service":
      return <AllServicesPage />;
    case "All Plans":
      return <AllPlansPage />;
    case "All Commission Slots":
      return <AllCommissionSlotsPage />;
    case "All Announcements":
      return <AllAnnouncementsPage />;
    case "View All Banks":
      return <ViewAllBanksPage />;
    case "View All Users":
      return <ViewAllUsersPage />;

    /* -------- PACKAGE SECTION -------- */
    case "Package Manage":
      return <PackageManagePage activePage={activePage} />;
    case "Add Package":
      return <AddPackagePage />;

    /* -------- FUND MANAGE -------- */
    case "Partner Amount Lock":
    case "Partner Amount Release":
    case "Partner Amount Wallet Maintain":
    case "All Partner Wallet Credit":
    case "All Partner Wallet Debit":
      return <FundManagePage activePage={activePage} />;

    /* -------- FUND REQUEST -------- */
    case "All Partner Fund Request":
    case "API Partner Fund Request":
    case "B2B Partner Fund Request":
    case "Reseller Partner Fund Request":
    case "Approve Fund Request":
    case "Pending Fund Request":
    case "Reject Fund Request":
      return <FundRequestPage activePage={activePage} />;

    /* -------- PAYOUT REQUEST -------- */
    case "Payout Request All":
    case "Payout Request API Partner":
    case "Payout Request B2B Partner":
      return <PayoutRequestPage activePage={activePage} />;

    /* -------- BBPS REQUEST -------- */
    case "BBPS Request All":
    case "BBPS API Partner Request":
    case "BBPS Reseller Partner Request":
      return <BBPSRequestPage activePage={activePage} />;

    /* -------- BANKING -------- */
    case "Bank Account Opening All":
    case "Credit Card All":
    case "Personal Loan All":
    case "Business Loan All":
    case "Bank BC All":
    case "Seller Registration All":
    case "M ATM Request All":
    case "Banking Link Update":
      return <BankingPage activePage={activePage} />;

    /* -------- BILLING -------- */
    case "Recharge Billing":
    case "TDS Billing":
    case "GST Billing":
      return <BillingPage activePage={activePage} />;

    /* -------- SETTINGS & REPORTS -------- */
    case "Transaction History":
    case "Commission":
    case "Website Setting":
    case "Complain All":
    case "Commission Set":
      return <SettingsReportsPage activePage={activePage} />;

    /* -------- API SYSTEM -------- */
    case "API Panel Keys":
      return <ApiKeysPage />;
    case "IP Whitelisting":
      return <IpWhitelistingPage />;
    case "API Docs":
      return <ApiDocsPage />;

    /* -------- MANAGE STAFF -------- */
    case "All Staff":
    case "Add Staff":
    case "Staff Permissions":
      return <ManageStaffPage activePage={activePage} />;

    default:
      return <PartnerListPage activePage="All Partner" searchQuery="" />;
  }
}

/* =============================== SUB PAGES =============================== */

function PartnerDetailModal({ partner, onClose, onApprove, onReject, onToggleStatus }: any) {
  const [rejectReason, setRejectReason] = useState('');
  const [rejectStep, setRejectStep] = useState('overall');
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{type:'success'|'error', text:string}|null>(null);
  const kyc = partner.kyc;
  const API = `${API_BASE}/api/v1/config`;
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };

  const doAction = async (endpoint: string, body: any, cb: () => void) => {
    setActionLoading(true); setActionMsg(null);
    try {
      const res = await fetch(`${API}/${endpoint}`, { method: 'PUT', headers, body: JSON.stringify(body) });
      const d = await res.json();
      if (d.success) { setActionMsg({ type: 'success', text: d.message }); cb(); }
      else setActionMsg({ type: 'error', text: d.message || 'Failed' });
    } catch { setActionMsg({ type: 'error', text: 'Network error' }); }
    finally { setActionLoading(false); }
  };

  const kycStatusColor: any = { verified: 'text-emerald-600 bg-emerald-50 border-emerald-200', rejected: 'text-rose-600 bg-rose-50 border-rose-200', submitted: 'text-amber-600 bg-amber-50 border-amber-200', pending: 'text-gray-500 bg-gray-50 border-gray-200' };
  const kycStatus = partner.kycStatus || kyc?.status || 'pending';

  // Resolve relative /uploads/... paths to full backend URL
  const BACKEND = `${API_BASE}`;
  const resolveUrl = (url: string | undefined) => {
    if (!url) return undefined;
    if (url.startsWith('http')) return url;
    return BACKEND + url;
  };

  // Exactly matching partner KYC form fields (all 9 docs)
  const docs = [
    { label: 'आधार कार्ड Front', url: resolveUrl(kyc?.aadharFrontImage), gps: kyc?.aadharFrontLocation },
    { label: 'आधार कार्ड Back', url: resolveUrl(kyc?.aadharBackImage), gps: kyc?.aadharBackLocation },
    { label: 'PAN Card', url: resolveUrl(kyc?.panImage), gps: kyc?.panLocation },
    { label: 'GST Certificate', url: resolveUrl(kyc?.gstImage) },
    { label: 'UDYAM Certificate', url: resolveUrl(kyc?.udyamImage) },
    { label: 'Cancelled Cheque', url: resolveUrl(kyc?.cancelledChequeImage) },
    { label: 'Company Logo', url: resolveUrl(kyc?.companyLogo) },
    { label: 'Office GPS Photo', url: resolveUrl(kyc?.officePhoto), gps: kyc?.shopPhotoLocation || kyc?.selfieLocation },
  ];
  const videoUrl = resolveUrl(kyc?.videoKycUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-6 px-2">
      <div className="bg-background rounded-2xl border border-border w-full max-w-3xl shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow">
              {(partner.firstName?.[0] || '?').toUpperCase()}
            </div>
            <div>
              <h2 className="font-bold text-lg">{partner.firstName} {partner.lastName}</h2>
              <p className="text-xs text-muted-foreground font-mono">{partner.userCode}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${kycStatusColor[kycStatus] || kycStatusColor.pending}`}>
              KYC: {kycStatus.toUpperCase()}
            </span>
            <button onClick={onClose} className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">✕</button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {actionMsg && (
            <div className={`p-3 rounded-lg text-sm font-medium border ${actionMsg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'}`}>
              {actionMsg.text}
            </div>
          )}

          {/* Basic Info */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Basic Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { label: 'Email', value: partner.email },
                { label: 'Mobile', value: partner.mobile },
                { label: 'Partner Type', value: partner.userCategory },
                { label: 'Company', value: partner.companyName || kyc?.companyName || '—' },
                { label: 'State', value: partner.state || kyc?.state || kyc?.personalState || kyc?.shopState || '—' },
                { label: 'City', value: partner.city || kyc?.city || kyc?.personalDistrict || kyc?.shopDistrict || '—' },
                { label: 'PAN', value: partner.panNumber || kyc?.panNumber || '—' },
                { label: 'Aadhaar', value: partner.aadhaarNumber || kyc?.aadharNumber || '—' },
                { label: 'GST', value: kyc?.gstNumber || partner.gstNumber || '—' },
                { label: 'Date of Birth', value: kyc?.dob || kyc?.aadharRawData?.dob || kyc?.aadharRawData?.date_of_birth || '—' },
                { label: 'Gender', value: kyc?.gender || kyc?.aadharRawData?.gender || '—' },
                { label: 'Registered On', value: partner.createdAt ? new Date(partner.createdAt).toLocaleDateString('en-IN') : '—' },
                { label: 'Account Status', value: partner.status || '—' },
              ].map(f => (
                <div key={f.label} className="bg-muted/50 rounded-lg p-3">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase">{f.label}</p>
                  <p className="text-sm font-medium mt-0.5 break-all">{f.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* KYC Extended Info */}
          {kyc && (
            <>
              {/* Bank Details */}
              {(kyc.bankName || kyc.bankAccountNumber) && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Bank Details</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { label: 'Bank Name', value: kyc.bankName },
                      { label: 'Account No', value: kyc.bankAccountNumber },
                      { label: 'Account Holder', value: kyc.accountHolderName },
                      { label: 'IFSC', value: kyc.ifscCode },
                    ].filter(f => f.value).map(f => (
                      <div key={f.label} className="bg-muted/50 rounded-lg p-3">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase">{f.label}</p>
                        <p className="text-sm font-medium mt-0.5">{f.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* API Verified Data */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">API Verified Data</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100">
                    <p className="text-[10px] font-semibold text-indigo-600 uppercase">Verified PAN Name</p>
                    <p className="text-sm font-bold mt-1">{kyc.verifiedPanName || '—'}</p>
                    {kyc.panRawData && (
                      <details className="mt-2 text-xs">
                        <summary className="cursor-pointer text-indigo-500 font-medium">View Raw Data</summary>
                        <pre className="mt-1 p-2 bg-white rounded border overflow-auto max-h-32 text-[10px]">{JSON.stringify(kyc.panRawData, null, 2)}</pre>
                      </details>
                    )}
                  </div>
                  
                  <div className="bg-emerald-50/50 rounded-lg p-3 border border-emerald-100">
                    <p className="text-[10px] font-semibold text-emerald-600 uppercase">Verified Aadhaar Name</p>
                    <p className="text-sm font-bold mt-1">{kyc.verifiedAadharName || '—'}</p>
                    {(kyc.aadharRawData?.profile_image || (kyc.aadharRawData?.photo_link && kyc.aadharRawData.photo_link !== "[Base64 Image Omitted]")) && (
                      <img src={kyc.aadharRawData?.profile_image ? `data:image/jpeg;base64,${kyc.aadharRawData.profile_image}` : (kyc.aadharRawData.photo_link.startsWith('http') ? kyc.aadharRawData.photo_link : `data:image/jpeg;base64,${kyc.aadharRawData.photo_link}`)} alt="Aadhaar Photo" className="mt-2 w-16 h-16 rounded object-cover border shadow-sm" />
                    )}
                    {kyc.aadharRawData && (
                      <details className="mt-2 text-xs">
                        <summary className="cursor-pointer text-emerald-500 font-medium">View Raw Data</summary>
                        <pre className="mt-1 p-2 bg-white rounded border overflow-auto max-h-32 text-[10px]">{JSON.stringify(kyc.aadharRawData, null, 2)}</pre>
                      </details>
                    )}
                  </div>
                  
                  <div className="bg-blue-50/50 rounded-lg p-3 border border-blue-100">
                    <p className="text-[10px] font-semibold text-blue-600 uppercase">Verified Bank Details</p>
                    <p className="text-sm font-bold mt-1">{kyc.verifiedBankName || kyc.verifiedBankUserName || kyc.accountHolderName || kyc.bankAccount?.accountHolderName || '—'}</p>
                    <p className="text-xs text-muted-foreground">{kyc.bankName || kyc.bankAccount?.bankName || ''}</p>
                    {(kyc.bankRawData || kyc.bankAccount?.rawData) && (
                      <details className="mt-2 text-xs">
                        <summary className="cursor-pointer text-blue-500 font-medium">View Raw Data</summary>
                        <pre className="mt-1 p-2 bg-white rounded border overflow-auto max-h-32 text-[10px]">{JSON.stringify(kyc.bankRawData || kyc.bankAccount?.rawData, null, 2)}</pre>
                      </details>
                    )}
                  </div>
                  
                  {/* GST Verified Data (If any) */}
                  {(kyc.gstRawData || kyc.gstKyc?.rawData || partner.gstNumber) && (
                    <div className="bg-amber-50/50 rounded-lg p-3 border border-amber-100">
                      <p className="text-[10px] font-semibold text-amber-600 uppercase">Verified GST</p>
                      <p className="text-sm font-bold mt-1">{kyc.verifiedGstName || kyc.gstKyc?.legalName || partner.companyName || '—'}</p>
                      <p className="text-xs text-muted-foreground">{kyc.gstNumber || kyc.gstKyc?.gstin || partner.gstNumber || ''}</p>
                      {(kyc.gstRawData || kyc.gstKyc?.rawData) && (
                        <details className="mt-2 text-xs">
                          <summary className="cursor-pointer text-amber-500 font-medium">View Raw Data</summary>
                          <pre className="mt-1 p-2 bg-white rounded border overflow-auto max-h-32 text-[10px]">{JSON.stringify(kyc.gstRawData || kyc.gstKyc?.rawData, null, 2)}</pre>
                        </details>
                      )}
                    </div>
                  )}

                  {/* Voter Verified Data (If any) */}
                  {(kyc.voterRawData || kyc.voterIdNumber || partner.voterIdNumber) && (
                    <div className="bg-purple-50/50 rounded-lg p-3 border border-purple-100">
                      <p className="text-[10px] font-semibold text-purple-600 uppercase">Verified Voter ID</p>
                      <p className="text-sm font-bold mt-1">{kyc.verifiedVoterName || kyc.voterRawData?.name || kyc.voterRawData?.client_name || '—'}</p>
                      <p className="text-xs text-muted-foreground">{kyc.voterIdNumber || partner.voterIdNumber || kyc.voterRawData?.epic_number || ''}</p>
                      {kyc.voterRawData && (
                        <details className="mt-2 text-xs">
                          <summary className="cursor-pointer text-purple-500 font-medium">View Raw Data</summary>
                          <pre className="mt-1 p-2 bg-white rounded border overflow-auto max-h-32 text-[10px]">{JSON.stringify(kyc.voterRawData, null, 2)}</pre>
                        </details>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* References */}
              {(kyc.femaleReferenceName || kyc.maleReferenceName) && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">References</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {kyc.femaleReferenceName && (
                      <div className="bg-muted/50 rounded-lg p-3">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-1">Female Reference</p>
                        <p className="text-sm font-medium">{kyc.femaleReferenceName} · {kyc.femaleReferenceMobile}</p>
                        <p className="text-xs text-muted-foreground">{kyc.femaleReferenceRelation}</p>
                      </div>
                    )}
                    {kyc.maleReferenceName && (
                      <div className="bg-muted/50 rounded-lg p-3">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-1">Male Reference</p>
                        <p className="text-sm font-medium">{kyc.maleReferenceName} · {kyc.maleReferenceMobile}</p>
                        <p className="text-xs text-muted-foreground">{kyc.maleReferenceRelation}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}


              {/* Documents */}
              {/* Documents — always show all 8 slots */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  Documents ({docs.filter(d => d.url).length}/{docs.length} uploaded)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {docs.map(doc => doc.url ? (
                    <a key={doc.label} href={doc.url} target="_blank" rel="noopener noreferrer"
                      className="group block rounded-xl overflow-hidden border border-border hover:border-blue-400 transition-all hover:shadow-md bg-muted/30">
                      <img src={doc.url} alt={doc.label} className="w-full h-28 object-cover bg-muted"
                        onError={(e: any) => { e.target.src = ''; e.target.style.display = 'none'; }} />
                      <div className="p-2 flex items-center justify-between">
                        <span className="text-xs font-medium">{doc.label}</span>
                        <div className="flex items-center gap-2">
                          {doc.gps && doc.gps.lat ? (
                            <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(`https://maps.google.com/?q=${doc.gps.lat},${doc.gps.lng}`, '_blank'); }} className="text-[10px] text-emerald-600 hover:underline bg-emerald-50 px-1.5 py-0.5 rounded relative z-10">GPS 📍</button>
                          ) : (
                            <span className="text-[10px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100 cursor-not-allowed">No GPS</span>
                          )}
                          <span className="text-[10px] text-blue-500 group-hover:underline">View ↗</span>
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div key={doc.label} className="rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center h-[112px] gap-1 p-3">
                      <span className="text-2xl opacity-20">📄</span>
                      <span className="text-xs font-medium text-center text-muted-foreground">{doc.label}</span>
                      <span className="text-[10px] text-rose-400 font-semibold">Not uploaded</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10s Video KYC */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">10 Second Video KYC</h3>
                {videoUrl ? (
                  <div className="space-y-2">
                    <video
                      src={videoUrl}
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full max-h-72 rounded-xl border border-border bg-black"
                    >
                      <source src={videoUrl} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                    <a href={videoUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:underline font-medium">
                      🎥 Open video in new tab (if not playing above)
                    </a>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center h-24 gap-1">
                    <span className="text-2xl opacity-20">🎥</span>
                    <span className="text-xs text-rose-400 font-semibold">Video not uploaded</span>
                  </div>
                )}
              </div>


              {/* Admin Comments */}
              {kyc.adminComments && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-xs font-bold text-amber-700 uppercase mb-1">Admin Comments</p>
                  <p className="text-sm text-amber-800">{kyc.adminComments}</p>
                </div>
              )}
            </>
          )}

          {!kyc && (
            <div className="text-center py-6 text-muted-foreground text-sm bg-muted/30 rounded-xl">
              Partner has not submitted KYC yet.
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => doAction(`partners/${partner._id}/toggle-status`, {}, () => onToggleStatus(partner._id))}
            disabled={actionLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${partner.status === 'active' ? 'border-orange-300 text-orange-700 bg-orange-50 hover:bg-orange-100' : 'border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100'}`}
          >
            {partner.status === 'active' ? '⏸ Deactivate Account' : '▶ Activate Account'}
          </button>

          <div className="flex gap-2 flex-wrap items-center">
            {showRejectInput ? (
              <>
                <select
                  value={rejectStep} onChange={e => setRejectStep(e.target.value)}
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-background h-[38px]"
                >
                  <option value="overall">Overall (Full Reject)</option>
                  <option value="mobile">Mobile / Email</option>
                  <option value="pan">PAN Details</option>
                  <option value="aadhar">Aadhaar Details</option>
                  <option value="shop">Shop Details</option>
                  <option value="bank">Bank Details</option>
                  <option value="personal">Personal Details</option>
                  <option value="documents">Documents</option>
                  <option value="video">Video KYC</option>
                </select>
                <input
                  value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                  placeholder="Rejection reason (optional)"
                  className="border border-border rounded-lg px-3 py-2 text-sm bg-background min-w-[220px] h-[38px]"
                />
                <button
                  onClick={() => doAction(`partners/${partner._id}/kyc-reject`, { adminComments: rejectReason || 'Rejected by admin', stepName: rejectStep }, () => { onReject(partner._id); setShowRejectInput(false); })}
                  disabled={actionLoading}
                  className="px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-all disabled:opacity-50 h-[38px]"
                >
                  {actionLoading ? '...' : 'Confirm Reject'}
                </button>
                <button onClick={() => setShowRejectInput(false)} className="px-3 py-2 bg-muted rounded-lg text-sm h-[38px]">Cancel</button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowRejectInput(true)}
                  className="px-4 py-2 bg-rose-50 border border-rose-300 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-100 transition-all"
                >
                  ✕ Reject KYC
                </button>
                <button
                  onClick={() => doAction(`partners/${partner._id}/kyc-approve`, { adminComments: 'Approved by admin' }, () => onApprove(partner._id))}
                  disabled={actionLoading || kycStatus === 'verified'}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {actionLoading ? '...' : kycStatus === 'verified' ? '✓ Already Approved' : '✓ Approve KYC'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnerListPage({ activePage, searchQuery, setActivePage }: { activePage: string; searchQuery: string; setActivePage?: (p: string) => void }) {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const API = `${API_BASE}/api/v1/config`;
  const token = localStorage.getItem('token');

  const fetchPartners = () => {
    setLoading(true);
    fetch(`${API}/partners`, { headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
      .then(r => r.json())
      .then(d => { if (d.success) setPartners(d.data || []); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPartners(); }, []);

  const filtered = partners.filter((p) => {
    const cat = (p.userCategory || '').toLowerCase();
    const matchesType =
      activePage === 'All Partner' ||
      (activePage === 'API Partner' && cat.includes('api')) ||
      (activePage === 'B2B Partner' && cat.includes('b2b')) ||
      (activePage === 'Reseller Partner' && cat.includes('reseller')) ||
      (activePage === 'BL Partner' && (cat.includes('white') || cat.includes('bl')));
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) || (p.userCode || '').toLowerCase().includes(q) || (p.email || '').toLowerCase().includes(q) || (p.mobile || '').includes(q);
    return matchesType && matchesSearch;
  });

  const kycStatusBadge = (status: string) => {
    const map: any = {
      verified: 'bg-emerald-100 text-emerald-700',
      rejected: 'bg-rose-100 text-rose-700',
      submitted: 'bg-amber-100 text-amber-700',
      pending: 'bg-gray-100 text-gray-500',
    };
    return <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${map[status] || map.pending}`}>{(status || 'pending').toUpperCase()}</span>;
  };

  const counts = { total: partners.length, api: partners.filter(p => (p.userCategory || '').toLowerCase().includes('api')).length, b2b: partners.filter(p => (p.userCategory || '').toLowerCase().includes('b2b')).length, reseller: partners.filter(p => (p.userCategory || '').toLowerCase().includes('reseller')).length };

  const handleApprove = (id: string) => { setPartners(prev => prev.map(p => p._id === id ? { ...p, kycStatus: 'verified', kyc: { ...p.kyc, status: 'verified' } } : p)); if (selectedPartner?._id === id) setSelectedPartner((s: any) => ({ ...s, kycStatus: 'verified' })); };
  const handleReject = (id: string) => { setPartners(prev => prev.map(p => p._id === id ? { ...p, kycStatus: 'rejected', kyc: { ...p.kyc, status: 'rejected' } } : p)); if (selectedPartner?._id === id) setSelectedPartner((s: any) => ({ ...s, kycStatus: 'rejected' })); };
  const handleToggle = (id: string) => { setPartners(prev => prev.map(p => p._id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p)); if (selectedPartner?._id === id) setSelectedPartner((s: any) => ({ ...s, status: s.status === 'active' ? 'inactive' : 'active' })); };

  return (
    <>
      {selectedPartner && (
        <PartnerDetailModal
          partner={selectedPartner}
          onClose={() => setSelectedPartner(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          onToggleStatus={handleToggle}
        />
      )}

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Partners', value: counts.total, gradient: 'from-blue-500 to-indigo-600', icon: Users },
          { label: 'API Partners', value: counts.api, gradient: 'from-emerald-500 to-teal-600', icon: Key },
          { label: 'B2B Partners', value: counts.b2b, gradient: 'from-purple-500 to-violet-600', icon: Handshake },
          { label: 'Reseller Partners', value: counts.reseller, gradient: 'from-orange-500 to-amber-600', icon: Layers },
        ].map(s => (
          <div key={s.label} className="bg-card rounded-xl border border-border p-4 flex items-center justify-between hover:shadow-lg transition-all hover:-translate-y-0.5">
            <div>
              <p className="text-xs text-muted-foreground font-medium">{s.label}</p>
              <p className="text-2xl font-bold mt-1">{s.value}</p>
            </div>
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white shadow-md`}>
              <s.icon className="h-6 w-6" />
            </div>
          </div>
        ))}
      </section>

      {/* Action bar */}
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base">{activePage}</h2>
        <div className="flex gap-2">
          <button onClick={() => setActivePage && setActivePage('Add Partner')}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2">
            <Plus className="h-4 w-4" /> Add Partner
          </button>
          <button onClick={fetchPartners} className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
            ↻ Refresh
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {['User Code', 'Name', 'Type', 'Mobile', 'Email', 'Account', 'KYC Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className="text-center py-12 text-muted-foreground">Loading partners...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-12 text-muted-foreground">No partners found.</td></tr>
              ) : filtered.map((p, idx) => {
                const kycSt = p.kycStatus || p.kyc?.status || 'pending';
                return (
                  <tr key={p._id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? 'bg-background' : ''}`}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-blue-600">{p.userCode || '—'}</td>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">{p.firstName} {p.lastName}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">{p.userCategory || '—'}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{p.mobile}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{p.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${p.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                        {(p.status || 'active').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">{kycStatusBadge(kycSt)}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedPartner(p)}
                        className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-semibold hover:bg-blue-100 transition-all flex items-center gap-1"
                      >
                        <FileText className="h-3 w-3" /> View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          Showing {filtered.length} of {partners.length} partners
        </div>
      </section>
    </>
  );
}


export function AddPartnerPage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/v1/packages`)
      .then(res => res.json())
      .then(data => { if (data.success && data.data) setPackages(data.data); })
      .catch(err => console.error("Failed to fetch packages:", err));
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setResult(null);
    const formData = new FormData(e.target);
    const password = formData.get("Password") as string;
    const confirmPassword = formData.get("ConfirmPassword") as string;
    if (password !== confirmPassword) { setResult({ type: 'error', message: 'Passwords do not match.' }); return; }
    if (password.length < 8) { setResult({ type: 'error', message: 'Password must be at least 8 characters.' }); return; }
    const payload = {
      firstName: (formData.get("FirstName") as string) || "",
      lastName: (formData.get("LastName") as string) || "",
      partnerType: formData.get("PartnerType"),
      mobile: formData.get("MobileNumber"),
      email: formData.get("EmailAddress"),
      password,
      companyName: formData.get("CompanyName"),
      panNumber: (formData.get("PANNumber") as string)?.toUpperCase(),
      aadhaarNumber: formData.get("AadhaarNumber"),
      gstNumber: (formData.get("GSTNumber") as string)?.toUpperCase() || "",
      state: formData.get("State"),
      city: formData.get("City"),
      address: formData.get("Address"),
      packageId: formData.get("packageId") || null,
    };
    
    const token = localStorage.getItem("token");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/config/partners`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResult({ type: 'success', message: `✅ Partner registered! User Code: ${data.data?.userCode}.\n📧 Email: ${data.data?.email}\n📱 Mobile: ${data.data?.mobile}` });
        e.target.reset();
      } else {
        setResult({ type: 'error', message: data.message || 'An unknown error occurred.' });
      }
    } catch (err: any) {
      setResult({ type: 'error', message: 'Failed to connect to server: ' + (err.message || 'Network Error') });
    } finally { setSubmitting(false); }
  };

  const cls = "w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all";
  const lbl = (text: string, req = true, hint = '') => (
    <div className="space-y-1">
      <label className="text-xs font-semibold text-muted-foreground">
        {text} {req ? <span className="text-rose-500">*</span> : <span className="text-muted-foreground/50">(Optional)</span>}
      </label>
      {hint && <p className="text-[10px] text-muted-foreground/60">{hint}</p>}
    </div>
  );

  return (
    <section className="bg-card rounded-xl border border-border p-6">
      <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
        <UserPlus className="h-5 w-5 text-blue-500" /> Add New Partner
      </h2>
      <p className="text-xs text-muted-foreground mb-6">Partner will get login access to the Partner Panel. All fields required except GST.</p>

      {result && (
        <div className={`mb-5 p-4 rounded-lg border whitespace-pre-line text-sm font-medium ${result.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-300' : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-300'}`}>
          {result.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* First Name */}
          <div className="space-y-1.5">
            {lbl("First Name", true, "Only letters")}
            <input name="FirstName" required placeholder="e.g. Ramesh"
              className={cls}
              onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }}
              onInput={(e: any) => { e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, ''); }}
            />
          </div>

          {/* Last Name */}
          <div className="space-y-1.5">
            {lbl("Last Name", true, "Only letters")}
            <input name="LastName" required placeholder="e.g. Kumar"
              className={cls}
              onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }}
              onInput={(e: any) => { e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, ''); }}
            />
          </div>

          {/* Partner Type */}
          <div className="space-y-1.5">
            {lbl("Partner Type", true)}
            <select name="PartnerType" required className={cls}>
              <option value="">Select Type</option>
              <option value="B2b partner">B2B Partner</option>
              <option value="Api partner">API Partner</option>
              <option value="Reseller partner">Reseller Partner</option>
              <option value="White label">White Label</option>
            </select>
          </div>

          {/* Mobile — exactly 10 digits starting 6-9 */}
          <div className="space-y-1.5">
            {lbl("Mobile Number", true, "10 digits, starts with 6-9")}
            <input name="MobileNumber" required type="tel" placeholder="e.g. 9876543210"
              className={cls} maxLength={10} inputMode="numeric"
              onKeyPress={(e) => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }}
              onInput={(e: any) => { e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10); }}
              pattern="[6-9][0-9]{9}"
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            {lbl("Email Address", true, "Valid email required for login")}
            <input name="EmailAddress" required type="email" placeholder="e.g. partner@company.com" className={cls} />
          </div>

          {/* Company Name */}
          <div className="space-y-1.5">
            {lbl("Company Name", true)}
            <input name="CompanyName" required placeholder="e.g. Ramesh Enterprises Pvt Ltd" className={cls} />
          </div>

          {/* PAN — 5 letters + 4 digits + 1 letter, auto-uppercase */}
          <div className="space-y-1.5">
            {lbl("PAN Number", true, "Format: ABCDE1234F")}
            <input name="PANNumber" required placeholder="e.g. ABCDE1234F"
              className={`${cls} uppercase`} maxLength={10}
              onInput={(e: any) => {
                let v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
                if (v.length > 5) v = v.slice(0,5).replace(/[^A-Z]/g,'') + v.slice(5);
                e.target.value = v.slice(0, 10);
              }}
              pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
            />
          </div>

          {/* Aadhaar — exactly 12 digits */}
          <div className="space-y-1.5">
            {lbl("Aadhaar Number", true, "12 digits only")}
            <input name="AadhaarNumber" required placeholder="e.g. 123456789012"
              className={cls} maxLength={12} inputMode="numeric"
              onKeyPress={(e) => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }}
              onInput={(e: any) => { e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 12); }}
              pattern="[0-9]{12}"
            />
          </div>

          {/* GST — optional, auto-uppercase, 15 chars */}
          <div className="space-y-1.5">
            {lbl("GST Number", false, "Format: 22AAAAA0000A1Z5")}
            <input name="GSTNumber" placeholder="e.g. 22AAAAA0000A1Z5"
              className={`${cls} uppercase`} maxLength={15}
              onInput={(e: any) => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15); }}
            />
          </div>

          {/* State dropdown */}
          <div className="space-y-1.5">
            {lbl("State", true)}
            <select name="State" required className={cls}>
              <option value="">Select State</option>
              {["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* City — letters only */}
          <div className="space-y-1.5">
            {lbl("City", true, "Letters only")}
            <input name="City" required placeholder="e.g. Mumbai"
              className={cls}
              onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }}
              onInput={(e: any) => { e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, ''); }}
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            {lbl("Password", true, "Minimum 8 characters")}
            <div className="relative">
              <input name="Password" required type={showPassword ? "text" : "password"} placeholder="Create a strong password"
                className={`${cls} pr-10`} minLength={8}
              />
              <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            {lbl("Confirm Password", true, "Must match password above")}
            <div className="relative">
              <input name="ConfirmPassword" required type={showConfirmPassword ? "text" : "password"} placeholder="Re-enter password"
                className={`${cls} pr-10`} minLength={8}
              />
              <button type="button" onClick={() => setShowConfirmPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Address — full width */}
          <div className="md:col-span-2 space-y-1.5">
            {lbl("Full Address", true)}
            <input name="Address" required placeholder="e.g. 123, MG Road, Andheri West, Mumbai - 400058" className={cls} />
          </div>

          {/* Package */}
          <div className="md:col-span-2 space-y-1.5">
            {lbl("Package", false)}
            <select name="packageId" className={cls}>
              <option value="">No Package (select later)</option>
              {packages.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button type="submit" disabled={submitting} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2">
            {submitting ? <><span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Registering...</> : <><UserPlus className="h-4 w-4" /> Register Partner</>}
          </button>
          <button type="reset" onClick={() => setResult(null)} className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
            Reset Form
          </button>
        </div>
      </form>
    </section>
  );
}



export function AdhikariPage() {
  const [adhikaris, setAdhikaris] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([
    "Customer", "Retailer", "Distributor", "Franchise", "District franchise"
  ]);

  const toggleRole = (role: string) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`${API_BASE}/api/v1/config/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const users = data?.data?.users || data?.data || [];
        const mapped = (Array.isArray(users) ? users : [])
          .filter((u: any) => {
            const cat = (u.userCategory || '').trim();
            const role = (u.role || '').toLowerCase();
            // Show: Retailer, Distributor, Franchise, District franchise, Customer, Adhikari, Merchant
            // Exclude: admin, B2b partner, Api partner, Reseller partner, White label
            if (role === 'admin') return false;
            if (cat.toLowerCase().includes('partner')) return false;
            if (cat.toLowerCase().includes('white label')) return false;
            // Include non-partner categories
            return (
              cat === 'Retailer' ||
              cat === 'Distributor' ||
              cat === 'Franchise' ||
              cat === 'District franchise' ||
              cat === 'Customer' ||
              cat.toLowerCase().includes('adhikari') ||
              cat.toLowerCase().includes('merchant') ||
              (cat === '' && role === 'user') // users with no category
            );
          })
          .map((u: any) => ({
            id: u.userCode || (u._id || '').substring(0, 8).toUpperCase(),
            name: `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'Unknown',
            mobile: u.mobile || 'N/A',
            district: u.city || 'N/A',
            state: u.state || 'N/A',
            status: u.status || 'Active',
            category: u.userCategory || 'Customer',
            joined: u.createdAt ? new Date(u.createdAt).toISOString().split('T')[0] : 'N/A',
          }));
        setAdhikaris(mapped);
      })
      .catch(err => console.error("Failed to fetch adhikaris:", err))
      .finally(() => setLoading(false));
  }, []);




  const filteredAdhikaris = adhikaris.filter(a => selectedRoles.includes(a.category));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-slate-800">All Adhikari / Users</h2>
        <p className="text-sm text-slate-500">Select roles to filter and view their details</p>
      </div>

      {/* Role Filters */}
      <div className="flex flex-wrap gap-4">
        {["Customer", "Retailer", "Distributor", "Franchise", "District franchise"].map(role => (
          <label 
            key={role} 
            className="flex items-center gap-3 border-2 border-dashed border-slate-300 rounded-lg px-4 py-3 cursor-pointer hover:border-indigo-400 transition-colors bg-white shadow-sm"
          >
            <input 
              type="checkbox" 
              className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
              checked={selectedRoles.includes(role)}
              onChange={() => toggleRole(role)}
            />
            <span className="font-semibold text-slate-700">{role}</span>
          </label>
        ))}
      </div>

      <section className="bg-card rounded-xl border border-border p-4 flex items-center justify-between shadow-sm">
        <h2 className="font-semibold text-base">Filtered Results</h2>
        <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-semibold">{filteredAdhikaris.length} Users</span>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID / Code", "Name", "Category", "Mobile", "District", "State", "Status", "Joined"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">Loading...</td></tr>
              ) : filteredAdhikaris.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">No users found for selected roles</td></tr>
              ) : filteredAdhikaris.map((a, idx) => (
                <tr key={a.id + idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs text-indigo-600 font-medium">{a.id}</td>
                  <td className="px-4 py-3 font-medium">{a.name}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 border border-slate-200">{a.category}</span></td>
                  <td className="px-4 py-3 font-mono text-xs">{a.mobile}</td>
                  <td className="px-4 py-3 text-xs">{a.district}</td>
                  <td className="px-4 py-3 text-xs">{a.state}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{a.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}


export function KYCPage({ activePage }: { activePage: string }) {
  const filtered = activePage === "Pending AEPS KYC" ? kycTableData.filter(k => k.status === "Pending") :
    activePage === "Approve AEPS KYC" ? kycTableData.filter(k => k.status === "Approved") :
      activePage === "Reject AEPS KYC" ? kycTableData.filter(k => k.status === "Rejected") :
        kycTableData;

  const statusIcon = activePage.includes("Pending") ? <Clock className="h-5 w-5 text-amber-500" /> :
    activePage.includes("Approve") ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> :
      activePage.includes("Reject") ? <XCircle className="h-5 w-5 text-rose-500" /> :
        <Trash2 className="h-5 w-5 text-gray-500" />;

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
        {statusIcon}
        <h2 className="font-semibold text-base">{activePage}</h2>
        <span className="text-xs bg-muted px-3 py-1 rounded-full font-semibold ml-auto">{filtered.length} Records</span>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["KYC ID", "Partner Name", "Aadhaar", "Status", "Date", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((k, idx) => (
                <tr key={k.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{k.id}</td>
                  <td className="px-4 py-3 font-medium">{k.partner}</td>
                  <td className="px-4 py-3 font-mono text-xs">{k.aadhaar}</td>
                  <td className="px-4 py-3"><StatusBadge status={k.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{k.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <ActionBtn icon={CheckCircle2} color="green" />
                      <ActionBtn icon={XCircle} color="red" />
                      <ActionBtn icon={FileText} color="blue" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ServicePage({ activePage }: { activePage: string }) {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Saved successfully!");
    if (e.target && e.target.reset) e.target.reset();
  };

  if (activePage === "Add Service") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Plus className="h-5 w-5 text-emerald-500" /> Add New Service
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Service Name" placeholder="Enter service name" />
            <FormField label="Service Category" type="select" options={["Recharge", "Banking", "Bill Payment", "Government", "Travel", "Insurance"]} />
            <FormField label="Provider" placeholder="Enter provider name" />
            <FormField label="Commission Type" type="select" options={["Percentage", "Flat Rate", "Per Transaction"]} />
            <FormField label="Commission Value" placeholder="Enter commission value" />
            <FormField label="Status" type="select" options={["Active", "Inactive"]} />
          </div>
          <div className="mt-6 flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
              Add Service
            </button>
            <button type="reset" className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
              Reset
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <Settings className="h-5 w-5 text-emerald-500" /> {activePage}
        </h2>
        {activePage === "All Service" && (
          <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2">
            <Plus className="h-4 w-4" /> Add Service
          </button>
        )}
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID", "Service Name", "Category", "Provider", "Status", "Commission"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {serviceTableData.map((s, idx) => (
                <tr key={s.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{s.id}</td>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-semibold">{s.category}</span>
                  </td>
                  <td className="px-4 py-3 text-xs">{s.provider}</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 font-semibold text-xs">{s.commission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export function ServiceCategoriesPage() {
  const [categories, setCategories] = useState([
    { id: 1, name: "B2B SERVICES", status: true, date: "27 Apr 2022 04:30 am" },
    { id: 2, name: "ONLINE SERVICES", status: true, date: "27 Apr 2022 04:30 am" },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [editCategory, setEditCategory] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '' });

  const toggleStatus = (id: number) => {
    setCategories(categories.map(c => c.id === id ? { ...c, status: !c.status } : c));
  };

  const handleDelete = (id: number) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleAddSubmit = (e: any) => {
    e.preventDefault();
    setCategories([...categories, {
      id: categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name: formData.name,
      status: true,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + " " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase()
    }]);
    setView('list');
    setFormData({ name: '' });
  };

  const handleEditSubmit = (e: any) => {
    e.preventDefault();
    setCategories(categories.map(c => c.id === editCategory.id ? { ...c, name: formData.name } : c));
    setView('list');
    setEditCategory(null);
    setFormData({ name: '' });
  };

  if (view === 'add' || view === 'edit') {
    return (
      <div className="bg-white rounded border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">{view === 'add' ? 'Add New Category' : 'Edit Category'}</h2>
        <form onSubmit={view === 'add' ? handleAddSubmit : handleEditSubmit} className="max-w-md flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Service Category Name</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({ name: e.target.value.toUpperCase() })}
              placeholder="Enter category name"
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm"
            />
          </div>
          <div className="flex items-center gap-3 mt-2">
            <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
              {view === 'add' ? 'SAVE' : 'UPDATE'}
            </button>
            <button type="button" onClick={() => { setView('list'); setFormData({ name: '' }); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm font-semibold transition-colors">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-blue-50/30">
        <h2 className="text-lg font-semibold text-gray-800">View All Service Categories</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Search:</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
            />
          </div>
          <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold flex items-center gap-2">
            <Plus className="h-4 w-4" /> ADD NEW
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-[#0070a8] text-white">
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider">Service Category</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-32">Status</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-48">Created on</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-32">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.map((c) => (
              <tr key={c.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                <td className="px-4 py-3 text-gray-700">{c.id}</td>
                <td className="px-4 py-3 text-gray-800 uppercase">{c.name}</td>
                <td className="px-4 py-3">
                  <div onClick={() => toggleStatus(c.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${c.status ? 'bg-green-600' : 'bg-gray-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${c.status ? 'left-[22px]' : 'left-1'}`}></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{c.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-4">
                    <button onClick={() => { setEditCategory(c); setFormData({ name: c.name }); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-5 w-5" /></button>
                    <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-5 w-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-500">Showing 1 to {filteredCategories.length} of {filteredCategories.length} entries</p>
        <div className="flex items-center">
          <button className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50">Previous</button>
          <button className="px-3 py-1.5 border-t border-b border-r border-[#0070a8] bg-[#0070a8] text-white text-sm">1</button>
          <button className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50">Next</button>
        </div>
      </div>
    </div>
  );
}

export function AllCitiesPage() {
  const allDummyCities = [
    { id: 1, state: "Telangana", name: "Adilabad" },
    { id: 2, state: "Uttar Pradesh", name: "Agra" },
    { id: 3, state: "Maharashtra", name: "Ahmed Nagar" },
    { id: 4, state: "Gujarat", name: "Ahmedabad City" },
    { id: 5, state: "Mizoram", name: "Aizawl" },
    { id: 6, state: "Rajasthan", name: "Ajmer" },
    { id: 7, state: "Maharashtra", name: "Akola" },
    { id: 8, state: "Uttar Pradesh", name: "Aligarh" },
    { id: 9, state: "Uttar Pradesh", name: "Allahabad" },
    { id: 10, state: "Kerala", name: "Alleppey" },
    { id: 11, state: "Rajasthan", name: "Alwar" },
    { id: 12, state: "Haryana", name: "Ambala" },
    { id: 13, state: "Maharashtra", name: "Amravati" },
    { id: 14, state: "Gujarat", name: "Amreli" },
    { id: 15, state: "Punjab", name: "Amritsar" },
    { id: 16, state: "Gujarat", name: "Anand" },
    { id: 17, state: "Andhra Pradesh", name: "Anantapur" },
    { id: 18, state: "Jammu and Kashmir", name: "Anantnag" },
    { id: 19, state: "Odisha", name: "Angul" },
    { id: 20, state: "Madhya Pradesh", name: "Anuppur" },
  ];

  const [cities, setCities] = useState(allDummyCities);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;

  const filteredCities = cities.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCities.length / itemsPerPage);
  const currentCities = filteredCities.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [newState, setNewState] = useState('Delhi');
  const [newCityName, setNewCityName] = useState('');
  const [editCity, setEditCity] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCityName) {
      if (view === 'edit' && editCity) {
        setCities(cities.map(c => c.id === editCity.id ? { ...c, state: newState, name: newCityName } : c));
      } else {
        setCities([{ id: cities.length + 1, state: newState, name: newCityName }, ...cities]);
      }
      setView('list');
      setNewCityName('');
      setEditCity(null);
    }
  };

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New City' : 'Edit City'}</h2>
          <button onClick={() => { setView('list'); setNewCityName(''); setEditCity(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL CITIES
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">State Name <span className="text-red-500">*</span></label>
                <select value={newState} onChange={e => setNewState(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="Delhi">Delhi</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Kerala">Kerala</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City Name<span className="text-red-500">*</span></label>
                <input type="text" required value={newCityName} onChange={e => setNewCityName(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setNewCityName(''); setEditCity(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
          NEW CITY
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Cities</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input type="text" className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-[#0070a8] text-white">
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider">State</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider">City</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentCities.map((c) => (
              <tr key={c.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                <td className="px-4 py-3 text-gray-700">{c.id}</td>
                <td className="px-4 py-3 text-gray-700">{c.state}</td>
                <td className="px-4 py-3 text-gray-700">{c.name}</td>
                <td className="px-4 py-3">
                  <button onClick={() => { setEditCity(c); setNewState(c.state); setNewCityName(c.name); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-5 w-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing {filteredCities.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredCities.length)} of {filteredCities.length} entries
        </p>
        <div className="flex items-center">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }).map((_, idx) => {
            const page = idx + 1;
            return (
              <button 
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                  currentPage === page 
                    ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                    : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            )
          })}
          
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>

    </div>
    </div>
  );
}

export function UserTypesPage() {
  const [userTypes, setUserTypes] = useState([
    { id: 1, type: "Whitelebel", date: "21 Jul 2021 06:33 pm", status: true },
    { id: 2, type: "Super Distributor", date: "21 Jul 2021 06:33 pm", status: true },
    { id: 3, type: "Distributor", date: "21 Jul 2021 06:33 pm", status: true },
    { id: 4, type: "Retailer", date: "21 Jul 2021 06:33 pm", status: true },
    { id: 6, type: "Employee", date: "16 Aug 2021 08:32 pm", status: true },
  ]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [editType, setEditType] = useState<any>(null);
  const [formData, setFormData] = useState({ type: '' });
  const itemsPerPage = 10;

  const filteredUserTypes = userTypes.filter(u => 
    u.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUserTypes.length / itemsPerPage);
  const currentUserTypes = filteredUserTypes.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleStatus = (id: number) => {
    setUserTypes(userTypes.map(u => u.id === id ? { ...u, status: !u.status } : u));
  };

  const handleDelete = (id: number) => {
    setUserTypes(userTypes.filter(u => u.id !== id));
  };

  const handleAddSubmit = (e: any) => {
    e.preventDefault();
    setUserTypes([...userTypes, {
      id: userTypes.length ? Math.max(...userTypes.map(u => u.id)) + 1 : 1,
      type: formData.type,
      status: true,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + " " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase()
    }]);
    setView('list');
    setFormData({ type: '' });
  };

  const handleEditSubmit = (e: any) => {
    e.preventDefault();
    setUserTypes(userTypes.map(u => u.id === editType.id ? { ...u, type: formData.type } : u));
    setView('list');
    setEditType(null);
    setFormData({ type: '' });
  };

  if (view === 'add' || view === 'edit') {
    return (
      <div className="bg-white rounded border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">{view === 'add' ? 'Add New User Type' : 'Edit User Type'}</h2>
        <form onSubmit={view === 'add' ? handleAddSubmit : handleEditSubmit} className="max-w-md flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">User Type Name</label>
            <input 
              type="text" 
              required
              value={formData.type}
              onChange={(e) => setFormData({ type: e.target.value })}
              placeholder="Enter user type"
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm"
            />
          </div>
          <div className="flex items-center gap-3 mt-2">
            <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
              {view === 'add' ? 'SAVE' : 'UPDATE'}
            </button>
            <button type="button" onClick={() => { setView('list'); setFormData({ type: '' }); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm font-semibold transition-colors">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">View All User Types</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Search:</span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
            />
          </div>
          <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold flex items-center gap-2">
            <Plus className="h-4 w-4" /> ADD NEW
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-[#0070a8] text-white">
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Type</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider">Created on</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-32">Status</th>
              <th className="px-4 py-3 font-semibold text-sm tracking-wider w-32">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUserTypes.map((u) => (
              <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                <td className="px-4 py-3 text-gray-700">{u.id}</td>
                <td className="px-4 py-3 text-gray-700">{u.type}</td>
                <td className="px-4 py-3 text-gray-700">{u.date}</td>
                <td className="px-4 py-3">
                  <div onClick={() => toggleStatus(u.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${u.status ? 'bg-green-600' : 'bg-gray-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${u.status ? 'left-[22px]' : 'left-1'}`}></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  <div className="flex items-center gap-4">
                    <button onClick={() => { setEditType(u); setFormData({ type: u.type }); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-5 w-5" /></button>
                    <button onClick={() => handleDelete(u.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-5 w-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing {filteredUserTypes.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredUserTypes.length)} of {filteredUserTypes.length} entries
        </p>
        <div className="flex items-center">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }).map((_, idx) => {
            const page = idx + 1;
            return (
              <button 
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                  currentPage === page 
                    ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                    : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            )
          })}
          
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export function AllServicesPage() {
  const [services, setServices] = useState([
    { id: 11, title: "Mini Statement", category: "", type: "NA", date: "3 Oct 2021 06:00 pm", status: true },
    { id: 12, title: "Micro ATM", category: "B2B SERVICES", type: "Internal Service", date: "3 Oct 2021 06:00 pm", status: true },
    { id: 13, title: "Fund Transfer", category: "B2B SERVICES", type: "Internal Service", date: "3 Oct 2021 06:01 pm", status: true },
    { id: 14, title: "UTI Pan Card", category: "B2B SERVICES", type: "Internal Service", date: "3 Oct 2021 06:02 pm", status: false },
    { id: 15, title: "Account Opening", category: "", type: "NA", date: "3 Oct 2021 06:02 pm", status: false },
    { id: 16, title: "FastTag", category: "B2B SERVICES", type: "Internal Service", date: "3 Oct 2021 06:03 pm", status: true },
    { id: 17, title: "Transaction History", category: "", type: "NA", date: "3 Oct 2021 06:18 pm", status: true },
    { id: 18, title: "UPI Collection", category: "B2B SERVICES", type: "Internal Service", date: "21 Nov 2021 01:50 pm", status: true },
    { id: 19, title: "Insurance", category: "", type: "NA", date: "21 Nov 2021 01:50 pm", status: true },
    { id: 20, title: "Bus Booking", category: "B2B SERVICES", type: "Internal Service", date: "21 Nov 2021 01:50 pm", status: false },
    { id: 21, title: "Mobile Recharge", category: "B2B SERVICES", type: "Internal Service", date: "22 Nov 2021 10:00 am", status: true },
    { id: 22, title: "DTH Recharge", category: "B2B SERVICES", type: "Internal Service", date: "22 Nov 2021 10:15 am", status: true },
    { id: 23, title: "Electricity Bill", category: "B2B SERVICES", type: "Internal Service", date: "22 Nov 2021 10:30 am", status: true },
    { id: 24, title: "Water Bill", category: "B2B SERVICES", type: "Internal Service", date: "22 Nov 2021 10:45 am", status: false },
    { id: 25, title: "Gas Bill", category: "B2B SERVICES", type: "Internal Service", date: "22 Nov 2021 11:00 am", status: true },
    { id: 26, title: "Credit Card Bill", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 09:00 am", status: true },
    { id: 27, title: "Flight Booking", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 09:30 am", status: true },
    { id: 28, title: "Train Booking", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 10:00 am", status: false },
    { id: 29, title: "Hotel Booking", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 10:30 am", status: true },
    { id: 30, title: "Gift Cards", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 11:00 am", status: true },
    { id: 31, title: "Loan EMI", category: "B2B SERVICES", type: "Internal Service", date: "23 Nov 2021 11:30 am", status: true },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [newCategory, setNewCategory] = useState('ONLINE SERVICES');
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('');
  const [editService, setEditService] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle && newCategory && newType) {
      if (view === 'edit' && editService) {
        setServices(services.map(s => s.id === editService.id ? { ...s, title: newTitle, category: newCategory, type: newType } : s));
      } else {
        setServices([{ 
          id: services.length ? Math.max(...services.map(s => s.id)) + 1 : 1, 
          title: newTitle, 
          category: newCategory, 
          type: newType, 
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + " " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase(),
          status: true 
        }, ...services]);
      }
      setView('list');
      setNewTitle('');
      setNewType('');
      setEditService(null);
    }
  };

  const toggleStatus = (id: number) => {
    setServices(services.map(s => s.id === id ? { ...s, status: !s.status } : s));
  };

  const filteredServices = services.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const currentServices = filteredServices.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New Service' : 'Edit Service'}</h2>
          <button onClick={() => { setView('list'); setNewTitle(''); setNewType(''); setEditService(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL SERVICES
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Category <span className="text-red-500">*</span></label>
                <select required value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="ONLINE SERVICES">ONLINE SERVICES</option>
                  <option value="B2B SERVICES">B2B SERVICES</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Name <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Enter service title" required value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Image/Icon</label>
                <input type="file" className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0070a8] text-sm file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Type <span className="text-red-500">*</span></label>
                <select required value={newType} onChange={e => setNewType(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="">-- select --</option>
                  <option value="Internal Service">Internal Service</option>
                  <option value="External API">External API</option>
                </select>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setNewTitle(''); setNewType(''); setEditService(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" /> ADD NEW SERVICE
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Services</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-12">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Service Title</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Service Category</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Service Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Created on</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentServices.map((s) => (
                <tr key={s.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                  <td className="px-4 py-3 text-gray-700">{s.id}</td>
                  <td className="px-4 py-3 text-gray-700 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100">
                      <Settings className="w-4 h-4" />
                    </div>
                    {s.title}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{s.category}</td>
                  <td className="px-4 py-3 text-gray-700">{s.type}</td>
                  <td className="px-4 py-3 text-gray-700">{s.date}</td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(s.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${s.status ? 'bg-green-600' : 'bg-red-600'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${s.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <button onClick={() => { setEditService(s); setNewTitle(s.title); setNewCategory(s.category); setNewType(s.type); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-5 w-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
      {/* Pagination Footer */}
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing {filteredServices.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredServices.length)} of {filteredServices.length} entries
        </p>
        <div className="flex items-center">
          <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                    currentPage === page 
                      ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AllPlansPage() {
  const [plans, setPlans] = useState([
    { id: 7, type: "Retailer", name: "Retailer Plan", date: "23 Dec 2022 12:20 pm", status: true },
    { id: 8, type: "Distributor", name: "Distributor Plan", date: "28 Dec 2022 05:24 pm", status: true },
    { id: 10, type: "Super Distributor", name: "Super Distributor Basic", date: "14 Feb 2023 05:58 pm", status: true },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [newUserType, setNewUserType] = useState('Retailer');
  const [newPlanName, setNewPlanName] = useState('');
  const [editPlan, setEditPlan] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserType && newPlanName) {
      if (view === 'edit' && editPlan) {
        setPlans(plans.map(p => p.id === editPlan.id ? { ...p, type: newUserType, name: newPlanName } : p));
      } else {
        setPlans([{ 
          id: plans.length ? Math.max(...plans.map(p => p.id)) + 1 : 1, 
          type: newUserType, 
          name: newPlanName, 
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + " " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase(),
          status: true 
        }, ...plans]);
      }
      setView('list');
      setNewUserType('Retailer');
      setNewPlanName('');
      setEditPlan(null);
    }
  };

  const toggleStatus = (id: number) => {
    setPlans(plans.map(p => p.id === id ? { ...p, status: !p.status } : p));
  };

  const handleDelete = (id: number) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  const filteredPlans = plans.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPlans.length / itemsPerPage) || 1;
  const currentPlans = filteredPlans.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New Plan' : 'Edit Plan'}</h2>
          <button onClick={() => { setView('list'); setNewUserType('Retailer'); setNewPlanName(''); setEditPlan(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL PLANS
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select User Type <span className="text-red-500">*</span></label>
                <select required value={newUserType} onChange={e => setNewUserType(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="Retailer">Retailer</option>
                  <option value="Distributor">Distributor</option>
                  <option value="Super Distributor">Super Distributor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Plan Name</label>
                <input type="text" placeholder="Enter Plan title" value={newPlanName} onChange={e => setNewPlanName(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setNewUserType('Retailer'); setNewPlanName(''); setEditPlan(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" /> ADD NEW PLAN
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Plans</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Plan Name</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Created on</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentPlans.map((p) => (
                <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                  <td className="px-4 py-3 text-gray-700">{p.id}</td>
                  <td className="px-4 py-3 text-gray-700">{p.type}</td>
                  <td className="px-4 py-3 text-gray-700">{p.name}</td>
                  <td className="px-4 py-3 text-gray-700">{p.date}</td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(p.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${p.status ? 'bg-green-600' : 'bg-red-600'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${p.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="flex items-center gap-3">
                      <button onClick={() => { setEditPlan(p); setNewUserType(p.type); setNewPlanName(p.name); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredPlans.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredPlans.length)} of {filteredPlans.length} entries
          </p>
          <div className="flex items-center">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                    currentPage === page 
                      ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AllCommissionSlotsPage() {
  const [slots, setSlots] = useState([
    { id: 1, userType: "Retailer", service: "Mobile Recharge", subService: "Airtel", commType: "By Percentage", range: "Rs 1.00 - 1000.00", amount: "2.00 %", plan: "Retailer Plan", chain: "Chain", status: true },
    { id: 2, userType: "Distributor", service: "Mobile Recharge", subService: "Airtel", commType: "By Percentage", range: "Rs 1.00 - 1000.00", amount: "4.00 %", plan: "Distributor Plan", chain: "Chain", status: true },
    { id: 3, userType: "Retailer", service: "AEPS", subService: "", commType: "By Percentage", range: "Rs 1.00 - 1000.00", amount: "5.00 %", plan: "Retailer Plan", chain: "Chain", status: true },
    { id: 4, userType: "Distributor", service: "AEPS", subService: "", commType: "By Percentage", range: "Rs 1.00 - 1000.00", amount: "3.00 %", plan: "Distributor Plan", chain: "Chain", status: true },
    { id: 5, userType: "Retailer", service: "Aadhar Pay", subService: "", commType: "By Percentage", range: "Rs 1.00 - 1000.00", amount: "5.00 %", plan: "Retailer Plan", chain: "Self", status: true },
    { id: 7, userType: "Retailer", service: "Money Transfer", subService: "", commType: "By Amount", range: "Rs 1.00 - 1000.00", amount: "Rs 5.00", plan: "Retailer Plan", chain: "Self", status: true },
    { id: 8, userType: "Distributor", service: "Move To Bank", subService: "IMPS", commType: "By Amount", range: "Rs 1.00 - 1000.00", amount: "Rs 3.00", plan: "Distributor Plan", chain: "Self", status: true },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [editSlot, setEditSlot] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    userType: 'Retailer',
    plan: 'Retailer Plan',
    service: '',
    commType: '',
    fromAmount: '',
    toAmount: '',
    transactionType: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.userType && formData.plan) {
      if (view === 'edit' && editSlot) {
        setSlots(slots.map(s => s.id === editSlot.id ? { ...s, userType: formData.userType, plan: formData.plan, service: formData.service || s.service, commType: formData.commType || s.commType, range: formData.fromAmount && formData.toAmount ? `Rs ${formData.fromAmount} - ${formData.toAmount}` : s.range, chain: formData.transactionType || s.chain } : s));
      } else {
        setSlots([{ 
          id: slots.length ? Math.max(...slots.map(s => s.id)) + 1 : 1, 
          userType: formData.userType, 
          service: formData.service || "New Service",
          subService: "",
          commType: formData.commType || "By Amount",
          range: formData.fromAmount && formData.toAmount ? `Rs ${formData.fromAmount} - ${formData.toAmount}` : "Rs 1.00 - 1000.00",
          amount: "Rs 0.00",
          plan: formData.plan, 
          chain: formData.transactionType || "Self",
          status: true 
        }, ...slots]);
      }
      setView('list');
      setEditSlot(null);
    }
  };

  const toggleStatus = (id: number) => {
    setSlots(slots.map(s => s.id === id ? { ...s, status: !s.status } : s));
  };

  const handleDelete = (id: number) => {
    setSlots(slots.filter(s => s.id !== id));
  };

  const filteredSlots = slots.filter(s => 
    s.userType.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.plan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredSlots.length / itemsPerPage) || 1;
  const currentSlots = filteredSlots.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add Commission Slot' : 'Edit Commission Slot'}</h2>
          <button onClick={() => setView('list')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL SLOTS
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">User Type <span className="text-red-500">*</span></label>
                <select required value={formData.userType} onChange={e => setFormData({...formData, userType: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="Retailer">Retailer</option>
                  <option value="Distributor">Distributor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Plan <span className="text-red-500">*</span></label>
                <select required value={formData.plan} onChange={e => setFormData({...formData, plan: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="Retailer Plan">Retailer Plan</option>
                  <option value="Distributor Plan">Distributor Plan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service <span className="text-red-500">*</span></label>
                <select required value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="">-- Choose --</option>
                  <option value="Mobile Recharge">Mobile Recharge</option>
                  <option value="AEPS">AEPS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Commission Type <span className="text-red-500">*</span></label>
                <select required value={formData.commType} onChange={e => setFormData({...formData, commType: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="">-- Choose --</option>
                  <option value="By Percentage">By Percentage</option>
                  <option value="By Amount">By Amount</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">From Amount <span className="text-red-500">*</span></label>
                <input type="text" placeholder="From Amount" value={formData.fromAmount} onChange={e => setFormData({...formData, fromAmount: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">To Amount <span className="text-red-500">*</span></label>
                <input type="text" placeholder="To Amount" value={formData.toAmount} onChange={e => setFormData({...formData, toAmount: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Transaction Type <span className="text-red-500">*</span></label>
                <select required value={formData.transactionType} onChange={e => setFormData({...formData, transactionType: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="">-- Choose --</option>
                  <option value="Chain">Chain</option>
                  <option value="Self">Self</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">For Any Specific User</label>
                <input type="text" placeholder="Enter User Login Id" className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => setView('list')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" /> ADD NEW SLOT
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Commission Slots</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Service</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Commision Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Amount Range</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Amount / Percentage</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Plan</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Chain Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentSlots.map((s) => (
                <tr key={s.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                  <td className="px-4 py-3 text-gray-700">{s.id}</td>
                  <td className="px-4 py-3 text-gray-700">{s.userType}</td>
                  <td className="px-4 py-3 text-gray-700">
                    <div>{s.service}</div>
                    {s.subService && <div className="text-blue-500 font-semibold">{s.subService}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{s.commType}</td>
                  <td className="px-4 py-3 text-gray-700">{s.range}</td>
                  <td className="px-4 py-3 text-gray-700">{s.amount}</td>
                  <td className="px-4 py-3 text-gray-700">{s.plan}</td>
                  <td className="px-4 py-3 text-gray-700">{s.chain}</td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(s.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${s.status ? 'bg-green-600' : 'bg-red-600'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${s.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="flex flex-col gap-1">
                      <button onClick={() => { setEditSlot(s); setFormData({ ...formData, userType: s.userType, plan: s.plan, service: s.service, commType: s.commType, transactionType: s.chain }); setView('edit'); }} className="text-blue-500 hover:text-blue-700 w-fit"><Edit className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-700 w-fit"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredSlots.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredSlots.length)} of {filteredSlots.length} entries
          </p>
          <div className="flex items-center">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                    currentPage === page 
                      ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AllAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([
    { 
      id: 1, 
      userType: "Retailer", 
      message: "Welcome to Dactilar Technologies Pvt LTD | Please call +91-8700335031, +91-9939999463 for any queries", 
      created: "2023-01-18 16:54:09", 
      updated: "2023-01-19 12:12:05", 
      status: true 
    }
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [userType, setUserType] = useState('');
  const [message, setMessage] = useState('');
  const [editAnnouncement, setEditAnnouncement] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType && message) {
      const now = new Date();
      const dateStr = now.toISOString().replace('T', ' ').slice(0, 19);
      if (view === 'edit' && editAnnouncement) {
        setAnnouncements(announcements.map(a => a.id === editAnnouncement.id ? { ...a, userType, message, updated: dateStr } : a));
      } else {
        setAnnouncements([{ 
          id: announcements.length ? Math.max(...announcements.map(a => a.id)) + 1 : 1, 
          userType, 
          message, 
          created: dateStr, 
          updated: dateStr, 
          status: true 
        }, ...announcements]);
      }
      setView('list');
      setUserType('');
      setMessage('');
      setEditAnnouncement(null);
    }
  };

  const toggleStatus = (id: number) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, status: !a.status } : a));
  };

  const handleDelete = (id: number) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const filteredAnnouncements = announcements.filter(a => 
    a.userType.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredAnnouncements.length / itemsPerPage) || 1;
  const currentAnnouncements = filteredAnnouncements.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New Announcement' : 'Edit Announcement'}</h2>
          <button onClick={() => { setView('list'); setUserType(''); setMessage(''); setEditAnnouncement(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL ANNOUNCEMENTS
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">For User Type <span className="text-red-500">*</span></label>
              <select required value={userType} onChange={e => setUserType(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                <option value="">-- Choose --</option>
                <option value="Retailer">Retailer</option>
                <option value="Distributor">Distributor</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Announcement Message <span className="text-red-500">*</span></label>
              <input type="text" value={message} onChange={e => setMessage(e.target.value)} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setUserType(''); setMessage(''); setEditAnnouncement(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" /> ADD NEW ANNOUNCEMENT
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Announcements</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-[350px]">Message</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Created on</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Updated on</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentAnnouncements.map((a) => (
                <tr key={a.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                  <td className="px-4 py-3 text-gray-700">{a.id}</td>
                  <td className="px-4 py-3 text-gray-700">{a.userType}</td>
                  <td className="px-4 py-3 text-gray-700">{a.message}</td>
                  <td className="px-4 py-3 text-gray-700">{a.created}</td>
                  <td className="px-4 py-3 text-gray-700">{a.updated}</td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(a.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${a.status ? 'bg-green-600' : 'bg-red-600'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${a.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="flex items-center gap-3">
                      <button onClick={() => { setEditAnnouncement(a); setUserType(a.userType); setMessage(a.message); setView('edit'); }} className="text-blue-500 hover:text-blue-700"><Edit className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(a.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredAnnouncements.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredAnnouncements.length)} of {filteredAnnouncements.length} entries
          </p>
          <div className="flex items-center">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                    currentPage === page 
                      ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ViewAllBanksPage() {
  const [banks, setBanks] = useState([
    { 
      id: 3, 
      bankName: "A B BANK LIMITED", 
      accountHolder: "dvfdkvkfd", 
      accountNo: "34543435", 
      ifscCode: "dfmvkdfm", 
      status: true 
    }
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  
  const [view, setView] = useState<'list'|'add'|'edit'>('list');
  const [editBank, setEditBank] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    bankName: '',
    accountHolder: '',
    accountNo: '',
    ifscCode: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.bankName && formData.accountHolder && formData.accountNo && formData.ifscCode) {
      if (view === 'edit' && editBank) {
        setBanks(banks.map(b => b.id === editBank.id ? { ...b, ...formData } : b));
      } else {
        setBanks([{ 
          id: banks.length ? Math.max(...banks.map(b => b.id)) + 1 : 1, 
          ...formData,
          status: true 
        }, ...banks]);
      }
      setView('list');
      setFormData({ bankName: '', accountHolder: '', accountNo: '', ifscCode: '' });
      setEditBank(null);
    }
  };

  const toggleStatus = (id: number) => {
    setBanks(banks.map(b => b.id === id ? { ...b, status: !b.status } : b));
  };

  const handleDelete = (id: number) => {
    setBanks(banks.filter(b => b.id !== id));
  };

  const filteredBanks = banks.filter(b => 
    b.bankName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.accountHolder.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.accountNo.includes(searchQuery) ||
    b.ifscCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredBanks.length / itemsPerPage) || 1;
  const currentBanks = filteredBanks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New Account' : 'Edit Account'}</h2>
          <button onClick={() => { setView('list'); setFormData({ bankName: '', accountHolder: '', accountNo: '', ifscCode: '' }); setEditBank(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL ACCOUNTS
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bank Name <span className="text-red-500">*</span></label>
                <select required value={formData.bankName} onChange={e => setFormData({...formData, bankName: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="">Select Bank</option>
                  <option value="A B BANK LIMITED">A B BANK LIMITED</option>
                  <option value="HDFC BANK">HDFC BANK</option>
                  <option value="ICICI BANK">ICICI BANK</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Account Holder Name <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Account Holder Name" value={formData.accountHolder} onChange={e => setFormData({...formData, accountHolder: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Account Number <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Account Number" value={formData.accountNo} onChange={e => setFormData({...formData, accountNo: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">IFSC Code <span className="text-red-500">*</span></label>
                <input type="text" placeholder="IFSC Code" value={formData.ifscCode} onChange={e => setFormData({...formData, ifscCode: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setFormData({ bankName: '', accountHolder: '', accountNo: '', ifscCode: '' }); setEditBank(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" /> ADD NEW ACCOUNT
        </button>
      </div>
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">View All Banks</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search:</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm outline-none focus:border-[#0070a8] w-48" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-16">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Bank Name</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Account Holder</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Account No</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">IFSC Code</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentBanks.map((b) => (
                <tr key={b.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white">
                  <td className="px-4 py-3 text-gray-700">{b.id}</td>
                  <td className="px-4 py-3 text-gray-700 font-semibold">{b.bankName}</td>
                  <td className="px-4 py-3 text-gray-700">{b.accountHolder}</td>
                  <td className="px-4 py-3 text-gray-700">{b.accountNo}</td>
                  <td className="px-4 py-3 text-gray-700">{b.ifscCode}</td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(b.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${b.status ? 'bg-green-600' : 'bg-red-600'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${b.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="flex items-center gap-3">
                      <button onClick={() => { setEditBank(b); setFormData({ bankName: b.bankName, accountHolder: b.accountHolder, accountNo: b.accountNo, ifscCode: b.ifscCode }); setView('edit'); }} className="bg-purple-600 text-white p-1.5 rounded-full hover:bg-purple-700 w-fit"><Edit className="h-3 w-3" /></button>
                      <button onClick={() => handleDelete(b.id)} className="bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 w-fit"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredBanks.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, filteredBanks.length)} of {filteredBanks.length} entries
          </p>
          <div className="flex items-center">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-gray-300 bg-white text-gray-600 text-sm rounded-l hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border-t border-b border-r text-sm ${
                    currentPage === page 
                      ? 'border-[#0070a8] bg-[#0070a8] text-white' 
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1.5 border-t border-b border-r border-gray-300 bg-white text-gray-600 text-sm rounded-r hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ViewAllUsersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [view, setView] = useState<'list' | 'add' | 'edit' | 'kyc'>('list');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [editUser, setEditUser] = useState<any>(null);
  const [showFilter, setShowFilter] = useState(true);

  // Input states
  const [inputUserType, setInputUserType] = useState('All');
  const [inputParentUser, setInputParentUser] = useState('');
  const [inputAccountStatus, setInputAccountStatus] = useState('All');
  const [inputKycStatus, setInputKycStatus] = useState('All');

  // Applied filter states
  const [filterUserType, setFilterUserType] = useState('All');
  const [filterParentUser, setFilterParentUser] = useState('');
  const [filterAccountStatus, setFilterAccountStatus] = useState('All');
  const [filterKycStatus, setFilterKycStatus] = useState('All');

  const [formData, setFormData] = useState({
    outletName: '', name: '', mobile: '', userId: '', userType: 'Retailer',
    emailId: '', pincode: '', pan: '', aadhar: '', state: '', city: '',
    address: '', dob: '', gender: 'Male', planName: 'Basic', walletBalance: '₹0.00'
  });

  // Dummy user data
  const [users, setUsers] = useState([
    {
      id: 1,
      outletName: "Tech Outlet",
      name: "John Doe",
      mobile: "9876543210",
      userId: "USR-001",
      userType: "Retailer",
      emailId: "john@example.com",
      pincode: "110001",
      pan: "ABCDE1234F",
      aadhar: "123456789012",
      state: "Delhi",
      city: "New Delhi",
      address: "123 Main St",
      dob: "1990-01-01",
      gender: "Male",
      walletBalance: "₹1,500.00",
      planName: "Basic",
      joinDate: "2023-01-10",
      parentId: "admin@admin.com",
      parentName: "Admin",
      status: true,
      eKycStatus: "PENDING",
      kycStatus: "NOT SUBMITTED"
    },
    {
      id: 2,
      outletName: "Smart Shop",
      name: "Jane Smith",
      mobile: "9876543211",
      userId: "USR-002",
      userType: "Distributor",
      emailId: "jane@example.com",
      pincode: "110002",
      pan: "FGHIJ5678K",
      aadhar: "123456789013",
      state: "Delhi",
      city: "New Delhi",
      address: "456 Side St",
      dob: "1992-05-15",
      gender: "Female",
      walletBalance: "₹5,200.00",
      planName: "Premium",
      joinDate: "2023-02-20",
      parentId: "DAC0151",
      parentName: "Test Retailer22",
      status: true,
      eKycStatus: "VERIFIED",
      kycStatus: "VERIFIED"
    }
  ]);

  const handleFilter = () => {
    setFilterUserType(inputUserType);
    setFilterParentUser(inputParentUser);
    setFilterAccountStatus(inputAccountStatus);
    setFilterKycStatus(inputKycStatus);
    setCurrentPage(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    if (view === 'edit' && editUser) {
      setUsers(users.map(u => u.id === editUser.id ? { ...u, ...formData } : u));
    } else {
      setUsers([{
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        ...formData,
        joinDate: dateStr,
        parentId: "admin@admin.com",
        parentName: "Admin",
        status: true,
        eKycStatus: "PENDING",
        kycStatus: "NOT SUBMITTED"
      }, ...users]);
    }
    setView('list');
    setEditUser(null);
  };

  const toggleStatus = (id: number) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: !u.status } : u));
  };

  const handleDelete = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const filteredUsers = users.filter(u => {
    let match = true;
    if (filterUserType !== 'All' && u.userType !== filterUserType) match = false;
    if (filterAccountStatus !== 'All') {
      if (filterAccountStatus === 'Active' && !u.status) match = false;
      if (filterAccountStatus === 'Inactive' && u.status) match = false;
    }
    if (filterKycStatus !== 'All') {
      if (filterKycStatus === 'Approved' && u.kycStatus !== 'VERIFIED') match = false;
      if (filterKycStatus === 'Pending' && u.kycStatus !== 'PENDING' && u.kycStatus !== 'NOT SUBMITTED') match = false;
      if (filterKycStatus === 'Rejected' && u.kycStatus !== 'REJECTED') match = false;
    }
    if (filterParentUser && !u.parentId.toLowerCase().includes(filterParentUser.toLowerCase()) && !u.parentName.toLowerCase().includes(filterParentUser.toLowerCase())) match = false;
    return match;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const currentUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (view === 'add' || view === 'edit') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">{view === 'add' ? 'Add New User' : 'Edit User'}</h2>
          <button onClick={() => { setView('list'); setEditUser(null); }} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            ALL USERS
          </button>
        </div>
        <div className="bg-white rounded border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Outlet Name <span className="text-red-500">*</span></label>
                <input type="text" value={formData.outletName} onChange={e => setFormData({...formData, outletName: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name <span className="text-red-500">*</span></label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile <span className="text-red-500">*</span></label>
                <input type="text" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">User ID <span className="text-red-500">*</span></label>
                <input type="text" value={formData.userId} onChange={e => setFormData({...formData, userId: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email ID <span className="text-red-500">*</span></label>
                <input type="email" value={formData.emailId} onChange={e => setFormData({...formData, emailId: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">User Type <span className="text-red-500">*</span></label>
                <select value={formData.userType} onChange={e => setFormData({...formData, userType: e.target.value})} required className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
                  <option value="Retailer">Retailer</option>
                  <option value="Distributor">Distributor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                <input type="text" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                <input type="text" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pincode</label>
                <input type="text" value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button type="submit" className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                {view === 'add' ? 'SUBMIT' : 'UPDATE'}
              </button>
              <button type="button" onClick={() => { setView('list'); setEditUser(null); }} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  if (view === 'kyc' && selectedUser) {
    const kycDetails = [
      { id: 1, type: "User Id", value: selectedUser.userId },
      { id: 2, type: "Email Id", value: selectedUser.emailId },
      { id: 3, type: "Name", value: selectedUser.name },
      { id: 4, type: "Mobile", value: selectedUser.mobile },
      { id: 5, type: "Firm Name", value: selectedUser.outletName },
      { id: 6, type: "Aadhar No", value: selectedUser.aadhar },
      { id: 7, type: "Pan No", value: selectedUser.pan },
      { id: 8, type: "Aadhar Front", value: "Not Uploaded", isBadge: true },
      { id: 9, type: "Aadhar Back", value: "Not Uploaded", isBadge: true },
      { id: 10, type: "Pan Card", value: "Not Uploaded", isBadge: true },
      { id: 11, type: "Photo", value: "Not Uploaded", isBadge: true },
    ];

    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center bg-white p-4 rounded border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">User KYC Details</h2>
          <button onClick={() => setView('list')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
            BACK TO USERS
          </button>
        </div>
        
        <div className="bg-white rounded border border-gray-200 overflow-hidden">
          <div className="p-6 text-center">
            <h3 className="text-2xl font-bold text-red-600 mb-6">KYC details Not Submitted yet.</h3>
          </div>
          
          <table className="w-full text-sm text-left border-t border-gray-200">
            <thead>
              <tr className="bg-[#0070a8] text-white">
                <th className="px-6 py-4 font-semibold text-sm tracking-wider w-16 border-b border-gray-200">#</th>
                <th className="px-6 py-4 font-semibold text-sm tracking-wider w-1/3 border-b border-gray-200">Information Type</th>
                <th className="px-6 py-4 font-semibold text-sm tracking-wider border-b border-gray-200">Details</th>
              </tr>
            </thead>
            <tbody>
              {kycDetails.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 bg-white">
                  <td className="px-6 py-4 text-gray-700">{item.id}</td>
                  <td className="px-6 py-4 text-gray-700">{item.type}</td>
                  <td className="px-6 py-4 text-gray-700 font-medium">
                    {item.isBadge ? (
                      <span className="bg-[#e53935] text-white px-3 py-1 rounded text-xs font-semibold shadow-sm tracking-wider uppercase">
                        {item.value}
                      </span>
                    ) : (
                      item.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Header with Title and Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">View All Users</h2>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowFilter(!showFilter)} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
            <Filter className="h-4 w-4" /> FILTER USERS
          </button>
          <button onClick={() => setView('add')} className="bg-[#0070a8] hover:bg-[#005c8a] text-white px-4 py-2 rounded text-sm font-semibold shadow-sm transition-colors flex items-center gap-2">
            <UserPlus className="h-4 w-4" /> ADD NEW
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <div className="bg-white rounded border border-gray-200 p-4 flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-semibold text-gray-700 mb-1">User Type</label>
            <select value={inputUserType} onChange={e => setInputUserType(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
              <option value="All">All</option>
              <option value="Retailer">Retailer</option>
              <option value="Distributor">Distributor</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Parent User</label>
            <input type="text" value={inputParentUser} onChange={e => setInputParentUser(e.target.value)} placeholder="All" className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm" />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Account Status</label>
            <select value={inputAccountStatus} onChange={e => setInputAccountStatus(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-semibold text-gray-700 mb-1">KYC Status</label>
            <select value={inputKycStatus} onChange={e => setInputKycStatus(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#0070a8] text-sm bg-white">
              <option value="All">All</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div>
            <button onClick={handleFilter} className="bg-[#2a2a4a] hover:bg-[#1a1a2a] text-white px-8 py-2 rounded text-sm font-semibold shadow-sm transition-colors">
              Search
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#0070a8] text-white whitespace-nowrap">
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">#</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Outlet Name</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Name</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Mobile</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Id</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">User Type</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Email Id</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Pincode</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Pan</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Aadhar</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">State</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">City</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider min-w-[150px]">Address</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">DOB</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Gender</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Wallet Balance</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Plan Name</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Join Date</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Parent Id</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-24">Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">E-Kyc Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider">Kyc Status</th>
                <th className="px-4 py-3 font-semibold text-sm tracking-wider w-32">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((u) => (
                <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50 bg-white whitespace-nowrap">
                  <td className="px-4 py-3 text-gray-700">{u.id}</td>
                  <td className="px-4 py-3 text-gray-700 font-medium">{u.outletName}</td>
                  <td className="px-4 py-3 text-gray-700">{u.name}</td>
                  <td className="px-4 py-3 text-gray-700">{u.mobile}</td>
                  <td className="px-4 py-3 text-gray-700">{u.userId}</td>
                  <td className="px-4 py-3 text-gray-700">{u.userType}</td>
                  <td className="px-4 py-3 text-gray-700">{u.emailId}</td>
                  <td className="px-4 py-3 text-gray-700">{u.pincode}</td>
                  <td className="px-4 py-3 text-gray-700">{u.pan}</td>
                  <td className="px-4 py-3 text-gray-700">{u.aadhar}</td>
                  <td className="px-4 py-3 text-gray-700">{u.state}</td>
                  <td className="px-4 py-3 text-gray-700">{u.city}</td>
                  <td className="px-4 py-3 text-gray-700 truncate max-w-[200px]" title={u.address}>{u.address}</td>
                  <td className="px-4 py-3 text-gray-700">{u.dob}</td>
                  <td className="px-4 py-3 text-gray-700">{u.gender}</td>
                  <td className="px-4 py-3 text-gray-700 font-semibold">{u.walletBalance}</td>
                  <td className="px-4 py-3 text-gray-700">{u.planName}</td>
                  <td className="px-4 py-3 text-gray-700">{u.joinDate}</td>
                  <td className="px-4 py-3">
                    <div className="text-gray-800 text-sm">{u.parentId}</div>
                    <div className="text-gray-500 text-xs">{u.parentName}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleStatus(u.id)} className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${u.status ? 'bg-green-600' : 'bg-gray-300'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${u.status ? 'left-[22px]' : 'left-1'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                      u.eKycStatus === 'VERIFIED' ? 'bg-[#0070a8] text-white' : 'bg-[#fce4ec] text-[#d81b60]'
                    }`}>
                      {u.eKycStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                      u.kycStatus === 'VERIFIED' ? 'bg-[#0070a8] text-white' : 'bg-[#fce4ec] text-[#d81b60]'
                    }`}>
                      {u.kycStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setSelectedUser(u); setView('kyc'); }} className="bg-[#fbc02d] text-white p-1.5 rounded-full hover:bg-yellow-600 w-8 h-8 flex items-center justify-center transition-colors">
                        <CreditCard className="h-4 w-4" />
                      </button>
                      <button onClick={() => { 
                        setEditUser(u); 
                        setFormData({ 
                          outletName: u.outletName, name: u.name, mobile: u.mobile, userId: u.userId, userType: u.userType,
                          emailId: u.emailId, pincode: u.pincode, pan: u.pan, aadhar: u.aadhar, state: u.state, city: u.city,
                          address: u.address, dob: u.dob, gender: u.gender, planName: u.planName, walletBalance: u.walletBalance
                        }); 
                        setView('edit'); 
                      }} className="text-[#0288d1] border border-[#0288d1] p-1 rounded hover:bg-[#0288d1] hover:text-white transition-colors w-8 h-8 flex items-center justify-center">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(u.id)} className="text-[#d32f2f] border border-[#d32f2f] p-1 rounded hover:bg-[#d32f2f] hover:text-white transition-colors w-8 h-8 flex items-center justify-center">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={23} className="px-4 py-8 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FundManagePage({ activePage }: { activePage: string }) {
  if (activePage === "Partner Amount Lock" || activePage === "Partner Amount Release") {
    const isLock = activePage === "Partner Amount Lock";
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          {isLock ? <Lock className="h-5 w-5 text-amber-500" /> : <Unlock className="h-5 w-5 text-emerald-500" />}
          {activePage}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Partner ID" placeholder="Enter partner ID or search" />
          <FormField label="Partner Name" placeholder="Auto-populated" />
          <FormField label="Amount" placeholder="Enter amount" />
          <FormField label="Remark" placeholder="Enter remark" />
        </div>
        <div className="mt-6">
          <button className={`px-6 py-2.5 bg-gradient-to-r ${isLock ? "from-amber-500 to-orange-600" : "from-emerald-500 to-green-600"} text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5`}>
            {isLock ? "Lock Amount" : "Release Amount"}
            </button>
          </div>
          <div className="mt-8">
            <AdvancedTransactionTable title="Recent Transactions" data={walletData} columns={["Txn ID", "Partner", "Type", "Amount", "Status"]} renderRow={(t: any, idx: number) => (
              <tr key={idx} className="border-b border-border hover:bg-muted/30">
                <td className="px-4 py-3 text-xs font-mono">{t.id}</td>
                <td className="px-4 py-3 font-semibold">{t.partner}</td>
                <td className="px-4 py-3">{t.type}</td>
                <td className="px-4 py-3 font-bold">₹{t.amount}</td>
                <td className="px-4 py-3"><ModernStatusBadge status={t.status || "Success"} /></td>
              </tr>
            )} />
          </div>

      </section>
    );
  }

  if (activePage === "Partner Amount Wallet Maintain") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Wallet className="h-5 w-5 text-purple-500" /> Partner Amount Wallet Maintain
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Partner ID" placeholder="Enter partner ID" />
          <FormField label="Action" type="select" options={["Credit", "Debit"]} />
          <FormField label="Amount" placeholder="Enter amount" />
          <FormField label="Remark" placeholder="Enter remark" />
        </div>
        <div className="mt-6">
          <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
            Submit
            </button>
          </div>
          <div className="mt-8">
            <AdvancedTransactionTable title="Recent Transactions" data={walletData} columns={["Txn ID", "Partner", "Type", "Amount", "Status"]} renderRow={(t: any, idx: number) => (
              <tr key={idx} className="border-b border-border hover:bg-muted/30">
                <td className="px-4 py-3 text-xs font-mono">{t.id}</td>
                <td className="px-4 py-3 font-semibold">{t.partner}</td>
                <td className="px-4 py-3">{t.type}</td>
                <td className="px-4 py-3 font-bold">₹{t.amount}</td>
                <td className="px-4 py-3"><ModernStatusBadge status={t.status || "Success"} /></td>
              </tr>
            )} />
          </div>

      </section>
    );
  }

  const isCredit = activePage.includes("Credit");
  const filteredWallet = walletData.filter(w => isCredit ? w.type === "Credit" : w.type === "Debit");

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
        {isCredit ? <ArrowDownCircle className="h-5 w-5 text-emerald-500" /> : <ArrowUpCircle className="h-5 w-5 text-rose-500" />}
        <h2 className="font-semibold text-base">{activePage}</h2>
        <span className="text-xs bg-muted px-3 py-1 rounded-full font-semibold ml-auto">{filteredWallet.length} Records</span>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID", "Partner", "Type", "Amount", "Balance", "Remark", "Date"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredWallet.map((w, idx) => (
                <tr key={w.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{w.id}</td>
                  <td className="px-4 py-3 font-medium">{w.partner}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${w.type === "Credit" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>{w.type}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold">{w.amount}</td>
                  <td className="px-4 py-3 font-semibold">{w.balance}</td>
                  <td className="px-4 py-3 text-xs">{w.remark}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{w.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function FundRequestPage({ activePage }: { activePage: string }) {
  return (
    <AdvancedTransactionTable 
      title={activePage} 
      icon={Send} 
      data={fundRequestData} 
      services={["API", "B2B", "Reseller"]} 
      columns={["ID", "Partner", "Type", "Amount", "Date", "Status", "Actions"]} 
      renderRow={(f: any, idx: number) => (
        <tr key={f.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
          <td className="px-4 py-3.5 font-mono text-xs">{f.id}</td>
          <td className="px-4 py-3.5 font-semibold text-foreground">{f.partner}</td>
          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-800">{f.type || "Request"}</span></td>
          <td className="px-4 py-3.5 font-bold">₹{f.amount}</td>
          <td className="px-4 py-3.5 text-xs text-muted-foreground">{f.date}</td>
          <td className="px-4 py-3.5"><ModernStatusBadge status={f.status} /></td>
          <td className="px-4 py-3.5"><div className="flex gap-2"><button className="text-emerald-500 hover:bg-emerald-50 p-1.5 rounded"><CheckCircle2 className="h-4 w-4" /></button><button className="text-rose-500 hover:bg-rose-50 p-1.5 rounded"><XCircle className="h-4 w-4" /></button></div></td>
        </tr>
      )}
    />
  );
}

function PayoutRequestPage({ activePage }: { activePage: string }) {
  return (
    <AdvancedTransactionTable 
      title={activePage} 
      icon={Banknote} 
      data={payoutData} 
      services={["API", "B2B", "Reseller", "IMPS", "NEFT"]} 
      columns={["ID", "Partner", "Type", "Amount", "Bank", "Status", "Actions"]} 
      renderRow={(p: any, idx: number) => (
        <tr key={p.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
          <td className="px-4 py-3.5 font-mono text-xs">{p.id}</td>
          <td className="px-4 py-3.5 font-semibold text-foreground">{p.partner}</td>
          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-purple-100 text-purple-800">{p.type || "Payout"}</span></td>
          <td className="px-4 py-3.5 font-bold">₹{p.amount}</td>
          <td className="px-4 py-3.5 text-sm">{p.bank}</td>
          <td className="px-4 py-3.5"><ModernStatusBadge status={p.status} /></td>
          <td className="px-4 py-3.5"><button className="text-blue-500 hover:bg-blue-50 p-1.5 rounded"><FileText className="h-4 w-4" /></button></td>
        </tr>
      )}
    />
  );
}

function BBPSRequestPage({ activePage }: { activePage: string }) {
  return (
    <AdvancedTransactionTable 
      title={activePage} 
      icon={Receipt} 
      data={bbpsData} 
      services={["API", "Reseller", "Electricity", "Water", "Gas"]} 
      columns={["ID", "Partner", "Type", "Biller", "Amount", "Status", "Actions"]} 
      renderRow={(b: any, idx: number) => (
        <tr key={b.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
          <td className="px-4 py-3.5 font-mono text-xs">{b.id}</td>
          <td className="px-4 py-3.5 font-semibold text-foreground">{b.partner}</td>
          <td className="px-4 py-3.5"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-blue-100 text-blue-800">{b.type}</span></td>
          <td className="px-4 py-3.5 text-sm">{b.biller}</td>
          <td className="px-4 py-3.5 font-bold">₹{b.amount}</td>
          <td className="px-4 py-3.5"><ModernStatusBadge status={b.status} /></td>
          <td className="px-4 py-3.5"><button className="text-blue-500 hover:bg-blue-50 p-1.5 rounded"><FileText className="h-4 w-4" /></button></td>
        </tr>
      )}
    />
  );
}

function BankingPage({ activePage }: { activePage: string }) {
  if (activePage === "Banking Link Update") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-500" /> Banking Link Update
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Service Name" type="select" options={["Account Opening", "Credit Card", "Personal Loan", "Business Loan", "Bank BC", "M ATM"]} />
          <FormField label="Bank Name" type="select" options={["HDFC Bank", "SBI", "ICICI Bank", "Axis Bank", "Kotak Bank", "IDFC FIRST"]} />
          <div className="md:col-span-2">
            <FormField label="Application Link" placeholder="https://" />
          </div>
          <FormField label="Commission Type" type="select" options={["Flat", "Percentage"]} />
          <FormField label="Commission Value" placeholder="Enter value" />
          <FormField label="Status" type="select" options={["Active", "Inactive"]} />
        </div>
        <div className="mt-6 flex gap-3">
          <button className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">Update Link</button>
          <button className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Reset</button>
        </div>
      </section>
    );
  }
  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <Building2 className="h-5 w-5 text-indigo-500" /> {activePage}
        </h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2">
            <Plus className="h-4 w-4" /> Add New
          </button>
          <button className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Export</button>
        </div>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID", "Name", "Mobile", "Product", "Bank", "Amount", "Status", "Date", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bankingData.map((b, idx) => (
                <tr key={b.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{b.id}</td>
                  <td className="px-4 py-3 font-medium">{b.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">{b.mobile}</td>
                  <td className="px-4 py-3"><span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full text-xs font-semibold">{b.product}</span></td>
                  <td className="px-4 py-3 text-xs">{b.bank}</td>
                  <td className="px-4 py-3 font-semibold">{b.amount}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{b.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <ActionBtn icon={FileText} color="blue" />
                      <ActionBtn icon={Settings} color="gray" />
                      <ActionBtn icon={Trash2} color="red" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function BillingPage({ activePage }: { activePage: string }) {
  const colorMap: Record<string, string> = {
    "Recharge Billing": "from-blue-500 to-indigo-600",
    "TDS Billing": "from-amber-500 to-orange-600",
    "GST Billing": "from-emerald-500 to-teal-600",
  };
  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <Receipt className="h-5 w-5 text-blue-500" /> {activePage}
        </h2>
        <div className="flex gap-2">
          <button className={`px-4 py-2 bg-gradient-to-r ${colorMap[activePage]} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2`}>
            <FileText className="h-4 w-4" /> Download PDF
          </button>
          <button className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Export CSV</button>
        </div>
      </section>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Transactions", value: activePage === "Recharge Billing" ? "1,240" : activePage === "TDS Billing" ? "87" : "43" },
          { label: "Total Amount", value: "₹2,45,890" },
          { label: activePage === "TDS Billing" ? "Total TDS" : activePage === "GST Billing" ? "Total GST" : "Total Commission", value: "₹7,376" },
          { label: "Net Payable", value: "₹2,31,138" },
        ].map((c, i) => (
          <div key={c.label} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
            <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${["from-blue-500 to-indigo-600", "from-emerald-500 to-teal-600", "from-orange-500 to-amber-600", "from-purple-500 to-violet-600"][i]} flex items-center justify-center text-white flex-shrink-0`}>
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="font-bold text-sm">{c.value}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID", "Partner", "Service", "TXN ID", "Amount",
                  ...(activePage === "Recharge Billing" ? ["Commission", "TDS", "GST", "Net"] : activePage === "TDS Billing" ? ["TDS (10%)"] : ["GST (18%)"]),
                  "Date"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {billingData.map((b, idx) => (
                <tr key={b.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{b.id}</td>
                  <td className="px-4 py-3 font-medium">{b.partner}</td>
                  <td className="px-4 py-3 text-xs">{b.service}</td>
                  <td className="px-4 py-3 font-mono text-xs">{b.txn}</td>
                  <td className="px-4 py-3 font-semibold">{b.amount}</td>
                  {activePage === "Recharge Billing" && (<>
                    <td className="px-4 py-3 text-emerald-600 font-semibold">{b.commission}</td>
                    <td className="px-4 py-3 text-amber-600 font-semibold">{b.tds}</td>
                    <td className="px-4 py-3 text-blue-600 font-semibold">{b.gst}</td>
                    <td className="px-4 py-3 font-bold">{b.net}</td>
                  </>)}
                  {activePage === "TDS Billing" && <td className="px-4 py-3 text-amber-600 font-semibold">{b.tds}</td>}
                  {activePage === "GST Billing" && <td className="px-4 py-3 text-blue-600 font-semibold">{b.gst}</td>}
                  <td className="px-4 py-3 text-xs text-muted-foreground">{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function SettingsReportsPage({ activePage }: { activePage: string }) {
  if (activePage === "Transaction History") {
    return (
      <>
        <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-base flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-500" /> Transaction History
          </h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5">Filter</button>
            <button className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Export</button>
          </div>
        </section>
        <section className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  {["TXN ID", "Partner", "Service", "Amount", "Commission", "Status", "Date"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {txnHistoryData.map((t, idx) => (
                  <tr key={t.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                    <td className="px-4 py-3 font-mono text-xs">{t.id}</td>
                    <td className="px-4 py-3 font-medium">{t.partner}</td>
                    <td className="px-4 py-3 text-xs">{t.service}</td>
                    <td className="px-4 py-3 font-semibold">{t.amount}</td>
                    <td className="px-4 py-3 text-emerald-600 font-semibold">{t.commission}</td>
                    <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span>Showing 6 of 9,821 entries</span>
            <div className="flex gap-1">
              {[1, 2, 3].map((n) => (
                <button key={n} className={`px-3 py-1.5 rounded-md ${n === 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"} transition-colors`}>{n}</button>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }
  if (activePage === "Commission" || activePage === "Commission Set") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Percent className="h-5 w-5 text-emerald-500" /> {activePage}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Partner Type" type="select" options={["All Partners", "API Partner", "B2B Partner", "Reseller Partner", "BL Partner"]} />
          <FormField label="Service" type="select" options={["Mobile Recharge", "DTH Recharge", "AEPS", "BBPS", "Money Transfer", "PAN Card", "Bus Booking", "Flight Booking"]} />
          <FormField label="Commission Type" type="select" options={["Percentage (%)", "Flat Amount (₹)", "Per Transaction (₹)"]} />
          <FormField label="Commission Value" placeholder="Enter value" />
          {activePage === "Commission Set" && <>
            <FormField label="Effective From" placeholder="YYYY-MM-DD" />
            <FormField label="Effective To" placeholder="YYYY-MM-DD" />
          </>}
          <div className="md:col-span-2"><FormField label="Remark" placeholder="Optional remark" /></div>
        </div>
        <div className="mt-6 flex gap-3">
          <button className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
            {activePage === "Commission Set" ? "Set Commission" : "Save Commission"}
          </button>
          <button className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Reset</button>
        </div>
      </section>
    );
  }
  if (activePage === "Website Setting") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-500" /> Website Setting
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Company Name" placeholder="Enter company name" />
          <FormField label="Support Email" placeholder="support@company.com" />
          <FormField label="Support Mobile" placeholder="+91 XXXXXXXXXX" />
          <FormField label="Website URL" placeholder="https://" />
          <FormField label="WhatsApp Number" placeholder="+91 XXXXXXXXXX" />
          <FormField label="GST Number" placeholder="Enter GST number" />
          <div className="md:col-span-2"><FormField label="Company Address" placeholder="Enter full address" /></div>

          {/* Logo Upload Dropzone consolidated from Panel 2 */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Company Logo</label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-ring transition-colors cursor-pointer bg-muted/30">
              <p className="text-sm text-muted-foreground font-medium">Click or drag to upload logo</p>
              <p className="text-xs text-muted-foreground/60 mt-1">PNG, JPG up to 2MB</p>
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">Save Settings</button>
          <button className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Reset</button>
        </div>
      </section>
    );
  }
  if (activePage === "Complain All") {
    return (
      <>
        <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-base flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-rose-500" /> Complain All
          </h2>
          <span className="text-xs bg-rose-100 text-rose-800 px-3 py-1 rounded-full font-semibold">{complainData.length} Complaints</span>
        </section>
        <section className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  {["ID", "Partner", "Subject", "Type", "Priority", "Status", "Date", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {complainData.map((c, idx) => (
                  <tr key={c.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                    <td className="px-4 py-3 font-mono text-xs">{c.id}</td>
                    <td className="px-4 py-3 font-medium">{c.partner}</td>
                    <td className="px-4 py-3 text-xs max-w-[180px] truncate">{c.subject}</td>
                    <td className="px-4 py-3"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-semibold">{c.type}</span></td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${c.priority === "Critical" ? "bg-red-100 text-red-800" : c.priority === "High" ? "bg-rose-100 text-rose-800" : c.priority === "Medium" ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-800"}`}>{c.priority}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${c.status === "Open" ? "bg-rose-100 text-rose-800" : c.status === "In Progress" ? "bg-amber-100 text-amber-800" : c.status === "Resolved" ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-800"}`}>{c.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{c.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <ActionBtn icon={CheckCircle2} color="green" />
                        <ActionBtn icon={MessageSquare} color="blue" />
                        <ActionBtn icon={Trash2} color="red" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </>
    );
  }
  return <div className="bg-card rounded-xl border border-border p-12 text-center text-muted-foreground">Select a report or setting from the sidebar.</div>;
}

function ManageStaffPage({ activePage }: { activePage: string }) {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Saved successfully!");
    if (e.target && e.target.reset) e.target.reset();
  };

  if (activePage === "Add Staff") {
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <UserCog className="h-5 w-5 text-purple-500" /> Add New Staff
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Full Name" placeholder="Enter staff name" />
            <FormField label="Role" type="select" options={["Support Executive", "Accounts Manager", "KYC Verifier", "Sales Manager", "IT Admin", "Operations Manager"]} />
            <FormField label="Email Address" placeholder="Enter email" />
            <FormField label="Mobile Number" placeholder="Enter mobile" />
            <FormField label="Username" placeholder="Enter login username" />
            <FormField label="Password" placeholder="Enter password" />
            <FormField label="Access Level" type="select" options={["Full Access", "Read Only", "Limited Access"]} />
            <FormField label="Status" type="select" options={["Active", "Inactive"]} />
          </div>
          <div className="mt-6 flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">Add Staff</button>
            <button type="reset" className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Reset</button>
          </div>
        </form>
      </section>
    );
  }

  /* Staff Permissions Page consolidated from Panel 2 */
  if (activePage === "Staff Permissions") {
    const permissions = [
      "Partner Management", "Service Management", "Fund Management",
      "Payout Management", "BBPS Management", "Banking Management",
      "Billing & Reports", "Settings", "Staff Management",
    ];
    return (
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-500" /> Staff Permissions
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <FormField label="Select Staff Member" type="select" options={staffData.map(s => `${s.name} (${s.role})`)} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
            {permissions.map(p => (
              <label key={p} className="flex items-center gap-3 bg-muted hover:bg-secondary rounded-lg px-4 py-3 cursor-pointer transition-colors group">
                <input type="checkbox" className="h-4 w-4 rounded border-border accent-primary" defaultChecked={Math.random() > 0.3} />
                <span className="text-sm font-medium group-hover:text-foreground">{p}</span>
              </label>
            ))}
          </div>
          <div className="mt-6">
            <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
              Update Permissions
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <UserCog className="h-5 w-5 text-purple-500" /> All Staff
        </h2>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Staff
        </button>
      </section>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Staff", value: "12", g: "from-purple-500 to-violet-600" },
          { label: "Active", value: "10", g: "from-emerald-500 to-teal-600" },
          { label: "Inactive", value: "2", g: "from-rose-500 to-red-600" },
          { label: "Roles", value: "6", g: "from-blue-500 to-indigo-600" },
        ].map((c) => (
          <div key={c.label} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
            <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${c.g} flex items-center justify-center text-white flex-shrink-0`}>
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="font-bold text-lg">{c.value}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["ID", "Name", "Role", "Email", "Mobile", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffData.map((s, idx) => (
                <tr key={s.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs">{s.id}</td>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3"><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-semibold">{s.role}</span></td>
                  <td className="px-4 py-3 text-xs">{s.email}</td>
                  <td className="px-4 py-3 font-mono text-xs">{s.mobile}</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{s.joined}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <ActionBtn icon={Settings} color="gray" />
                      <ActionBtn icon={Key} color="blue" />
                      <ActionBtn icon={Trash2} color="red" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

/* =============================== SHARED UI =============================== */

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === "Active" || status === "Approved" || status === "Success" ? "bg-emerald-100 text-emerald-800" :
      status === "Pending" || status === "Submitted" ? "bg-amber-100 text-amber-800" :
        status === "Rejected" || status === "Inactive" || status === "Failed" ? "bg-rose-100 text-rose-800" :
          "bg-gray-100 text-gray-800";

  const icon =
    status === "Active" || status === "Approved" || status === "Success" ? <CheckCircle2 className="h-3 w-3" /> :
      status === "Pending" || status === "Submitted" ? <Clock className="h-3 w-3" /> :
        <XCircle className="h-3 w-3" />;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${styles}`}>
      {icon} {status}
    </span>
  );
}

function ActionBtn({ icon: Icon, color }: { icon: any; color: string }) {
  const colorMap: Record<string, string> = {
    blue: "hover:bg-blue-100 hover:text-blue-700",
    red: "hover:bg-rose-100 hover:text-rose-700",
    green: "hover:bg-emerald-100 hover:text-emerald-700",
    gray: "hover:bg-gray-100 hover:text-gray-700",
  };
  return (
    <button className={`h-7 w-7 rounded-md flex items-center justify-center text-muted-foreground transition-colors ${colorMap[color] || ""}`}>
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}

function FormField({ label, placeholder, type = "text", options, name }: {
  label: string;
  placeholder?: string;
  type?: string;
  options?: string[];
  name?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted-foreground mb-1.5">{label}</label>
      {type === "select" ? (
        <select name={name || label.replace(/\s+/g, '')} className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all">
          <option value="">Select {label}</option>
          {options?.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          name={name || label.replace(/\s+/g, '')}
          placeholder={placeholder}
          className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground/50"
        />
      )}
    </div>
  );
}


export function ApiKeysPage() {
  const [keys, setKeys] = useState<{ publicKey: string, secretKey: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedPub, setCopiedPub] = useState(false);
  const [copiedSec, setCopiedSec] = useState(false);

  const fetchKeys = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/api-keys`);
      const data = await res.json();
      if (data.status === 'success' && data.data) {
        setKeys(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleRegenerate = async () => {
    if (!confirm("Are you sure you want to regenerate your keys? Old keys will immediately stop working!")) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/api-keys/regenerate`, { method: 'POST' });
      const data = await res.json();
      if (data.status === 'success' && data.data) {
        setKeys(data.data);
        alert("Keys regenerated successfully!");
      } else {
        alert(data.message || "Error regenerating keys");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  const copyKey = (text: string, type: 'pub' | 'sec') => {
    navigator.clipboard.writeText(text);
    if (type === 'pub') {
      setCopiedPub(true);
      setTimeout(() => setCopiedPub(false), 2000);
    } else {
      setCopiedSec(true);
      setTimeout(() => setCopiedSec(false), 2000);
    }
  };

  return (
    <section className="bg-card rounded-xl border border-border p-6">
      <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
        <Key className="h-5 w-5 text-indigo-500" /> API Panel Keys
      </h2>
      <div className="space-y-6">
        <div className="bg-muted p-4 rounded-lg border border-border">
          <h3 className="font-semibold text-sm mb-2">Live Public Key</h3>
          <div className="flex gap-2">
            <input type="text" readOnly value={keys?.publicKey || "Loading..."} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono text-muted-foreground outline-none" />
            <button onClick={() => copyKey(keys?.publicKey || '', 'pub')} className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 w-24">
              {copiedPub ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
        <div className="bg-muted p-4 rounded-lg border border-border">
          <h3 className="font-semibold text-sm mb-2">Live Secret Key</h3>
          <div className="flex gap-2">
            <input type="password" readOnly value={keys?.secretKey || "Loading..."} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono text-muted-foreground outline-none" />
            <button onClick={() => copyKey(keys?.secretKey || '', 'sec')} className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 w-24">
              {copiedSec ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
        <button onClick={handleRegenerate} disabled={loading} className="text-sm text-indigo-600 font-semibold hover:underline disabled:opacity-50">
          {loading ? "Rolling Keys..." : "Roll / Regenerate Keys"}
        </button>
      </div>
    </section>
  );
}

export function IpWhitelistingPage() {
  const [ips, setIps] = useState<string[]>([]);
  const [newIp, setNewIp] = useState("");

  const fetchIps = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/api-keys`);
      const data = await res.json();
      if (data.status === 'success' && data.data) {
        setIps(data.data.whitelistedIps || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchIps();
  }, []);

  const handleAdd = async () => {
    if (!newIp) return;
    try {
      const res = await fetch(`${API_BASE}/api/v1/api-keys/whitelist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip: newIp })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setIps(data.data.whitelistedIps);
        setNewIp("");
      } else alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (ip: string) => {
    if (!confirm("Remove IP?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/v1/api-keys/whitelist`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setIps(data.data.whitelistedIps);
      } else alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="bg-card rounded-xl border border-border p-6">
      <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-green-500" /> IP Whitelisting
      </h2>
      <div className="flex gap-3 mb-6">
        <input type="text" placeholder="Enter IP Address (e.g., 203.0.113.1)" value={newIp} onChange={e => setNewIp(e.target.value)} className="flex-1 bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <button onClick={handleAdd} className="px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">Add IP</button>
      </div>
      <div className="overflow-x-auto border border-border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">IP Address</th>
              <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {ips.length === 0 && <tr><td colSpan={2} className="px-4 py-3 text-center text-muted-foreground">No IPs whitelisted. Open to all (not recommended).</td></tr>}
            {ips.map((ip) => (
              <tr key={ip} className="border-t border-border">
                <td className="px-4 py-3 font-mono text-sm">{ip}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleRemove(ip)} className="text-red-500 hover:text-red-700 font-medium text-xs">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


function ApiDocsPage() {
  const [activeCategory, setActiveCategory] = useState("AEPS");

  const categories = ["AEPS", "BBPS", "DMT", "Recharge", "Partners & Packages"];

  const endpoints = {
    AEPS: [
      {
        method: "POST",
        name: "Cash Withdrawal",
        path: `${API_BASE}/api/v1/aeps/cash-withdrawal`,
        desc: "Perform a cash withdrawal using Aadhaar number and biometric data.",
        body: `{\n  "nationalBankIdentificationNumber": "607152",\n  "aadhaarNumber": "123456789012",\n  "transactionAmount": "500",\n  "mobileNumber": "9876543210",\n  "biometricData": "<BASE64_XML_PID_DATA>"\n}`
      },
      {
        method: "POST",
        name: "Balance Enquiry",
        path: `${API_BASE}/api/v1/aeps/balance-enquiry`,
        desc: "Check the account balance linked to an Aadhaar number.",
        body: `{\n  "nationalBankIdentificationNumber": "607152",\n  "aadhaarNumber": "123456789012",\n  "mobileNumber": "9876543210",\n  "biometricData": "<BASE64_XML_PID_DATA>"\n}`
      },
      {
        method: "POST",
        name: "Mini Statement",
        path: `${API_BASE}/api/v1/aeps/mini-statement`,
        desc: "Fetch the last 10 transactions of an Aadhaar linked bank account.",
        body: `{\n  "nationalBankIdentificationNumber": "607152",\n  "aadhaarNumber": "123456789012",\n  "mobileNumber": "9876543210",\n  "biometricData": "<BASE64_XML_PID_DATA>"\n}`
      },
      {
        method: "POST",
        name: "Aadhaar Pay",
        path: `${API_BASE}/api/v1/aeps/aadhaar-pay`,
        desc: "Withdraw cash securely using Aadhaar Pay beyond normal AEPS limits.",
        body: `{\n  "nationalBankIdentificationNumber": "607152",\n  "aadhaarNumber": "123456789012",\n  "transactionAmount": "5000",\n  "mobileNumber": "9876543210",\n  "biometricData": "<BASE64_XML_PID_DATA>"\n}`
      }
    ],
    BBPS: [
      {
        method: "POST",
        name: "Fetch Bill",
        path: `${API_BASE}/api/v1/bbps/viewbill`,
        desc: "Fetch the current outstanding bill amount for a customer.",
        body: `{\n  "billerId": "MSEB00000MAH",\n  "customerParams": [\n    { "name": "Consumer Number", "value": "123456789" }\n  ]\n}`
      },
      {
        method: "POST",
        name: "Pay Bill",
        path: `${API_BASE}/api/v1/bbps/paybill`,
        desc: "Pay a utility bill (Electricity, Water, DTH, etc.) through the Bharat Bill Payment System.",
        body: `{\n  "billerId": "MSEB00000MAH",\n  "customerParams": [\n    { "name": "Consumer Number", "value": "123456789" }\n  ],\n  "amount": "1500"\n}`
      }
    ],
    DMT: [
      {
        method: "POST",
        name: "Remitter Login / Details",
        path: `${API_BASE}/api/v1/dmt/login-remitter`,
        desc: "Login a remitter or check if the sender exists by their mobile number.",
        body: `{\n  "remitterMobile": "9876543210"\n}`
      },
      {
        method: "POST",
        name: "Add Beneficiary",
        path: `${API_BASE}/api/v1/dmt/add-bene`,
        desc: "Register a new beneficiary account to the sender's mobile number.",
        body: `{\n  "remitterMobile": "9876543210",\n  "beneficiaryName": "Jane Doe",\n  "accountNumber": "98765432100",\n  "ifsc": "HDFC0001234"\n}`
      },
      {
        method: "POST",
        name: "Do Transaction",
        path: `${API_BASE}/api/v1/dmt/do-transaction`,
        desc: "Initiate a Domestic Money Transfer to a beneficiary bank account.",
        body: `{\n  "remitterMobile": "9876543210",\n  "beneficiaryId": "BEN123456",\n  "amount": "2000",\n  "channel": "IMPS"\n}`
      }
    ],
    Recharge: [
      {
        method: "POST",
        name: "Fetch Plans",
        path: `${API_BASE}/api/v1/recharge/plans`,
        desc: "Fetch available prepaid recharge plans for an operator and circle.",
        body: `{\n  "operatorCode": "AT",\n  "circleCode": "1"\n}`
      },
      {
        method: "POST",
        name: "Process Recharge",
        path: `${API_BASE}/api/v1/recharge/process`,
        desc: "Perform a mobile or DTH recharge.",
        body: `{\n  "mobileNumber": "9876543210",\n  "operatorCode": "AT",\n  "amount": "299",\n  "referenceId": "UNIQUE_REQ_123"\n}`
      }
    ],
    "Partners & Packages": [
      {
        method: "POST",
        name: "Create Partner",
        path: `${API_BASE}/api/v1/admin/partners`,
        desc: "Creates a new partner and assigns a package.",
        body: `{\n  "firstName": "John",\n  "lastName": "Doe",\n  "mobile": "9876543210",\n  "email": "john@example.com",\n  "packageId": "60d5ecb7...",\n  "userCategory": "Api partner"\n}`
      },
      {
        method: "GET",
        name: "Fetch Packages",
        path: `${API_BASE}/api/v1/packages`,
        desc: "Retrieves the list of all available service packages.",
        body: null
      }
    ]
  };

  return (
    <div className="space-y-6">
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-500" /> API Developer Guide
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Welcome to the Mera Digital Pay API documentation. Integrate AEPS, BBPS, DMT, and other services seamlessly using your API Panel Keys.
        </p>

        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-sm mb-1">Authentication Header</h4>
          <p className="text-xs mb-2 opacity-80">All API requests must include your Secret Key in the Authorization header.</p>
          <code className="text-xs bg-white px-2 py-1 rounded shadow-sm border border-blue-100 font-mono">Authorization: Bearer YOUR_SECRET_KEY</code>
        </div>
      </section>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-card border border-border rounded-xl overflow-hidden sticky top-6">
            <div className="p-4 bg-muted/50 border-b border-border">
              <h3 className="font-semibold text-sm">Categories</h3>
            </div>
            <div className="p-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-indigo-50 text-indigo-700' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          <h2 className="text-xl font-bold border-b border-border pb-3 mb-4">{activeCategory} APIs</h2>
          {(endpoints as any)[activeCategory].map((ep: any, idx: number) => (
            <section key={idx} className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="border-b border-border bg-muted/30 px-6 py-4">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-bold tracking-wider ${ep.method === 'GET' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                    {ep.method}
                  </span>
                  {ep.name}
                </h3>
                <p className="text-xs font-mono mt-2 text-muted-foreground">{ep.path}</p>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-4">{ep.desc}</p>
                
                {ep.body && (
                  <>
                    <h4 className="font-semibold text-sm mb-2">Request Body</h4>
                    <div className="bg-[#1e1e1e] text-[#d4d4d4] p-4 rounded-lg font-mono text-xs overflow-x-auto">
                      <pre>{ep.body}</pre>
                    </div>
                  </>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function PackageManagePage({ activePage }: { activePage: string }) {
  const [packages, setPackages] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/v1/packages`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setPackages(data.data);
        }
      })
      .catch(err => console.error("Failed to fetch packages:", err));
  }, []);

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-base flex items-center gap-2">
          <Package className="h-5 w-5 text-emerald-500" /> {activePage}
        </h2>
      </section>
      <section className="bg-card rounded-xl border border-border overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {['ID', 'Package Name', 'Description', 'Price', 'Services', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packages.length === 0 && (
                <tr><td colSpan={7} className="text-center py-4 text-muted-foreground">No packages found.</td></tr>
              )}
              {packages.map((pkg, idx) => (
                <tr key={pkg._id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? 'bg-background' : ''}`}>
                  <td className="px-4 py-3 font-mono text-xs">{pkg._id.substring(0, 6).toUpperCase()}</td>
                  <td className="px-4 py-3 font-medium">{pkg.name}</td>
                  <td className="px-4 py-3 text-xs">{pkg.description}</td>
                  <td className="px-4 py-3 font-semibold">₹{pkg.price}</td>
                  <td className="px-4 py-3 text-xs">{pkg.services?.length || 0} services</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${pkg.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {pkg.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <ActionBtn icon={Settings} color="gray" />
                      <ActionBtn icon={Trash2} color="red" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function AddPackagePage() {
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: Number(formData.get('price')),
      isActive: formData.get('status') === 'Active'
    };

    try {
      const res = await fetch(`${API_BASE}/api/v1/packages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok || data.success) {
        alert('Package added successfully!');
        e.target.reset();
      } else {
        alert('Error adding package: ' + data.message);
      }
    } catch (err: any) {
      alert('Failed to add package: ' + err.message);
    }
  };

  return (
    <section className="bg-card rounded-xl border border-border p-6">
      <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
        <Plus className="h-5 w-5 text-emerald-500" /> Add New Package
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Package Name" placeholder="Enter package name" name="name" />
          <FormField label="Price" placeholder="Enter price" type="number" name="price" />
          <div className="md:col-span-2">
            <FormField label="Description" placeholder="Enter description" name="description" />
          </div>
          <FormField label="Status" type="select" options={['Active', 'Inactive']} name="status" />
        </div>
        <div className="mt-6 flex gap-3">
          <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
            Add Package
          </button>
          <button type="reset" className="px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export function PartnerManagementPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const [manageAction, setManageAction] = useState<string | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<'main' | 'aeps'>('main');
  const [amount, setAmount] = useState('');
  const [remark, setRemark] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const API = `${API_BASE}/api/v1/config`;
  const token = localStorage.getItem('token');

  const fetchPartners = () => {
    setLoading(true);
    fetch(`${API}/fund/partners`, { headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
      .then(r => r.json())
      .then(d => { if (d.success) setPartners(d.data || []); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPartners(); }, []);

  const handleAction = async (e: any) => {
    e.preventDefault();
    if (!amount || !manageAction) return;
    setSubmitting(true);
    
    let actionStr = 'credit';
    if (manageAction.includes('Debit')) actionStr = 'debit';
    if (manageAction.includes('Lock')) actionStr = 'lock';
    if (manageAction.includes('Release')) actionStr = 'release';
    if (manageAction.includes('Maintain')) actionStr = 'maintain';

    try {
      const res = await fetch(`${API}/fund/transaction`, {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}) 
        },
        body: JSON.stringify({
          userId: selectedPartner.id || selectedPartner._id,
          walletType: selectedWallet,
          action: actionStr,
          amount: Number(amount),
          remarks: remark || 'Added by Admin'
        })
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message || 'Transaction successful');
        setManageAction(null);
        setAmount('');
        setRemark('');
        fetchPartners();
      } else {
        alert(data.message || 'Transaction failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error processing transaction');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = partners.filter((p) => {
    const q = searchQuery.toLowerCase();
    return !q || `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) || (p.userCode || '').toLowerCase().includes(q) || (p.mobile || '').includes(q);
  });

  return (
    <>
      {manageAction && selectedPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-background rounded-xl w-full max-w-md shadow-2xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
              <h3 className="font-semibold text-lg">{manageAction}</h3>
              <button onClick={() => setManageAction(null)} className="p-1 hover:bg-muted rounded"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleAction} className="p-5">
              <div className="mb-4 text-sm bg-indigo-50 border border-indigo-100 p-3 rounded-lg text-indigo-800">
                <span className="font-semibold">Partner:</span> {selectedPartner.firstName} {selectedPartner.lastName} ({selectedPartner.userCode || '—'})
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground uppercase">Select Wallet</label>
                  <select value={selectedWallet} onChange={(e) => setSelectedWallet(e.target.value as 'main' | 'aeps')} className="w-full border border-border rounded-lg px-3 py-2 outline-none focus:border-indigo-500 bg-background">
                    <option value="main">Mera Digital Pay Wallet</option>
                    <option value="aeps">AEPS Wallet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground uppercase">Amount (₹)</label>
                  <input type="number" required value={amount} onChange={e => setAmount(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 outline-none focus:border-indigo-500 bg-background" placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground uppercase">Remark / Note</label>
                  <input type="text" required value={remark} onChange={e => setRemark(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 outline-none focus:border-indigo-500 bg-background" placeholder="Enter remark..." />
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button disabled={submitting} type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50">
                  {submitting ? 'Processing...' : 'Confirm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-semibold text-base flex items-center gap-2"><Wallet className="h-5 w-5 text-indigo-500" /> Partner Fund Management</h2>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search partner..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
          </div>
          <button onClick={fetchPartners} className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors shrink-0">↻ Refresh</button>
        </div>
      </section>

      <section className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {['User Code', 'Name', 'Mobile', 'Role', 'MDP Wallet', 'AEPS Wallet', 'Locked', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center py-12 text-muted-foreground">Loading partners...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-muted-foreground">No partners found.</td></tr>
              ) : filtered.map((p, idx) => (
                <tr key={p._id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? 'bg-background' : ''}`}>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-blue-600">{p.userCode || '—'}</td>
                  <td className="px-4 py-3.5 font-medium whitespace-nowrap">{p.firstName} {p.lastName}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{p.mobile}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">{p.userCategory || '—'}</span>
                  </td>
                  <td className="px-4 py-3.5 font-bold text-indigo-600">₹{p.mdpWallet?.balance ?? p.walletBalance ?? '0.00'}</td>
                  <td className="px-4 py-3.5 font-bold text-emerald-600">₹{p.aepsWallet?.balance ?? p.aepsBalance ?? '0.00'}</td>
                  <td className="px-4 py-3.5 font-semibold text-rose-500">₹{p.mdpWallet?.locked ?? p.lockedAmount ?? '0.00'}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-2 flex-wrap">
                      <button onClick={() => { setSelectedPartner(p); setManageAction('Credit Wallet'); }} className="px-2 py-1 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded">Credit</button>
                      <button onClick={() => { setSelectedPartner(p); setManageAction('Debit Wallet'); }} className="px-2 py-1 text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 rounded">Debit</button>
                      <button onClick={() => { setSelectedPartner(p); setManageAction('Lock Amount'); }} className="px-2 py-1 text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 rounded">Lock</button>
                      <button onClick={() => { setSelectedPartner(p); setManageAction('Release Amount'); }} className="px-2 py-1 text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 rounded">Release</button>
                      <button onClick={() => { setSelectedPartner(p); setManageAction('Wallet Maintain'); }} className="px-2 py-1 text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 rounded">Maintain</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export function FundRequestManagePage({ activePage }: { activePage: string }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const ADMIN_API = `${API_BASE}/api/v1/admin`;
  const token = localStorage.getItem('token');

  const fetchRequests = () => {
    setLoading(true);
    fetch(`${ADMIN_API}/fund-requests`, { headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
      .then(r => r.json())
      .then(d => { if (d.success) setRequests(d.data || []); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleStatusUpdate = async (id: string, action: 'approve' | 'reject') => {
    try {
      const res = await fetch(`${ADMIN_API}/fund-requests/${id}/${action}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}) 
        }
      });
      const data = await res.json();
      if (data.success) {
        alert(`Request ${action}d successfully`);
        fetchRequests();
      } else {
        alert(data.message || 'Action failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating status');
    }
  };

  const filtered = requests.filter((r) => {
    const status = (r.status || 'pending').toLowerCase();
    
    // Status Filter
    let matchesStatus = true;
    if (activePage === 'Pending Fund Request') matchesStatus = status === 'pending';
    if (activePage === 'Approve Fund Request') matchesStatus = status === 'approved';
    if (activePage === 'Reject Fund Request') matchesStatus = status === 'rejected';
    
    // Partner Type Filter (Mock logic based on typical user structure)
    let matchesType = true;
    const cat = (r.user?.userCategory || '').toLowerCase();
    if (activePage === 'API Partner Fund Request') matchesType = cat.includes('api');
    if (activePage === 'B2B Partner Fund Request') matchesType = cat.includes('b2b');
    if (activePage === 'Reseller Partner Fund Request') matchesType = cat.includes('reseller');

    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || 
      (r.user?.firstName || '').toLowerCase().includes(q) || 
      (r.bankRef || r.utr || '').toLowerCase().includes(q) || 
      (r.user?.mobile || '').includes(q);

    return matchesStatus && matchesType && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'approved' || status === 'success') return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded">Success</span>;
    if (status === 'rejected' || status === 'failed') return <span className="px-2 py-1 bg-rose-100 text-rose-700 text-xs font-semibold rounded">Rejected</span>;
    return <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded">Pending</span>;
  };

  return (
    <>
      <section className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-semibold text-base flex items-center gap-2"><Banknote className="h-5 w-5 text-indigo-500" /> {activePage}</h2>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search by name, UTR..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
          </div>
          <button onClick={fetchRequests} className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors shrink-0">↻ Refresh</button>
        </div>
      </section>

      <section className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {['User Details', 'Status', 'Amount', 'Gateway', 'Method', 'Bank Ref (UTR)', 'Remark', 'Created At', 'Action'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-[11px] uppercase tracking-wider text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className="text-center py-12 text-muted-foreground">Loading requests...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-12 text-muted-foreground">No fund requests found.</td></tr>
              ) : filtered.map((r, idx) => (
                <tr key={r._id} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? 'bg-background' : ''}`}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-blue-600 text-xs">{r.user?.firstName} {r.user?.lastName}</div>
                    <div className="text-xs text-muted-foreground font-mono">{r.user?.mobile}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{getStatusBadge(r.status || 'pending')}</td>
                  <td className="px-4 py-3 font-bold text-emerald-600">₹{r.amount || '0.00'}</td>
                  <td className="px-4 py-3 text-xs">{r.gateway || r.bankName || 'TechEmber Bank'}</td>
                  <td className="px-4 py-3 text-xs font-medium">{r.method || r.paymentMode || 'UPI'}</td>
                  <td className="px-4 py-3 text-xs font-mono text-indigo-600">{r.bankRef || r.utr || '—'}</td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground max-w-[150px] truncate" title={r.remark}>{r.remark || 'N/A'}</td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground whitespace-nowrap">
                    {r.createdAt ? new Date(r.createdAt).toLocaleString('en-IN') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    {(r.status || 'pending') === 'pending' ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleStatusUpdate(r._id, 'approve')} className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded">Approve</button>
                        <button onClick={() => handleStatusUpdate(r._id, 'reject')} className="px-2.5 py-1 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 rounded">Reject</button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-muted-foreground">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

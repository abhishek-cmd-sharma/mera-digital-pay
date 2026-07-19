import { AdvancedTransactionTable, ModernStatusBadge } from "../components/AdvancedTransactionTable";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PartnerListPage, AddPartnerPage, AdhikariPage, KYCPage, PartnerManagementPage, FundRequestManagePage, ApiKeysPage, IpWhitelistingPage, ServiceCategoriesPage, AllCitiesPage, UserTypesPage, AllServicesPage, AllPlansPage, AllCommissionSlotsPage, AllAnnouncementsPage, ViewAllBanksPage, ViewAllUsersPage } from "./panel";
import API_BASE from "../config";
import {
  LayoutDashboard, Smartphone, Tv, Fingerprint, Receipt, Banknote, Plane,
  Store, Landmark, UserPlus, Wallet, TrendingUp, ChevronLeft,
  ChevronDown, CheckCircle2, Clock, XCircle, RefreshCcw, User, Bell, Search,
  Calendar, Users, Settings, ArrowRight, Layers, LogOut, Zap, FileText, CreditCard, Send, ShieldCheck, Globe, Lock,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell, LabelList,
} from "recharts";
// Icon assets
import icon_2_wheeler_insurance from "@/assets/icons/2_wheeler_insurance.png";
import icon_4_wheeler_insurance from "@/assets/icons/4_wheeler_insurance.png";
import Smartphone_account_open from "@/assets/icons/airtel_account_open.png";
import icon_amazon_seller from "@/assets/icons/amazon_seller.png";
import icon_axis_credit_card from "@/assets/icons/axis_credit_card.png";
import icon_bob_credit_card from "@/assets/icons/bob_credit_card.png";
import icon_broadband from "@/assets/icons/broadband.png";
import icon_bsnl from "@/assets/icons/bsnl.png";
import icon_cable from "@/assets/icons/cable.png";
import icon_emi_payment_1 from "@/assets/icons/emi_payment_1.png";
import icon_emi_payment_2 from "@/assets/icons/emi_payment_2.png";
import icon_fastag from "@/assets/icons/fastag.png";
import icon_flexiloans from "@/assets/icons/flexiloans.png";
import icon_flipkart_job_apply from "@/assets/icons/flipkart_job_apply.png";
import icon_flipkart_seller from "@/assets/icons/flipkart_seller.png";
import icon_gas from "@/assets/icons/gas.png";
import icon_gst_registration from "@/assets/icons/gst_registration.png";
import icon_hdfc_bank_loan from "@/assets/icons/hdfc_bank_loan.png";
import icon_hdfc_credit_card from "@/assets/icons/hdfc_credit_card.png";
import icon_icici_credit_card from "@/assets/icons/icici_credit_card.png";
import icon_idfc_account_open from "@/assets/icons/idfc_account_open.png";
import icon_idfc_credit_card from "@/assets/icons/idfc_credit_card.png";
import icon_indusind_bank_loan from "@/assets/icons/indusind_bank_loan.png";
import icon_insurance from "@/assets/icons/insurance.png";
import icon_iso_registration from "@/assets/icons/iso_registration.png";
import icon_itr_registration from "@/assets/icons/itr_registration.png";
import icon_jio from "@/assets/icons/jio.png";
import icon_kotak_account_open from "@/assets/icons/kotak_account_open.png";
import icon_kotak_bc_apply from "@/assets/icons/kotak_bc_apply.png";
import icon_landing_kard from "@/assets/icons/landing_kard.png";
import icon_lic_payment from "@/assets/icons/lic_payment.png";
import icon_lpg from "@/assets/icons/lpg.png";
import icon_municipal_taxes from "@/assets/icons/municipal_taxes.png";
import icon_ondc_seller from "@/assets/icons/ondc_seller.png";
import icon_prepaid_electricity from "@/assets/icons/prepaid_electricity.png";
import icon_sbi_credit_card from "@/assets/icons/sbi_credit_card.png";
import icon_sun_direct_dth from "@/assets/icons/sun_direct_dth.png";
import icon_tata_play_dth from "@/assets/icons/tata_play_dth.png";
import icon_tide_account_open from "@/assets/icons/tide_account_open.png";
import icon_udyam_registration from "@/assets/icons/udyam_registration.png";
import icon_vector from "@/assets/icons/vector.png";
import icon_vi from "@/assets/icons/vi.png";
import icon_videocon_dth from "@/assets/icons/videocon_dth.png";
import icon_water_bill from "@/assets/icons/water_bill.png";
import icon_yes_credit_card from "@/assets/icons/yes_credit_card.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mera Digital Pay — API Panel" },
      { name: "description", content: "Unified admin dashboard for recharge, AEPS, BBPS, banking & partner services." },
    ],
  }),
  component: Dashboard,
});

/* ------------------------------ DATA ------------------------------ */
const sidebarGroups = [
  {
    label: "API SYSTEM",
    icon: Globe,
    items: ["API Panel Keys", "IP Whitelisting", "API Docs"],
  },
  {
    label: "Partner Section",
    icon: Users,
    items: ["All Partner", "API Partner", "B2B Partner", "Reseller Partner", "BL Partner", "Add Partner", "All Adhikari", "Pending AEPS KYC", "Approve AEPS KYC", "Reject AEPS KYC", "AEPS KYC Delete"],
  },
  {
    label: "Service Section",
    icon: Layers,
    items: ["Add Service", "Package Manage", "All API Detail", "All Partner Detail"],
  },
  {
    label: "Modules",
    icon: Layers,
    items: ["Service Categories", "All Cities", "User Types", "All Service", "All Plans", "All Commission Slots", "All Announcements"],
  },
  {
    label: "Fund Manage Section",
    icon: Wallet,
    items: ["Partner Management"],
  },
  {
    label: "Company Bank",
    icon: Landmark,
    items: ["View All Banks"],
  },
  {
    label: "User Manager",
    icon: Users,
    items: ["View All Users"],
  },
  {
    label: "Fund Request Manage Section",
    icon: Banknote,
    items: ["All Partner Fund Request", "API Partner Fund Request", "B2B Partner Fund Request", "Reseller Partner Fund Request", "Approve Fund Request", "Pending Fund Request", "Reject Fund Request"],
  },
  {
    label: "Payout Request Section",
    icon: Send,
    items: ["Payout Request All", "Payout Request API Partner", "Payout Request B2B Partner"],
  },
  {
    label: "BBPS Request Section",
    icon: Receipt,
    items: ["BBPS Request All", "BBPS API Partner Request", "BBPS Reseller Partner Request"],
  },
  {
    label: "Banking Section",
    icon: Landmark,
    items: ["Bank Account Opening All", "Credit Card All", "Personal Loan All", "Business Loan All", "Bank BC All", "Seller Registration All", "M ATM Request All", "Banking Link Update"],
  },
  {
    label: "Billing Section",
    icon: FileText,
    items: ["Recharge Billing", "TDS Billing", "GST Billing"],
  },
  {
    label: "Settings & Reports Section",
    icon: Settings,
    items: ["Transaction History", "Commission", "Website Setting", "Complain All", "Commission Set"],
  },
  {
    label: "Manage staff",
    icon: User,
    items: ["Manage staff"],
  }
];

const transactionStats = [
  { label: "Success Transaction", value: "0", icon: CheckCircle2, tone: "success" },
  { label: "Pending Transaction", value: "0", icon: Clock, tone: "warning" },
  { label: "Failed Transaction", value: "0", icon: XCircle, tone: "destructive" },
  { label: "Refund Transaction", value: "0", icon: RefreshCcw, tone: "info" },
];

const services = [
  { name: "Airtel", icon: Smartphone },
  { name: "Vi", icon: icon_vi },
  { name: "Jio", icon: icon_jio },
  { name: "BSNL", icon: icon_bsnl },
  { name: "Airtel DTH", icon: Smartphone },
  { name: "Dish TV", icon: Tv },
  { name: "Tata Play", icon: icon_tata_play_dth },
  { name: "Videocon", icon: icon_videocon_dth },
  { name: "AEPS Withdrawal", icon: Fingerprint },
  { name: "Balance Enquiry", icon: Landmark },
  { name: "Mini Statement", icon: FileText },
  { name: "Cash Deposit", icon: Wallet },
  { name: "Aadhar Pay", icon: Fingerprint },
  { name: "M ATM", icon: CreditCard },
  { name: "Electricity", icon: Zap },
  { name: "Prepaid Electricity", icon: icon_prepaid_electricity },
  { name: "Fastag", icon: icon_fastag },
  { name: "Postpaid", icon: Smartphone },
  { name: "Broadband", icon: icon_broadband },
  { name: "Insurance", icon: icon_insurance },
  { name: "Gas", icon: icon_gas },
  { name: "Water Bill", icon: icon_water_bill },
  { name: "Cable", icon: icon_cable },
  { name: "EMI Payment 1", icon: icon_emi_payment_1 },
  { name: "LIC Payment", icon: icon_lic_payment },
  { name: "Credit Card", icon: CreditCard },
  { name: "PPI DMT", icon: Send },
  { name: "Payout NEFT", icon: Banknote },
  { name: "Payout IMPS", icon: Wallet },
  { name: "CMS Airtel", icon: ShieldCheck },
  { name: "Bus Booking", icon: Plane },
  { name: "Flight Booking", icon: Plane },
  { name: "Flipkart Seller", icon: icon_flipkart_seller },
  { name: "Amazon Seller", icon: icon_amazon_seller },
  { name: "ONDC Seller", icon: icon_ondc_seller },
  { name: "Kotak BC Apply", icon: icon_kotak_bc_apply },
  { name: "PAN Card Apply", icon: CreditCard },
  { name: "ITR Registration", icon: icon_itr_registration },
  { name: "GST Registration", icon: icon_gst_registration },
  { name: "Udyam Registration", icon: icon_udyam_registration },
  { name: "ISO Registration", icon: icon_iso_registration },
  { name: "NSDL Account Open", icon: UserPlus },
  { name: "2 Wheeler Insurance", icon: icon_2_wheeler_insurance },
  { name: "4 Wheeler Insurance", icon: icon_4_wheeler_insurance },
  { name: "Airtel Account Open", icon: Smartphone_account_open },
  { name: "Axis Credit Card", icon: icon_axis_credit_card },
  { name: "BOB Credit Card", icon: icon_bob_credit_card },
  { name: "Flexiloans", icon: icon_flexiloans },
  { name: "HDFC Bank Loan", icon: icon_hdfc_bank_loan },
  { name: "HDFC Credit Card", icon: icon_hdfc_credit_card },
  { name: "ICICI Credit Card", icon: icon_icici_credit_card },
  { name: "IDFC Account Open", icon: icon_idfc_account_open },
  { name: "IDFC Credit Card", icon: icon_idfc_credit_card },
  { name: "IndusInd Bank Loan", icon: icon_indusind_bank_loan },
  { name: "IRCTC Agent", icon: Plane },
  { name: "Kotak Account Open", icon: icon_kotak_account_open },
  { name: "Landing Kard", icon: icon_landing_kard },
  { name: "Municipal Taxes", icon: icon_municipal_taxes },
  { name: "SBI Credit Card", icon: icon_sbi_credit_card },
  { name: "Sun Direct DTH", icon: icon_sun_direct_dth },
  { name: "Tide Account Open", icon: icon_tide_account_open },
  { name: "Yes Credit Card", icon: icon_yes_credit_card },
  { name: "Flipkart Job Apply", icon: icon_flipkart_job_apply },
  { name: "LPG", icon: icon_lpg },
  { name: "Vector", icon: icon_vector },
  { name: "EMI Payment 2", icon: icon_emi_payment_2 },
];


// Wallet transaction summary tiles (matches screenshot)
const walletTxnSummary = [
  { label: "AEPS CHANNEL 1",        value: "₹0",       icon: Fingerprint },
  { label: "AEPS CHANNEL 2",        value: "₹0",     icon: Fingerprint },
  { label: "PPI DMT",               value: "₹0",        icon: Send },
  { label: "BBPS",                  value: "₹0",  icon: Smartphone },
  { label: "PAYOUT",                value: "₹0",  icon: Banknote },
  { label: "NSDL PAN CARD",         value: "₹0",  icon: CreditCard },
  { label: "M ATM",                 value: "₹0",  icon: CreditCard },
  { label: "IRCTC AGENT",           value: "₹0",  icon: Plane },
  { label: "CMS",                   value: "₹0",  icon: ShieldCheck },
  { label: "DTH RECHARGE",          value: "₹0",  icon: Tv },
  { label: "MOBILE RECHARGE",       value: "₹0",  icon: Smartphone },
  { label: "NSDL ACCOUNT OPENING",  value: "₹0",  icon: UserPlus },
  { label: "BUS BOOKING",           value: "₹0",  icon: Plane },
  { label: "FLIGHT BOOKING",        value: "₹0",  icon: Plane },
];

// Wallet & commission charge summary tiles
const walletCommissionSummary = [
  { label: "COMPANY AEPS WALLET",       value: "₹0",      icon: Fingerprint },
  { label: "COMPANY E-WALLET",          value: "₹0",    icon: Landmark },
  { label: "COMPANY PARTNER WALLET",    value: "₹0",       icon: Wallet },
  { label: "ALL CUSTOMER USER WALLET",  value: "₹0", icon: FileText },
  { label: "TODAY COMMISSION AEPS",     value: "₹0", icon: Fingerprint },
  { label: "MONTHLY COMMISSION AEPS",   value: "₹0",      icon: Fingerprint },
  { label: "TODAY CHARGE ALL SERVICE",  value: "₹0",    icon: Zap },
  { label: "MONTHLY CHARGE ALL SERVICE",value: "₹0",       icon: Zap },
  { label: "CREDIT COMMISSION ALL",     value: "₹0", icon: CreditCard },
  { label: "DEBIT COMMISSION ALL",      value: "₹0", icon: Banknote },
  { label: "NET COMMISSION ALL",        value: "₹0",      icon: Wallet },
];

const partnerSummary = [
  { label: "API PARTNER",     value: "0",      icon: icon_kotak_bc_apply },
  { label: "RESALER PARTNER", value: "0",     icon: UserPlus },
  { label: "B2B PARTNER",     value: "0",        icon: icon_amazon_seller },
  { label: "WL PARTNER",      value: "0",  icon: icon_kotak_account_open },
  { label: "TOTAL CUSTOMER",  value: "0",  icon: icon_flipkart_seller },
];

const weekData = [
  { day: "Sunday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Monday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Tuesday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Wednesday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Thursday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Friday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
  { day: "Saturday", api: 0, reseller: 0, b2b: 0, wl: 0, total: 0 },
];

const pieData = [
  { name: "API Partner", value: 0, color: "#FFB74D" },
  { name: "Reseller Partner", value: 0, color: "#EC407A" },
  { name: "B2B Partner", value: 0, color: "#26A69A" },
  { name: "WL Partner", value: 0, color: "#7E57C2" },
  { name: "Total Customer", value: 0, color: "#1A237E" },
];

const monthlyLabels = [
  "AEPS WITHDRAWAL 1", "AEPS WITHDRAWAL 2", "Balance enquiry, 1", "Balance enquiry, 2",
  "mini statement 1", "mini statement 2", "cash deposit, 1", "cash deposit, 2",
  "Aadhar pay, 1", "Aadhar pay, 2", "BBPS Channel 1", "BBPS Channel 2",
  "PPI DMT", "PAYOUT NEFT", "PAYOUT IMPS", "NSDL PAN CARD", "NSDL ACCOUNT OPENING",
  "M ATM", "IRCTC AGENT BOOKING", "Airtel recharge DTH", "Tata sky recharge dth",
  "Vodafone recharge DTH", "Sun direct recharge DTH", "Dish TV recharge DTH",
  "Airtel CMS", "Jio recharge mobile", "Airtel recharge mobile", "Vi recharge mobile",
  "Bsnl recharge mobile", "Bus BOOKING", "Flight booking"
];
const monthlyValues = [
  47495, 4454, 2249, 700, 568, 317, 207, 178, 87, 85, 81, 79, 77, 75, 71, 65, 61, 58, 55, 53, 49, 44, 40, 38, 36, 32, 31, 28, 22, 18, 16
];
const monthlyAmounts = monthlyLabels.map((label, i) => ({ day: i + 1, amount: monthlyValues[i], label }));

/* ----------------------------- COMPONENT ---------------------------- */
function Dashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate({ to: "/login" });
    }
  }, [navigate]);

  const [collapsed, setCollapsed] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>("Recharge Channel 1");
  const [active, setActive] = useState<string>("Dashboard");

  return (
    <div className="flex flex-col min-h-screen bg-[#f4f6fa] text-foreground">
      {/* TOPBAR */}
      <header className="sticky top-0 z-20 bg-white border-b border-border px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Mera Digital" className="w-10 h-10 rounded-full shadow-sm" />
          <div className="leading-tight hidden sm:block">
            <p className="font-bold tracking-wide">Mera Digital</p>
            <p className="font-bold text-orange-500 tracking-wide -mt-0.5">Pay</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center text-sidebar-foreground border cursor-pointer hover:bg-gray-100">
             <User className="h-5 w-5 text-gray-600" />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden h-[calc(100vh-65px)]">
        {/* SIDEBAR */}
        <aside
          className={`${collapsed ? "w-16" : "w-[260px]"} h-full flex-shrink-0 bg-[#fdfdfd] text-sidebar-foreground transition-all duration-300 flex flex-col border-r border-sidebar-border`}
        >
          {!collapsed && (
            <div className="px-4 py-4 flex items-center gap-3 bg-[#f3f4f6] border-b border-sidebar-border relative">
              <div className="h-10 w-10 rounded-full bg-sidebar-accent flex items-center justify-center overflow-hidden border border-gray-200">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="h-full w-full object-cover" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-gray-800">Hello Admin</p>
                <p className="text-[11px] text-gray-500 font-medium">Account Balance - <span className="text-black">0 ₹</span></p>
              </div>
              <button suppressHydrationWarning onClick={() => setCollapsed(true)} className="absolute right-2 top-5 text-gray-400 hover:text-gray-600 bg-white rounded-full p-0.5 shadow-sm border border-gray-200">
                <ChevronLeft className="h-3 w-3" />
              </button>
            </div>
          )}

        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
          <SidebarItem
            icon={LayoutDashboard}
            label="Dashboard"
            collapsed={collapsed}
            active={active === "Dashboard"}
            onClick={() => setActive("Dashboard")}
          />

          {sidebarGroups.map((g) => {
            const isSingleItem = g.items.length === 1;
            const isActive = isSingleItem && active === g.items[0];

            return (
            <div key={g.label}>
              <button
                suppressHydrationWarning
                onClick={() => {
                  if (isSingleItem) {
                    setActive(g.items[0]);
                  } else {
                    setOpenGroup(openGroup === g.label ? null : g.label);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                  isActive ? "bg-[#1C2256] text-white font-semibold shadow-sm" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <g.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left truncate">{g.label}</span>
                    {!isSingleItem && (
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${openGroup === g.label ? "rotate-180" : ""}`}
                      />
                    )}
                  </>
                )}
              </button>
              {!collapsed && !isSingleItem && openGroup === g.label && (
                <div className="ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3">
                  {g.items.map((it) => (
                    <button
                      suppressHydrationWarning
                      key={it}
                      onClick={() => setActive(it)}
                      className={`block w-full text-left text-xs py-1.5 px-2 rounded transition-colors ${
                        active === it
                          ? "bg-[#1C2256] text-white font-semibold shadow-sm"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      {it}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )})}
        </nav>

        <button
          suppressHydrationWarning
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="m-3 mb-1 flex items-center justify-center gap-2 rounded-md bg-red-500/10 text-red-500 py-2 text-xs hover:bg-red-500/20 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && "Logout"}
        </button>
        <button
          suppressHydrationWarning
          onClick={() => setCollapsed(!collapsed)}
          className="m-3 flex items-center justify-center gap-2 rounded-md bg-sidebar-accent py-2 text-xs hover:bg-sidebar-accent/70 transition-colors"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          {!collapsed && "Collapse"}
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto bg-gray-50/30">
        {/* HEADER SECTION */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#0B1B36]">Dashboard</h1>
            <p className="text-xs text-gray-500 mt-0.5">Welcome back, Admin · Mera Digital Pay API Panel</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search services..." 
                className="pl-9 pr-4 py-2 bg-slate-100/70 border-none rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>
            <button className="relative p-2 bg-slate-100/70 rounded-full text-gray-600 hover:text-gray-900 transition-colors">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {active === "Dashboard" ? (
            <>

          {/* STAT CARDS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {transactionStats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </section>

          {/* WALLET TRANSACTION SUMMARY */}
          <section className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-semibold text-sm text-[#1C2256]">
                Company wallet transaction summary mera digital pay
              </h2>
              <div className="flex gap-2">
                <DateInput />
                <DateInput />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {walletTxnSummary.map((w) => (
                <SummaryTile key={w.label} label={w.label} value={w.value} icon={w.icon} />
              ))}
            </div>
          </section>

          {/* WALLET & COMMISSION CHARGE SUMMARY */}
          <section className="mt-6">
            <h2 className="font-semibold text-sm text-[#1C2256] mb-4">
              Wallet and commission charge summary
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {walletCommissionSummary.map((w) => (
                <SummaryTile key={w.label} label={w.label} value={w.value} icon={w.icon} />
              ))}
            </div>
          </section>

          {/* PARTNER SUMMARY */}
          <section className="mt-6">
            <h2 className="font-semibold text-sm text-[#1C2256] mb-4">
              Company partner summary Mera Digital pay
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-5">
              {partnerSummary.map((p) => (
                <SummaryTile key={p.label} label={p.label} value={p.value} icon={p.icon} />
              ))}
            </div>

            <div className="flex gap-2 mb-4">
              <DateInput />
              <DateInput />
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 rounded-lg border border-border p-4 bg-background">
                <p className="text-xs font-semibold mb-2 text-muted-foreground">Payout Wallet Transaction Graph</p>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={weekData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.013 255)" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="api" name="API partner" fill="#FFB74D" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="reseller" name="Reseller" fill="#EC407A" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="b2b" name="B2B" fill="#26A69A" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="wl" name="WL" fill="#7E57C2" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="total" name="Customer" fill="#1A237E" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-lg border border-border p-4 bg-background flex flex-col">
                <p className="text-xs font-semibold mb-2 text-muted-foreground">Partner Distribution</p>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={pieData} innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={2}>
                      {pieData.map((e, i) => (
                        <Cell key={i} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-1 text-[10px] mt-1">
                  {pieData.map((p) => (
                    <div key={p.name} className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} />
                      <span className="truncate">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* MONTHLY CHART */}
          <section className="bg-card rounded-xl border border-border p-5 relative mt-4">
            <div className="absolute top-5 left-5 z-10 flex gap-2">
              <DateInput />
              <DateInput />
            </div>
            <ResponsiveContainer width="100%" height={450}>
              <BarChart data={monthlyAmounts} margin={{ top: 140, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.013 255)" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} xAxisId={0} />
                <XAxis dataKey="label" xAxisId={1} orientation="top" tick={{ fontSize: 8, angle: -90, textAnchor: 'start', dx: 3, dy: -5 }} interval={0} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="amount" fill="#1C2256" radius={[3, 3, 0, 0]} xAxisId={0}>
                  <LabelList dataKey="amount" position="top" offset={10} fontSize={8} fill="#000" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </section>

          <footer className="text-center text-xs text-muted-foreground py-4">
            Powered by <span className="font-semibold text-foreground">ONDC Network</span> · Mera Digital Pay © 2026
          </footer>
            </>
          ) : (
            <ServicePageRenderer serviceName={active} setActivePage={setActive} />
          )}

        </div>
      </main>
      </div>
    </div>
  );
}

/* --------------------------- SUB COMPONENTS --------------------------- */
function SidebarItem(props: { icon: any; label: string; collapsed: boolean; active?: boolean; onClick?: () => void }) {
  const { icon: Icon, label, collapsed, active, onClick } = props;
  return (
    <button
      suppressHydrationWarning
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
        active ? "bg-[#1C2256] text-white font-semibold shadow-sm" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <Icon className="h-4 w-4" />
      {!collapsed && <span>{label}</span>}
    </button>
  );
}

function StatCard({
  label, value, icon: Icon, tone,
}: { label: string; value: string; icon: any; tone: string }) {
  const toneMap: Record<string, string> = {
    success: "bg-green-500",
    warning: "bg-amber-500",
    destructive: "bg-red-500",
    info: "bg-blue-500",
  };
  return (
    <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-none hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow">
      <div className={`h-12 w-12 rounded-full ${toneMap[tone]} flex-shrink-0 flex items-center justify-center text-white shadow-sm`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-xl font-bold mt-0.5 text-[#1C2256]">{value}</p>
      </div>
    </div>
  );
}

function SummaryTile({ label, value, icon }: { label: string; value: string; icon: any }) {
  const [imgErr, setImgErr] = useState(false);
  const getUrl = (ic: any) => {
    if (typeof ic === "string") return ic;
    if (ic?.r2_key) return `https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/${ic.r2_key}`;
    return ic?.url || "";
  };
  const url = getUrl(icon);
  
  const isComponent = !url && icon;
  const IconCmp = isComponent ? icon : Layers;

  return (
    <div className="flex items-center gap-3 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-none p-3 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all cursor-pointer">
      <div className="h-12 w-12 flex-shrink-0 flex items-center justify-center">
        {!imgErr && url ? (
          <img src={url} alt={label} className="h-12 w-12 object-contain" onError={() => setImgErr(true)} />
        ) : (
          <div className="h-12 w-12 rounded-md bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
            <IconCmp className="h-6 w-6 text-blue-500" />
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase leading-tight text-gray-700 dark:text-foreground tracking-wide line-clamp-2">{label}</p>
        <p className="text-sm font-bold text-gray-900 dark:text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}

function ServiceTile({ name, icon }: { name: string; icon: any }) {
  const [imageError, setImageError] = useState(false);

  const getImageUrl = (iconObj: any) => {
    if (typeof iconObj === "string") return iconObj;
    if (iconObj?.r2_key) {
      return `https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/${iconObj.r2_key}`;
    }
    return iconObj?.url || "";
  };

  const imageUrl = getImageUrl(icon);

  return (
    <button className="group rounded-lg border border-border p-3 flex flex-col items-center justify-center gap-2 hover:border-accent hover:shadow-md hover:-translate-y-0.5 transition-all bg-card">
      {!imageError && imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="h-12 w-12 object-contain group-hover:scale-110 transition-transform"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="h-12 w-12 flex items-center justify-center bg-muted rounded-md group-hover:scale-110 transition-transform">
          <Layers className="h-6 w-6 text-muted-foreground" />
        </div>
      )}
      <p className="text-[10px] text-center font-medium leading-tight line-clamp-2">{name}</p>
    </button>
  );
}

function DateInput() {
  return (
    <div className="flex items-center gap-2 bg-muted text-xs px-2.5 py-1.5 rounded border border-border">
      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
      <input type="date" className="bg-transparent outline-none text-xs" />
    </div>
  );
}

function ServicePageRenderer({ serviceName, setActivePage }: { serviceName: string, setActivePage?: (p: string) => void }) {
  const isMobileRecharge = ["Mobile Recharge", "Airtel", "Vi", "Jio", "BSNL"].includes(serviceName);
  const isDTH = ["DTH Recharge", "Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"].includes(serviceName);
  const isAEPS = ["AEPS Withdrawal", "Balance Enquiry", "Mini Statement", "Cash Deposit", "Aadhar Pay", "M ATM"].includes(serviceName);
  const isBBPS = ["Electricity", "Prepaid Electricity", "Fastag", "Postpaid", "Broadband", "LPG", "Insurance", "Gas", "Water Bill", "Cable", "EMI Payment 1", "EMI Payment 2", "Municipal Taxes", "LIC Payment", "Credit Card Payment"].includes(serviceName);
  const isBanking = ["PPI DMT", "Payout NEFT", "Payout IMPS", "CMS Airtel"].includes(serviceName);
  const isTravel = ["IRCTC Agent", "Bas Booking", "Flight Booking"].includes(serviceName);
  
  
    if (serviceName === "API Docs") return <ApiDocsPage />;
    if (serviceName === "API Panel Keys") return <ApiKeysPage />;
    if (serviceName === "IP Whitelisting") return <IpWhitelistingPage />;
    if (serviceName === "Add Partner") return <AddPartnerPage />;
    if (serviceName === "All Adhikari") return <AdhikariPage />;
    if (serviceName === "Partner Management") return <PartnerManagementPage />;
    if (serviceName === "Service Categories") return <ServiceCategoriesPage />;
    if (serviceName === "All Cities") return <AllCitiesPage />;
    if (serviceName === "User Types") return <UserTypesPage />;
    if (serviceName === "All Service") return <AllServicesPage />;
    if (serviceName === "All Plans") return <AllPlansPage />;
    if (serviceName === "All Commission Slots") return <AllCommissionSlotsPage />;
    if (serviceName === "All Announcements") return <AllAnnouncementsPage />;
    if (serviceName === "View All Banks") return <ViewAllBanksPage />;
    if (serviceName === "View All Users") return <ViewAllUsersPage />;
    if (["Pending AEPS KYC", "Approve AEPS KYC", "Reject AEPS KYC", "AEPS KYC Delete"].includes(serviceName)) {
      return <KYCPage activePage={serviceName} />;
    }
    if (["All Partner", "API Partner", "B2B Partner", "Reseller Partner", "BL Partner"].includes(serviceName)) {
      return <PartnerListPage activePage={serviceName} searchQuery={""} setActivePage={setActivePage} />;
    }
    if (["All Partner Fund Request", "API Partner Fund Request", "B2B Partner Fund Request", "Reseller Partner Fund Request", "Approve Fund Request", "Pending Fund Request", "Reject Fund Request"].includes(serviceName)) {
      return <FundRequestManagePage activePage={serviceName} />;
    }
    if (isMobileRecharge) return <MobileRechargeApiPage serviceName={serviceName} />;
  if (isDTH) return <DTHApiPage serviceName={serviceName} />;
  if (isAEPS) return <AEPSApiPage serviceName={serviceName} />;
  if (isBBPS) return <BBPSApiPage serviceName={serviceName} />;
  if (isBanking) return <BankingApiPage serviceName={serviceName} />;
  if (isTravel) return <TravelApiPage serviceName={serviceName} />;

  // Default fallback for Govt, Account Opening, Seller etc.
  return <GenericApiPage serviceName={serviceName} />;
}

// ------------------------------------------------------------------
// 1. MOBILE RECHARGE (Orange Theme, Card-based layout)
// ------------------------------------------------------------------
function MobileRechargeApiPage({ serviceName }: { serviceName: string }) {
  const [operator, setOperator] = useState(
    ["Airtel", "Vi", "Jio", "BSNL"].includes(serviceName) ? serviceName : "Airtel"
  );
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const operators = ["Airtel", "Vi", "Jio", "BSNL"];

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE}/api/v1/admin/transactions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.status === "success") {
          const formatted = data.data
            .filter((t: any) => t.service === "Recharge" || !t.service)
            .map((t: any) => ({
              id: t.referenceId || t._id.substring(0,8).toUpperCase(),
              number: t.remark || "N/A",
              amount: t.amount,
              status: t.status
            }));
          setTransactions(formatted);
        }
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);


  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold flex items-center gap-3">
                <Smartphone className="h-8 w-8" />
                Mobile Recharge Hub
              </h2>
              <p className="mt-2 opacity-90 max-w-xl">Live monitoring of all prepaid and postpaid telecom routing. Manage APIs and view latency metrics instantly.</p>
            </div>
            
            <div className="flex bg-white/20 p-1 rounded-lg backdrop-blur-sm self-start">
              {operators.map((op) => (
                <button
                  key={op}
                  onClick={() => setOperator(op)}
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                    operator === op ? "bg-white text-orange-600 shadow" : "text-white hover:bg-white/10"
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
          <Smartphone className="h-48 w-48" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border-l-4 border-orange-500 p-4 rounded-r-xl shadow-sm">
          <p className="text-xs text-muted-foreground font-semibold">Today's Volume</p>
          <p className="text-xl font-black mt-1">₹0</p>
        </div>
        <div className="bg-card border-l-4 border-green-500 p-4 rounded-r-xl shadow-sm">
          <p className="text-xs text-muted-foreground font-semibold">Success Rate</p>
          <p className="text-xl font-black mt-1">0%</p>
        </div>
        <div className="bg-card border-l-4 border-blue-500 p-4 rounded-r-xl shadow-sm">
          <p className="text-xs text-muted-foreground font-semibold">Avg Latency</p>
          <p className="text-xl font-black mt-1">0s</p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-orange-600 dark:text-orange-400 font-bold">Primary API</p>
            <p className="text-sm font-semibold mt-1">ACTIVE</p>
          </div>
          <button className="h-8 w-8 bg-orange-200 dark:bg-orange-800 rounded-full flex items-center justify-center">
            <RefreshCcw className="h-4 w-4 text-orange-700 dark:text-orange-300" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <AdvancedTransactionTable 
          title="Latest Top-Ups"
          data={transactions}
          columns={["Txn ID", "Number", "Amount", "Status"]}
          renderRow={(row: any, idx: number) => (
            <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
              <td className="px-4 py-3.5 font-mono text-xs">{row.id}</td>
              <td className="px-4 py-3.5 font-medium">{row.number}</td>
              <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
              <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 2. AEPS (Purple Theme, Split Layout for Biometrics)
// ------------------------------------------------------------------
function AEPSApiPage({ serviceName }: { serviceName: string }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-card border border-purple-200 dark:border-purple-900/50 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-purple-700 dark:text-purple-400 flex items-center gap-2">
                <Fingerprint className="h-6 w-6" /> AEPS: {serviceName}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Aadhaar Enabled Payment System Analytics</p>
            </div>
            <span className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 px-3 py-1 rounded-full text-xs font-bold border border-purple-200">
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
              API ONLINE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background rounded-lg p-4 border border-border">
              <p className="text-muted-foreground text-xs">Cash Dispensed Today</p>
              <h3 className="text-2xl font-black mt-1 text-foreground">₹0</h3>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <p className="text-muted-foreground text-xs">Aadhaar Auth Rate</p>
              <h3 className="text-2xl font-black mt-1 text-foreground">0%</h3>
            </div>
          </div>
        </div>

        <div className="w-full md:w-80 bg-purple-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg mb-1">Settlement API</h3>
            <p className="text-sm opacity-80">Next scheduled sweep in 45 mins.</p>
          </div>
          <button className="w-full py-2 bg-white text-purple-700 font-bold rounded-lg hover:bg-gray-100 transition-colors mt-6">
            Force Settlement Now
          </button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm p-1">
        
<div className="mt-4">
  <AdvancedTransactionTable 
    title="AEPS Transactions"
    data={[]}
    columns={["Reference", "Aadhaar Last 4", "Bank", "Retailer", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
        <td className="px-4 py-3.5 font-mono text-xs">{row.ref}</td>
        <td className="px-4 py-3.5 font-bold text-muted-foreground">{row.aadhaar}</td>
        <td className="px-4 py-3.5 font-medium">{row.bank}</td>
        <td className="px-4 py-3.5 text-sm">{row.retailer}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 3. BBPS (Green Theme, Grid layout for billers)
// ------------------------------------------------------------------
function BBPSApiPage({ serviceName }: { serviceName: string }) {
  return (
    <div className="space-y-6">
      <div className="bg-card border-t-4 border-emerald-500 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row justify-between items-center bg-gradient-to-b from-emerald-50/50 to-transparent dark:from-emerald-900/10">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-white dark:bg-card border border-emerald-100 dark:border-emerald-900 shadow-sm rounded-2xl flex items-center justify-center">
              <Receipt className="h-8 w-8 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Bharat BillPay: {serviceName}</h2>
              <p className="text-muted-foreground text-sm">Centralized Biller Management & API Routing</p>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2">
            <button className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-semibold rounded-lg text-sm border border-emerald-200">
              Fetch Biller List
            </button>
            <button className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg text-sm shadow-md">
              Settings
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: "Bills Fetched", v: "0" },
          { l: "Bills Paid", v: "0" },
          { l: "Total BBPS Vol", v: "₹0" },
          { l: "Failed Fetch", v: "0%" }
        ].map((s,i) => (
          <div key={i} className="bg-card rounded-xl p-4 border border-border shadow-sm text-center">
            <p className="text-xs text-muted-foreground font-semibold mb-1">{s.l}</p>
            <p className="text-xl font-bold text-foreground">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="p-4 border-b border-border font-bold">Recent Bill Payments</div>
        <div className="p-0">
          
<div className="mt-4">
  <AdvancedTransactionTable 
    title="BBPS Transactions"
    data={[]}
    columns={["Biller & Consumer", "Reference", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
        <td className="px-4 py-3.5">
          <p className="font-bold">{row.biller}</p>
          <p className="text-xs text-muted-foreground">Consumer: {row.consumer}</p>
        </td>
        <td className="px-4 py-3.5 font-mono text-xs">{row.ref}</td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 4. Banking / Payouts (Indigo Theme, High-security layout)
// ------------------------------------------------------------------
function BankingApiPage({ serviceName }: { serviceName: string }) {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-950 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex justify-between items-start">
          <div>
            <span className="px-2 py-1 bg-indigo-800 text-[10px] uppercase font-bold tracking-widest rounded text-indigo-200 mb-3 inline-block">Secure Banking Node</span>
            <h2 className="text-3xl font-black">{serviceName} Controller</h2>
            <p className="text-indigo-300 mt-1">Manage high-volume fund transfers and payout routing.</p>
          </div>
          <Banknote className="h-16 w-16 text-indigo-800/50" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div>
            <p className="text-indigo-400 text-xs font-semibold">Total Pool Balance</p>
            <p className="text-2xl font-bold font-mono">₹0</p>
          </div>
          <div>
            <p className="text-indigo-400 text-xs font-semibold">Hourly Throughput</p>
            <p className="text-2xl font-bold font-mono">₹0</p>
          </div>
          <div>
            <p className="text-indigo-400 text-xs font-semibold">Node Status</p>
            <p className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
              Operational
            </p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="bg-muted/50 p-4 border-b border-border flex justify-between items-center">
          <h3 className="font-bold text-foreground">Transfer Queue</h3>
          <button className="text-indigo-600 text-sm font-semibold hover:underline">View All &rarr;</button>
        </div>
        
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Payouts"
    data={[]}
    columns={["Account Details", "Partner", "Mode", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
        <td className="px-4 py-3.5">
          <p className="font-mono font-medium">{row.acc}</p>
          <p className="text-xs text-muted-foreground">IFSC: {row.ifsc}</p>
        </td>
        <td className="px-4 py-3.5 font-semibold">{row.partner}</td>
        <td className="px-4 py-3.5"><span className="bg-muted px-2 py-1 rounded text-xs">{row.mode}</span></td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 5. Travel Services (Sky Blue Theme)
// ------------------------------------------------------------------
function TravelApiPage({ serviceName }: { serviceName: string }) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-sky-200 dark:border-sky-900 shadow-sm p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-20">
          <Plane className="h-32 w-32 text-sky-500" />
        </div>
        <h2 className="text-2xl font-bold text-sky-700 dark:text-sky-400">{serviceName} Bookings API</h2>
        <p className="text-muted-foreground max-w-md mt-2">Oversee PNR generation, cancellation requests, and partner markup configurations.</p>
        
        <div className="flex gap-4 mt-6">
          <div className="bg-sky-50 dark:bg-sky-900/20 px-4 py-3 rounded-lg border border-sky-100 dark:border-sky-800">
            <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">Total Bookings Today</p>
            <p className="text-2xl font-bold">0</p>
          </div>
          <div className="bg-sky-50 dark:bg-sky-900/20 px-4 py-3 rounded-lg border border-sky-100 dark:border-sky-800">
            <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">Total Cancellations</p>
            <p className="text-2xl font-bold text-rose-500">0</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-1 shadow-sm">
        
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Travel Bookings"
    data={[]}
    columns={["PNR / Ref", "Sector", "Travel Date", "Amount", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
        <td className="px-4 py-3.5 font-bold text-sky-600">{row.pnr}</td>
        <td className="px-4 py-3.5">{row.sector}</td>
        <td className="px-4 py-3.5 text-muted-foreground">{row.date}</td>
        <td className="px-4 py-3.5 font-bold">₹{row.amount}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 6. Generic / Fallback (Account Opening, Govt, etc.) - Slate Theme
// ------------------------------------------------------------------
function GenericApiPage({ serviceName }: { serviceName: string }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-slate-800 text-white rounded-xl p-6 shadow-md">
        <div>
          <h2 className="text-2xl font-bold">{serviceName} Pipeline</h2>
          <p className="text-slate-300 mt-1">Review incoming applications, KYC statuses, and partner logs.</p>
        </div>
        <button className="bg-white text-slate-900 px-4 py-2 rounded font-bold text-sm">Download Reports</button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {['Total Applications', 'Approved Today', 'Pending KYC'].map((lbl, i) => (
          <div key={i} className="bg-card border border-border rounded-xl p-4 text-center shadow-sm">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{lbl}</p>
            <p className="text-2xl font-bold mt-2">0</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm p-4">
        <h3 className="font-bold mb-4 px-2">Application Tracking</h3>
        
<div className="mt-4">
  <AdvancedTransactionTable 
    title="Recent Applications"
    data={[]}
    columns={["Applicant", "Partner", "Status"]}
    renderRow={(row: any, idx: number) => (
      <tr key={idx} className={`border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`}>
        <td className="px-4 py-3.5">
          <p className="font-bold">{row.name}</p>
          <p className="text-xs text-muted-foreground">ID: {row.appId}</p>
        </td>
        <td className="px-4 py-3.5">{row.partner}</td>
        <td className="px-4 py-3.5"><ModernStatusBadge status={row.status} /></td>
      </tr>
    )}
  />
</div>
      </div>
    </div>
  );
}

// Placeholder for DTH so it doesn't break
function DTHApiPage({ serviceName }: { serviceName: string }) {
  const [operator, setOperator] = useState(
    ["Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"].includes(serviceName) ? serviceName : "Airtel DTH"
  );
  const operators = ["Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"];

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2"><Tv className="h-6 w-6"/> DTH Recharge Hub</h2>
          <p className="text-blue-200 mt-1">Direct integration with DTH operators.</p>
        </div>
        
        <div className="flex flex-wrap bg-blue-900/40 p-1 rounded-lg self-start">
          {operators.map((op) => (
            <button
              key={op}
              onClick={() => setOperator(op)}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                operator === op ? "bg-white text-blue-700 shadow" : "text-white hover:bg-white/20"
              }`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>
      
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex items-center justify-between">
        <p className="text-muted-foreground text-sm font-semibold">Total Recharges Today</p>
        <p className="text-xl font-black">0</p>
      </div>

      <div className="bg-card border border-border p-4 rounded-xl shadow-sm">
        <p className="text-muted-foreground text-sm text-center py-10">DTH Logs and Transactions rendering here.</p>
      </div>
    </div>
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 p-6">
      {/* HEADER SECTION */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0f172a] text-white p-8 lg:p-10 shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 opacity-20 pointer-events-none">
          <div className="w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wide uppercase mb-4">
            <Globe className="h-3.5 w-3.5" /> Developer Hub
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            API Developer Guide
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-2xl">
            Integrate AEPS, BBPS, DMT, and other services seamlessly using your API Panel Keys. Build powerful financial applications with our robust infrastructure.
          </p>

          <div className="bg-slate-900/50 backdrop-blur-md rounded-xl p-5 border border-slate-700 shadow-inner">
            <h4 className="font-semibold text-sm mb-2 text-slate-200 flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-400" /> Authentication Header
            </h4>
            <p className="text-sm text-slate-400 mb-3">All API requests must include your Secret Key in the Authorization header.</p>
            <div className="flex items-center justify-between bg-[#0B0F19] rounded-lg p-3 border border-slate-800">
              <code className="text-sm font-mono text-emerald-400">Authorization: Bearer YOUR_SECRET_KEY</code>
              <button className="text-slate-400 hover:text-white transition-colors" title="Copy to clipboard">
                <FileText className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* SIDEBAR NAVIGATION */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 px-2 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-500" /> Categories
            </h3>
            <div className="flex flex-col space-y-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat 
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ENDPOINTS CONTENT */}
        <div className="flex-1 space-y-8 pb-12">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">{activeCategory} APIs</h2>
            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{(endpoints as any)[activeCategory].length} Endpoints</span>
          </div>
          
          {(endpoints as any)[activeCategory].map((ep: any, idx: number) => (
            <section key={idx} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
              <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 flex items-center gap-3">
                    {ep.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{ep.desc}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6 bg-gray-100/50 p-2 rounded-lg border border-gray-100 overflow-x-auto">
                  <span className={`px-3 py-1 rounded-md text-xs font-bold tracking-wider shrink-0 ${
                    ep.method === 'GET' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {ep.method}
                  </span>
                  <code className="text-sm font-mono text-gray-700 whitespace-nowrap">{ep.path}</code>
                  <div className="flex-1"></div>
                  <button className="text-gray-400 hover:text-gray-700 bg-white shadow-sm border border-gray-200 p-1.5 rounded-md shrink-0 transition-colors">
                    <FileText className="h-4 w-4" />
                  </button>
                </div>

                {ep.body && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm text-gray-700 mb-3">Request Body Example</h4>
                    <div className="rounded-xl overflow-hidden bg-[#1E1E1E] shadow-inner border border-gray-800">
                      <div className="flex items-center px-4 py-2 bg-[#2D2D2D] border-b border-[#404040]">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                          <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                        </div>
                        <div className="ml-4 text-xs text-gray-400 font-mono">application/json</div>
                      </div>
                      <div className="p-4 overflow-x-auto">
                        <pre className="text-[13px] leading-relaxed font-mono text-[#E6E6E6]">
                          {ep.body.split('\\n').map((line: string, i: number) => {
                            let highlighted = line;
                            highlighted = highlighted.replace(/"([^"]+)":/g, '<span class="text-[#9CDCFE]">"$1"</span>:');
                            highlighted = highlighted.replace(/: "([^"]+)"/g, ': <span class="text-[#CE9178]">"$1"</span>');
                            return (
                              <div key={i} dangerouslySetInnerHTML={{ __html: highlighted }} />
                            );
                          })}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

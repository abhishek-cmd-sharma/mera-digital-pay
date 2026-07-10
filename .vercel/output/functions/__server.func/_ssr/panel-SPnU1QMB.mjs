import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as AdvancedTransactionTable, M as ModernStatusBadge } from "./AdvancedTransactionTable-CERpDKVq.mjs";
import { X, U as User, L as LayoutDashboard, a as Users, S as Settings, W as Wallet, b as Send, B as Banknote, R as Receipt, c as Building2, F as FileText, G as Globe, d as UserCog, C as ChevronDown, e as ChevronLeft, M as Menu, f as Search, g as Bell, K as Key, H as Handshake, h as Layers, P as Plus, i as ShieldCheck, T as Trash2, j as ChartColumn, k as Percent, l as MessageSquare, m as CircleCheck, n as TrendingUp, o as CircleX, p as Lock, q as LockOpen, r as CircleArrowDown, s as CircleArrowUp, t as Package, u as Clock, v as UserPlus, E as EyeOff, w as Eye } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const sidebarSections = [{
  label: "Partner Section",
  icon: Users,
  items: [{
    name: "All Partner"
  }, {
    name: "API Partner"
  }, {
    name: "B2B Partner"
  }, {
    name: "Reseller Partner"
  }, {
    name: "BL Partner"
  }, {
    name: "Add Partner"
  }, {
    name: "All Adhikari"
  }, {
    name: "Pending AEPS KYC"
  }, {
    name: "Approve AEPS KYC"
  }, {
    name: "Reject AEPS KYC"
  }, {
    name: "AEPS KYC Delete"
  }]
}, {
  label: "Service Section",
  icon: Settings,
  items: [{
    name: "All Service"
  }, {
    name: "Add Service"
  }, {
    name: "Package Manage"
  }, {
    name: "Add Package"
  }, {
    name: "All API Detail"
  }, {
    name: "All Partner Detail"
  }]
}, {
  label: "Fund Manage",
  icon: Wallet,
  items: [{
    name: "Partner Amount Lock"
  }, {
    name: "Partner Amount Release"
  }, {
    name: "Partner Amount Wallet Maintain"
  }, {
    name: "All Partner Wallet Credit"
  }, {
    name: "All Partner Wallet Debit"
  }]
}, {
  label: "Fund Request Manage",
  icon: Send,
  items: [{
    name: "All Partner Fund Request"
  }, {
    name: "API Partner Fund Request"
  }, {
    name: "B2B Partner Fund Request"
  }, {
    name: "Reseller Partner Fund Request"
  }, {
    name: "Approve Fund Request"
  }, {
    name: "Pending Fund Request"
  }, {
    name: "Reject Fund Request"
  }]
}, {
  label: "Payout Request",
  icon: Banknote,
  items: [{
    name: "Payout Request All"
  }, {
    name: "Payout Request API Partner"
  }, {
    name: "Payout Request B2B Partner"
  }]
}, {
  label: "BBPS Request",
  icon: Receipt,
  items: [{
    name: "BBPS Request All"
  }, {
    name: "BBPS API Partner Request"
  }, {
    name: "BBPS Reseller Partner Request"
  }]
}, {
  label: "Banking",
  icon: Building2,
  items: [{
    name: "Bank Account Opening All"
  }, {
    name: "Credit Card All"
  }, {
    name: "Personal Loan All"
  }, {
    name: "Business Loan All"
  }, {
    name: "Bank BC All"
  }, {
    name: "Seller Registration All"
  }, {
    name: "M ATM Request All"
  }, {
    name: "Banking Link Update"
  }]
}, {
  label: "Billing",
  icon: FileText,
  items: [{
    name: "Recharge Billing"
  }, {
    name: "TDS Billing"
  }, {
    name: "GST Billing"
  }]
}, {
  label: "Settings & Reports",
  icon: Settings,
  items: [{
    name: "Transaction History"
  }, {
    name: "Commission"
  }, {
    name: "Website Setting"
  }, {
    name: "Complain All"
  }, {
    name: "Commission Set"
  }]
}, {
  label: "API SYSTEM",
  icon: Globe,
  items: [{
    name: "API Panel Keys"
  }, {
    name: "IP Whitelisting"
  }, {
    name: "API Docs"
  }]
}, {
  label: "Manage Staff",
  icon: UserCog,
  items: [{
    name: "All Staff"
  }, {
    name: "Add Staff"
  }, {
    name: "Staff Permissions"
  }]
}];
const kycTableData = [];
const serviceTableData = [];
const fundRequestData = [];
const walletData = [];
const payoutData = [];
const bbpsData = [];
const bankingData = [];
const billingData = [];
const txnHistoryData = [];
const complainData = [];
const staffData = [];
function UnifiedPanel() {
  const navigate = useNavigate({
    from: "/panel"
  });
  reactExports.useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate({
          to: "/login"
        });
      }
    }
  }, [navigate]);
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [openSection, setOpenSection] = reactExports.useState("Partner Section");
  const [activePage, setActivePage] = reactExports.useState("All Partner");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const handleNavClick = (name) => {
    setActivePage(name);
    setMobileOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-background text-foreground", children: [
    mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/50 z-40 lg:hidden", onClick: () => setMobileOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: `${collapsed ? "w-16" : "w-72"} ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:sticky top-0 h-screen flex-shrink-0 bg-sidebar text-sidebar-foreground transition-all duration-300 overflow-hidden flex flex-col border-r border-sidebar-border z-50`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-5 border-b border-sidebar-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "Mera Digital", className: "w-10 h-10 rounded-lg shadow-sm flex-shrink-0" }),
        !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold tracking-wide", children: "Mera Digital" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sky-500 tracking-wide -mt-0.5", children: "Pay" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "lg:hidden ml-auto", onClick: () => setMobileOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
      ] }),
      !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 flex items-center gap-3 border-b border-sidebar-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-full bg-sidebar-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Hello Admin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70", children: "Unified Control Panel" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-3 border-b border-sidebar-border space-y-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-sidebar-accent transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-4 w-4 flex-shrink-0" }),
        !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Main Dashboard" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 overflow-y-auto px-2 py-3 space-y-1", children: sidebarSections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenSection(openSection === s.label ? null : s.label), className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-sidebar-accent text-sm transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-4 w-4 flex-shrink-0" }),
          !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left truncate font-medium", children: s.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `h-4 w-4 transition-transform ${openSection === s.label ? "rotate-180" : ""}` })
          ] })
        ] }),
        !collapsed && openSection === s.label && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3", children: s.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleNavClick(it.name), className: `w-full flex items-center justify-between text-xs py-1.5 px-2 rounded transition-colors ${activePage === it.name ? "bg-accent text-accent-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: it.name }),
          it.badge !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] bg-sidebar-accent/60 px-1.5 py-0.5 rounded-full ml-1", children: it.badge })
        ] }, it.name)) })
      ] }, s.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCollapsed(!collapsed), className: "m-3 flex items-center justify-center gap-2 rounded-md bg-sidebar-accent py-2 text-xs hover:bg-sidebar-accent/70 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: `h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}` }),
        !collapsed && "Collapse"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 bg-card border-b border-border px-4 sm:px-6 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "lg:hidden", onClick: () => setMobileOpen(true), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg sm:text-xl font-bold", children: "Admin Control Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              activePage,
              " · Mera Digital Pay API Panel"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-2 bg-muted px-3 py-1.5 rounded-md text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "bg-transparent outline-none w-48", placeholder: "Search...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "relative h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-secondary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold", children: "A" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PageContent, { activePage, searchQuery, setActivePage }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "text-center text-xs text-muted-foreground py-4", children: [
          "Powered by ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "MERA DIGITAL" }),
          " · Mera Digital Pay © 2026"
        ] })
      ] })
    ] })
  ] });
}
function PageContent({
  activePage,
  searchQuery,
  setActivePage
}) {
  switch (activePage) {
    /* -------- PARTNER SECTION -------- */
    case "All Partner":
    case "API Partner":
    case "B2B Partner":
    case "Reseller Partner":
    case "BL Partner":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerListPage, { activePage, searchQuery, setActivePage });
    case "Add Partner":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(AddPartnerPage, {});
    case "All Adhikari":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(AdhikariPage, {});
    case "Pending AEPS KYC":
    case "Approve AEPS KYC":
    case "Reject AEPS KYC":
    case "AEPS KYC Delete":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(KYCPage, { activePage });
    /* -------- SERVICE SECTION -------- */
    case "All Service":
    case "Add Service":
    case "All API Detail":
    case "All Partner Detail":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ServicePage, { activePage });
    /* -------- PACKAGE SECTION -------- */
    case "Package Manage":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(PackageManagePage, { activePage });
    case "Add Package":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(AddPackagePage, {});
    /* -------- FUND MANAGE -------- */
    case "Partner Amount Lock":
    case "Partner Amount Release":
    case "Partner Amount Wallet Maintain":
    case "All Partner Wallet Credit":
    case "All Partner Wallet Debit":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(FundManagePage, { activePage });
    /* -------- FUND REQUEST -------- */
    case "All Partner Fund Request":
    case "API Partner Fund Request":
    case "B2B Partner Fund Request":
    case "Reseller Partner Fund Request":
    case "Approve Fund Request":
    case "Pending Fund Request":
    case "Reject Fund Request":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(FundRequestPage, { activePage });
    /* -------- PAYOUT REQUEST -------- */
    case "Payout Request All":
    case "Payout Request API Partner":
    case "Payout Request B2B Partner":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(PayoutRequestPage, { activePage });
    /* -------- BBPS REQUEST -------- */
    case "BBPS Request All":
    case "BBPS API Partner Request":
    case "BBPS Reseller Partner Request":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(BBPSRequestPage, { activePage });
    /* -------- BANKING -------- */
    case "Bank Account Opening All":
    case "Credit Card All":
    case "Personal Loan All":
    case "Business Loan All":
    case "Bank BC All":
    case "Seller Registration All":
    case "M ATM Request All":
    case "Banking Link Update":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(BankingPage, { activePage });
    /* -------- BILLING -------- */
    case "Recharge Billing":
    case "TDS Billing":
    case "GST Billing":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(BillingPage, { activePage });
    /* -------- SETTINGS & REPORTS -------- */
    case "Transaction History":
    case "Commission":
    case "Website Setting":
    case "Complain All":
    case "Commission Set":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsReportsPage, { activePage });
    /* -------- API SYSTEM -------- */
    case "API Panel Keys":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ApiKeysPage, {});
    case "IP Whitelisting":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(IpWhitelistingPage, {});
    case "API Docs":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ApiDocsPage, {});
    /* -------- MANAGE STAFF -------- */
    case "All Staff":
    case "Add Staff":
    case "Staff Permissions":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ManageStaffPage, { activePage });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerListPage, { activePage: "All Partner", searchQuery: "" });
  }
}
function PartnerDetailModal({
  partner,
  onClose,
  onApprove,
  onReject,
  onToggleStatus
}) {
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const [showRejectInput, setShowRejectInput] = reactExports.useState(false);
  const [actionLoading, setActionLoading] = reactExports.useState(false);
  const [actionMsg, setActionMsg] = reactExports.useState(null);
  const kyc = partner.kyc;
  const API = "https://api.meradigitalpay.com/api/v1/config";
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...token ? {
      Authorization: `Bearer ${token}`
    } : {}
  };
  const doAction = async (endpoint, body, cb) => {
    setActionLoading(true);
    setActionMsg(null);
    try {
      const res = await fetch(`${API}/${endpoint}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(body)
      });
      const d = await res.json();
      if (d.success) {
        setActionMsg({
          type: "success",
          text: d.message
        });
        cb();
      } else setActionMsg({
        type: "error",
        text: d.message || "Failed"
      });
    } catch {
      setActionMsg({
        type: "error",
        text: "Network error"
      });
    } finally {
      setActionLoading(false);
    }
  };
  const kycStatusColor = {
    verified: "text-emerald-600 bg-emerald-50 border-emerald-200",
    rejected: "text-rose-600 bg-rose-50 border-rose-200",
    submitted: "text-amber-600 bg-amber-50 border-amber-200",
    pending: "text-gray-500 bg-gray-50 border-gray-200"
  };
  const kycStatus = partner.kycStatus || kyc?.status || "pending";
  const BACKEND = "https://api.meradigitalpay.com";
  const resolveUrl = (url) => {
    if (!url) return void 0;
    if (url.startsWith("http")) return url;
    return BACKEND + url;
  };
  const docs = [{
    label: "आधार कार्ड Front",
    url: resolveUrl(kyc?.aadharFrontImage)
  }, {
    label: "आधार कार्ड Back",
    url: resolveUrl(kyc?.aadharBackImage)
  }, {
    label: "PAN Card",
    url: resolveUrl(kyc?.panImage)
  }, {
    label: "GST Certificate",
    url: resolveUrl(kyc?.gstImage)
  }, {
    label: "UDYAM Certificate",
    url: resolveUrl(kyc?.udyamImage)
  }, {
    label: "Cancelled Cheque",
    url: resolveUrl(kyc?.cancelledChequeImage)
  }, {
    label: "Company Logo",
    url: resolveUrl(kyc?.companyLogo)
  }, {
    label: "Office GPS Photo",
    url: resolveUrl(kyc?.officePhoto)
  }];
  const videoUrl = resolveUrl(kyc?.videoKycUrl);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-6 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-2xl border border-border w-full max-w-3xl shadow-2xl my-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-5 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow", children: (partner.firstName?.[0] || "?").toUpperCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-lg", children: [
            partner.firstName,
            " ",
            partner.lastName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: partner.userCode })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-xs font-semibold px-3 py-1 rounded-full border ${kycStatusColor[kycStatus] || kycStatusColor.pending}`, children: [
          "KYC: ",
          kycStatus.toUpperCase()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground", children: "✕" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-5", children: [
      actionMsg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-3 rounded-lg text-sm font-medium border ${actionMsg.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-rose-50 border-rose-200 text-rose-700"}`, children: actionMsg.text }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3", children: "Basic Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: [{
          label: "Email",
          value: partner.email
        }, {
          label: "Mobile",
          value: partner.mobile
        }, {
          label: "Partner Type",
          value: partner.userCategory
        }, {
          label: "Company",
          value: partner.companyName || kyc?.companyName || "—"
        }, {
          label: "State",
          value: partner.state || "—"
        }, {
          label: "City",
          value: partner.city || "—"
        }, {
          label: "PAN",
          value: partner.panNumber || kyc?.panNumber || "—"
        }, {
          label: "Aadhaar",
          value: partner.aadhaarNumber || kyc?.aadharNumber || "—"
        }, {
          label: "GST",
          value: kyc?.gstNumber || partner.gstNumber || "—"
        }, {
          label: "Registered On",
          value: partner.createdAt ? new Date(partner.createdAt).toLocaleDateString("en-IN") : "—"
        }, {
          label: "Account Status",
          value: partner.status || "—"
        }].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase", children: f.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mt-0.5 break-all", children: f.value })
        ] }, f.label)) })
      ] }),
      kyc && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        (kyc.bankName || kyc.bankAccountNumber) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3", children: "Bank Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: [{
            label: "Bank Name",
            value: kyc.bankName
          }, {
            label: "Account No",
            value: kyc.bankAccountNumber
          }, {
            label: "Account Holder",
            value: kyc.accountHolderName
          }, {
            label: "IFSC",
            value: kyc.ifscCode
          }].filter((f) => f.value).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase", children: f.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mt-0.5", children: f.value })
          ] }, f.label)) })
        ] }),
        (kyc.femaleReferenceName || kyc.maleReferenceName) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3", children: "References" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
            kyc.femaleReferenceName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase mb-1", children: "Female Reference" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                kyc.femaleReferenceName,
                " · ",
                kyc.femaleReferenceMobile
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: kyc.femaleReferenceRelation })
            ] }),
            kyc.maleReferenceName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase mb-1", children: "Male Reference" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                kyc.maleReferenceName,
                " · ",
                kyc.maleReferenceMobile
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: kyc.maleReferenceRelation })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3", children: [
            "Documents (",
            docs.filter((d) => d.url).length,
            "/",
            docs.length,
            " uploaded)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: docs.map((doc) => doc.url ? /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: doc.url, target: "_blank", rel: "noopener noreferrer", className: "group block rounded-xl overflow-hidden border border-border hover:border-blue-400 transition-all hover:shadow-md bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: doc.url, alt: doc.label, className: "w-full h-28 object-cover bg-muted", onError: (e) => {
              e.target.src = "";
              e.target.style.display = "none";
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: doc.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-blue-500 group-hover:underline", children: "View ↗" })
            ] })
          ] }, doc.label) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center h-[112px] gap-1 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl opacity-20", children: "📄" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-center text-muted-foreground", children: doc.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-rose-400 font-semibold", children: "Not uploaded" })
          ] }, doc.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3", children: "10 Second Video KYC" }),
          videoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("video", { src: videoUrl, controls: true, preload: "metadata", playsInline: true, className: "w-full max-h-72 rounded-xl border border-border bg-black", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("source", { src: videoUrl, type: "video/mp4" }),
              "Your browser does not support video playback."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: videoUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1.5 text-xs text-blue-600 hover:underline font-medium", children: "🎥 Open video in new tab (if not playing above)" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center h-24 gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl opacity-20", children: "🎥" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-rose-400 font-semibold", children: "Video not uploaded" })
          ] })
        ] }),
        kyc.adminComments && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-50 border border-amber-200 rounded-lg p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-amber-700 uppercase mb-1", children: "Admin Comments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-800", children: kyc.adminComments })
        ] })
      ] }),
      !kyc && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-6 text-muted-foreground text-sm bg-muted/30 rounded-xl", children: "Partner has not submitted KYC yet." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-t border-border flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => doAction(`partners/${partner._id}/toggle-status`, {}, () => onToggleStatus(partner._id)), disabled: actionLoading, className: `px-4 py-2 rounded-lg text-sm font-medium border transition-all ${partner.status === "active" ? "border-orange-300 text-orange-700 bg-orange-50 hover:bg-orange-100" : "border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100"}`, children: partner.status === "active" ? "⏸ Deactivate Account" : "▶ Activate Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: showRejectInput ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: rejectReason, onChange: (e) => setRejectReason(e.target.value), placeholder: "Rejection reason (optional)", className: "border border-border rounded-lg px-3 py-2 text-sm bg-background min-w-[220px]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => doAction(`partners/${partner._id}/kyc-reject`, {
          adminComments: rejectReason || "Rejected by admin"
        }, () => {
          onReject(partner._id);
          setShowRejectInput(false);
        }), disabled: actionLoading, className: "px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-all disabled:opacity-50", children: actionLoading ? "..." : "Confirm Reject" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowRejectInput(false), className: "px-3 py-2 bg-muted rounded-lg text-sm", children: "Cancel" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowRejectInput(true), className: "px-4 py-2 bg-rose-50 border border-rose-300 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-100 transition-all", children: "✕ Reject KYC" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => doAction(`partners/${partner._id}/kyc-approve`, {
          adminComments: "Approved by admin"
        }, () => onApprove(partner._id)), disabled: actionLoading || kycStatus === "verified", className: "px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all disabled:opacity-50", children: actionLoading ? "..." : kycStatus === "verified" ? "✓ Already Approved" : "✓ Approve KYC" })
      ] }) })
    ] })
  ] }) });
}
function PartnerListPage({
  activePage,
  searchQuery,
  setActivePage
}) {
  const [partners, setPartners] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [selectedPartner, setSelectedPartner] = reactExports.useState(null);
  const API = "https://api.meradigitalpay.com/api/v1/config";
  const token = localStorage.getItem("token");
  const fetchPartners = () => {
    setLoading(true);
    fetch(`${API}/partners`, {
      headers: {
        ...token ? {
          Authorization: `Bearer ${token}`
        } : {}
      }
    }).then((r) => r.json()).then((d) => {
      if (d.success) setPartners(d.data || []);
    }).catch(console.error).finally(() => setLoading(false));
  };
  reactExports.useEffect(() => {
    fetchPartners();
  }, []);
  const filtered = partners.filter((p) => {
    const cat = (p.userCategory || "").toLowerCase();
    const matchesType = activePage === "All Partner" || activePage === "API Partner" && cat.includes("api") || activePage === "B2B Partner" && cat.includes("b2b") || activePage === "Reseller Partner" && cat.includes("reseller") || activePage === "BL Partner" && (cat.includes("white") || cat.includes("bl"));
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) || (p.userCode || "").toLowerCase().includes(q) || (p.email || "").toLowerCase().includes(q) || (p.mobile || "").includes(q);
    return matchesType && matchesSearch;
  });
  const kycStatusBadge = (status) => {
    const map = {
      verified: "bg-emerald-100 text-emerald-700",
      rejected: "bg-rose-100 text-rose-700",
      submitted: "bg-amber-100 text-amber-700",
      pending: "bg-gray-100 text-gray-500"
    };
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-semibold ${map[status] || map.pending}`, children: status.toUpperCase() });
  };
  const counts = {
    total: partners.length,
    api: partners.filter((p) => (p.userCategory || "").toLowerCase().includes("api")).length,
    b2b: partners.filter((p) => (p.userCategory || "").toLowerCase().includes("b2b")).length,
    reseller: partners.filter((p) => (p.userCategory || "").toLowerCase().includes("reseller")).length
  };
  const handleApprove = (id) => {
    setPartners((prev) => prev.map((p) => p._id === id ? {
      ...p,
      kycStatus: "verified",
      kyc: {
        ...p.kyc,
        status: "verified"
      }
    } : p));
    if (selectedPartner?._id === id) setSelectedPartner((s) => ({
      ...s,
      kycStatus: "verified"
    }));
  };
  const handleReject = (id) => {
    setPartners((prev) => prev.map((p) => p._id === id ? {
      ...p,
      kycStatus: "rejected",
      kyc: {
        ...p.kyc,
        status: "rejected"
      }
    } : p));
    if (selectedPartner?._id === id) setSelectedPartner((s) => ({
      ...s,
      kycStatus: "rejected"
    }));
  };
  const handleToggle = (id) => {
    setPartners((prev) => prev.map((p) => p._id === id ? {
      ...p,
      status: p.status === "active" ? "inactive" : "active"
    } : p));
    if (selectedPartner?._id === id) setSelectedPartner((s) => ({
      ...s,
      status: s.status === "active" ? "inactive" : "active"
    }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    selectedPartner && /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerDetailModal, { partner: selectedPartner, onClose: () => setSelectedPartner(null), onApprove: handleApprove, onReject: handleReject, onToggleStatus: handleToggle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [{
      label: "Total Partners",
      value: counts.total,
      gradient: "from-blue-500 to-indigo-600",
      icon: Users
    }, {
      label: "API Partners",
      value: counts.api,
      gradient: "from-emerald-500 to-teal-600",
      icon: Key
    }, {
      label: "B2B Partners",
      value: counts.b2b,
      gradient: "from-purple-500 to-violet-600",
      icon: Handshake
    }, {
      label: "Reseller Partners",
      value: counts.reseller,
      gradient: "from-orange-500 to-amber-600",
      icon: Layers
    }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 flex items-center justify-between hover:shadow-lg transition-all hover:-translate-y-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-1", children: s.value })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-12 w-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white shadow-md`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-6 w-6" }) })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base", children: activePage }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActivePage && setActivePage("Add Partner"), className: "px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          " Add Partner"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchPartners, className: "px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "↻ Refresh" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["User Code", "Name", "Type", "Mobile", "Email", "Account", "KYC Status", "Joined", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap", children: h }, h)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 9, className: "text-center py-12 text-muted-foreground", children: "Loading partners..." }) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 9, className: "text-center py-12 text-muted-foreground", children: "No partners found." }) }) : filtered.map((p, idx) => {
          const kycSt = p.kycStatus || p.kyc?.status || "pending";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs font-semibold text-blue-600", children: p.userCode || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-medium whitespace-nowrap", children: [
              p.firstName,
              " ",
              p.lastName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700", children: p.userCategory || "—" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: p.mobile }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: p.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-semibold ${p.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"}`, children: (p.status || "active").toUpperCase() }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: kycStatusBadge(kycSt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground whitespace-nowrap", children: p.createdAt ? new Date(p.createdAt).toLocaleDateString("en-IN") : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSelectedPartner(p), className: "px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-semibold hover:bg-blue-100 transition-all flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3 w-3" }),
              " View Details"
            ] }) })
          ] }, p._id);
        }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-t border-border text-xs text-muted-foreground", children: [
        "Showing ",
        filtered.length,
        " of ",
        partners.length,
        " partners"
      ] })
    ] })
  ] });
}
function AddPartnerPage() {
  const [packages, setPackages] = reactExports.useState([]);
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = reactExports.useState(false);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  reactExports.useEffect(() => {
    fetch("https://api.meradigitalpay.com/api/v1/packages").then((res) => res.json()).then((data) => {
      if (data.success && data.data) setPackages(data.data);
    }).catch((err) => console.error("Failed to fetch packages:", err));
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    const formData = new FormData(e.target);
    const password = formData.get("Password");
    const confirmPassword = formData.get("ConfirmPassword");
    if (password !== confirmPassword) {
      setResult({
        type: "error",
        message: "Passwords do not match."
      });
      return;
    }
    if (password.length < 8) {
      setResult({
        type: "error",
        message: "Password must be at least 8 characters."
      });
      return;
    }
    const payload = {
      firstName: formData.get("FirstName") || "",
      lastName: formData.get("LastName") || "",
      partnerType: formData.get("PartnerType"),
      mobile: formData.get("MobileNumber"),
      email: formData.get("EmailAddress"),
      password,
      companyName: formData.get("CompanyName"),
      panNumber: formData.get("PANNumber")?.toUpperCase(),
      aadhaarNumber: formData.get("AadhaarNumber"),
      gstNumber: formData.get("GSTNumber")?.toUpperCase() || "",
      state: formData.get("State"),
      city: formData.get("City"),
      address: formData.get("Address"),
      packageId: formData.get("packageId") || null
    };
    const token = localStorage.getItem("token");
    setSubmitting(true);
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/config/partners", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...token ? {
            Authorization: `Bearer ${token}`
          } : {}
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResult({
          type: "success",
          message: `✅ Partner registered! User Code: ${data.data?.userCode}.
📧 Email: ${data.data?.email}
📱 Mobile: ${data.data?.mobile}`
        });
        e.target.reset();
      } else {
        setResult({
          type: "error",
          message: data.message || "An unknown error occurred."
        });
      }
    } catch (err) {
      setResult({
        type: "error",
        message: "Failed to connect to server: " + (err.message || "Network Error")
      });
    } finally {
      setSubmitting(false);
    }
  };
  const cls = "w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all";
  const lbl = (text, req = true, hint = "") => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs font-semibold text-muted-foreground", children: [
      text,
      " ",
      req ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-rose-500", children: "*" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "(Optional)" })
    ] }),
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/60", children: hint })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-1 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-5 w-5 text-blue-500" }),
      " Add New Partner"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-6", children: "Partner will get login access to the Partner Panel. All fields required except GST." }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mb-5 p-4 rounded-lg border whitespace-pre-line text-sm font-medium ${result.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-300" : "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-300"}`, children: result.message }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("First Name", true, "Only letters"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "FirstName", required: true, placeholder: "e.g. Ramesh", className: cls, onKeyPress: (e) => {
            if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
          }, onInput: (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Last Name", true, "Only letters"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "LastName", required: true, placeholder: "e.g. Kumar", className: cls, onKeyPress: (e) => {
            if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
          }, onInput: (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Partner Type", true),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "PartnerType", required: true, className: cls, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "B2b partner", children: "B2B Partner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Api partner", children: "API Partner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Reseller partner", children: "Reseller Partner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "White label", children: "White Label" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Mobile Number", true, "10 digits, starts with 6-9"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "MobileNumber", required: true, type: "tel", placeholder: "e.g. 9876543210", className: cls, maxLength: 10, inputMode: "numeric", onKeyPress: (e) => {
            if (!/[0-9]/.test(e.key)) e.preventDefault();
          }, onInput: (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
          }, pattern: "[6-9][0-9]{9}" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Email Address", true, "Valid email required for login"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "EmailAddress", required: true, type: "email", placeholder: "e.g. partner@company.com", className: cls })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Company Name", true),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "CompanyName", required: true, placeholder: "e.g. Ramesh Enterprises Pvt Ltd", className: cls })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("PAN Number", true, "Format: ABCDE1234F"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "PANNumber", required: true, placeholder: "e.g. ABCDE1234F", className: `${cls} uppercase`, maxLength: 10, onInput: (e) => {
            let v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (v.length > 5) v = v.slice(0, 5).replace(/[^A-Z]/g, "") + v.slice(5);
            e.target.value = v.slice(0, 10);
          }, pattern: "[A-Z]{5}[0-9]{4}[A-Z]{1}" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Aadhaar Number", true, "12 digits only"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "AadhaarNumber", required: true, placeholder: "e.g. 123456789012", className: cls, maxLength: 12, inputMode: "numeric", onKeyPress: (e) => {
            if (!/[0-9]/.test(e.key)) e.preventDefault();
          }, onInput: (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 12);
          }, pattern: "[0-9]{12}" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("GST Number", false, "Format: 22AAAAA0000A1Z5"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "GSTNumber", placeholder: "e.g. 22AAAAA0000A1Z5", className: `${cls} uppercase`, maxLength: 15, onInput: (e) => {
            e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15);
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("State", true),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "State", required: true, className: cls, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select State" }),
            ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu & Kashmir", "Ladakh"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("City", true, "Letters only"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "City", required: true, placeholder: "e.g. Mumbai", className: cls, onKeyPress: (e) => {
            if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
          }, onInput: (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Password", true, "Minimum 8 characters"),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "Password", required: true, type: showPassword ? "text" : "password", placeholder: "Create a strong password", className: `${cls} pr-10`, minLength: 8 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPassword((v) => !v), className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground", children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          lbl("Confirm Password", true, "Must match password above"),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "ConfirmPassword", required: true, type: showConfirmPassword ? "text" : "password", placeholder: "Re-enter password", className: `${cls} pr-10`, minLength: 8 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowConfirmPassword((v) => !v), className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground", children: showConfirmPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 space-y-1.5", children: [
          lbl("Full Address", true),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "Address", required: true, placeholder: "e.g. 123, MG Road, Andheri West, Mumbai - 400058", className: cls })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 space-y-1.5", children: [
          lbl("Package", false),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "packageId", className: cls, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "No Package (select later)" }),
            packages.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: p._id, children: [
              p.name,
              " — ₹",
              p.price
            ] }, p._id))
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: submitting, className: "px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2", children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" }),
          " Registering..."
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
          " Register Partner"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "reset", onClick: () => setResult(null), className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset Form" })
      ] })
    ] })
  ] });
}
function AdhikariPage() {
  const [adhikaris, setAdhikaris] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("https://api.meradigitalpay.com/api/v1/config/users", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((res) => res.json()).then((data) => {
      const users = data?.data?.users || data?.data || [];
      const mapped = (Array.isArray(users) ? users : []).filter((u) => {
        const cat = (u.userCategory || "").trim();
        const role = (u.role || "").toLowerCase();
        if (role === "admin") return false;
        if (cat.toLowerCase().includes("partner")) return false;
        if (cat.toLowerCase().includes("white label")) return false;
        return cat === "Retailer" || cat === "Distributor" || cat === "Franchise" || cat === "District franchise" || cat === "Customer" || cat.toLowerCase().includes("adhikari") || cat.toLowerCase().includes("merchant") || cat === "" && role === "user";
      }).map((u) => ({
        id: u.userCode || (u._id || "").substring(0, 8).toUpperCase(),
        name: `${u.firstName || ""} ${u.lastName || ""}`.trim() || "Unknown",
        mobile: u.mobile || "N/A",
        district: u.city || "N/A",
        state: u.state || "N/A",
        status: u.status || "Active",
        category: u.userCategory || "Customer",
        joined: u.createdAt ? new Date(u.createdAt).toISOString().split("T")[0] : "N/A"
      }));
      setAdhikaris(mapped);
    }).catch((err) => console.error("Failed to fetch adhikaris:", err)).finally(() => setLoading(false));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base", children: "All Adhikari / Users" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold", children: [
        adhikaris.length,
        " Total"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID / Code", "Name", "Category", "Mobile", "District", "State", "Status", "Joined"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-4 py-8 text-center text-muted-foreground", children: "Loading..." }) }) : adhikaris.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-4 py-8 text-center text-muted-foreground", children: "No Adhikaris / Users found" }) }) : adhikaris.map((a, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: a.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: a.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded text-xs font-semibold bg-muted", children: a.category }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: a.mobile }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: a.district }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: a.state }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: a.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: a.joined })
      ] }, a.id + idx)) })
    ] }) }) })
  ] });
}
function KYCPage({
  activePage
}) {
  const filtered = activePage === "Pending AEPS KYC" ? kycTableData.filter((k) => k.status === "Pending") : activePage === "Approve AEPS KYC" ? kycTableData.filter((k) => k.status === "Approved") : activePage === "Reject AEPS KYC" ? kycTableData.filter((k) => k.status === "Rejected") : kycTableData;
  const statusIcon = activePage.includes("Pending") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-amber-500" }) : activePage.includes("Approve") ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-emerald-500" }) : activePage.includes("Reject") ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-rose-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-5 w-5 text-gray-500" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex items-center gap-3", children: [
      statusIcon,
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base", children: activePage }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted px-3 py-1 rounded-full font-semibold ml-auto", children: [
        filtered.length,
        " Records"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["KYC ID", "Partner Name", "Aadhaar", "Status", "Date", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((k, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: k.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: k.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: k.aadhaar }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: k.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: k.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: CircleCheck, color: "green" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: CircleX, color: "red" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: FileText, color: "blue" })
        ] }) })
      ] }, k.id)) })
    ] }) }) })
  ] });
}
function ServicePage({
  activePage
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Saved successfully!");
    if (e.target && e.target.reset) e.target.reset();
  };
  if (activePage === "Add Service") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5 text-emerald-500" }),
        " Add New Service"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Service Name", placeholder: "Enter service name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Service Category", type: "select", options: ["Recharge", "Banking", "Bill Payment", "Government", "Travel", "Insurance"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Provider", placeholder: "Enter provider name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Type", type: "select", options: ["Percentage", "Flat Rate", "Per Transaction"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Value", placeholder: "Enter commission value" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Status", type: "select", options: ["Active", "Inactive"] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Add Service" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "reset", className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-5 w-5 text-emerald-500" }),
        " ",
        activePage
      ] }),
      activePage === "All Service" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add Service"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Service Name", "Category", "Provider", "Status", "Commission"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: serviceTableData.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: s.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: s.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-semibold", children: s.category }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: s.provider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: s.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-xs", children: s.commission })
      ] }, s.id)) })
    ] }) }) })
  ] });
}
function FundManagePage({
  activePage
}) {
  if (activePage === "Partner Amount Lock" || activePage === "Partner Amount Release") {
    const isLock = activePage === "Partner Amount Lock";
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        isLock ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-5 w-5 text-amber-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { className: "h-5 w-5 text-emerald-500" }),
        activePage
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Partner ID", placeholder: "Enter partner ID or search" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Partner Name", placeholder: "Auto-populated" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Amount", placeholder: "Enter amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Remark", placeholder: "Enter remark" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `px-6 py-2.5 bg-gradient-to-r ${isLock ? "from-amber-500 to-orange-600" : "from-emerald-500 to-green-600"} text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5`, children: isLock ? "Lock Amount" : "Release Amount" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Recent Transactions", data: walletData, columns: ["Txn ID", "Partner", "Type", "Amount", "Status"], renderRow: (t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border hover:bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs font-mono", children: t.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: t.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: t.type }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-bold", children: [
          "₹",
          t.amount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: t.status || "Success" }) })
      ] }, idx) }) })
    ] });
  }
  if (activePage === "Partner Amount Wallet Maintain") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-5 w-5 text-purple-500" }),
        " Partner Amount Wallet Maintain"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Partner ID", placeholder: "Enter partner ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Action", type: "select", options: ["Credit", "Debit"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Amount", placeholder: "Enter amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Remark", placeholder: "Enter remark" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Submit" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Recent Transactions", data: walletData, columns: ["Txn ID", "Partner", "Type", "Amount", "Status"], renderRow: (t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border hover:bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs font-mono", children: t.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: t.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: t.type }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-bold", children: [
          "₹",
          t.amount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: t.status || "Success" }) })
      ] }, idx) }) })
    ] });
  }
  const isCredit = activePage.includes("Credit");
  const filteredWallet = walletData.filter((w) => isCredit ? w.type === "Credit" : w.type === "Debit");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex items-center gap-3", children: [
      isCredit ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowDown, { className: "h-5 w-5 text-emerald-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowUp, { className: "h-5 w-5 text-rose-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base", children: activePage }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted px-3 py-1 rounded-full font-semibold ml-auto", children: [
        filteredWallet.length,
        " Records"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Partner", "Type", "Amount", "Balance", "Remark", "Date"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredWallet.map((w, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: w.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: w.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-semibold ${w.type === "Credit" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`, children: w.type }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: w.amount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: w.balance }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: w.remark }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: w.date })
      ] }, w.id)) })
    ] }) }) })
  ] });
}
function FundRequestPage({
  activePage
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: activePage, icon: Send, data: fundRequestData, services: ["API", "B2B", "Reseller"], columns: ["ID", "Partner", "Type", "Amount", "Date", "Status", "Actions"], renderRow: (f, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: f.id }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-semibold text-foreground", children: f.partner }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-800", children: f.type || "Request" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
      "₹",
      f.amount
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-xs text-muted-foreground", children: f.date }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: f.status }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-emerald-500 hover:bg-emerald-50 p-1.5 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-rose-500 hover:bg-rose-50 p-1.5 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }) })
    ] }) })
  ] }, f.id) });
}
function PayoutRequestPage({
  activePage
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: activePage, icon: Banknote, data: payoutData, services: ["API", "B2B", "Reseller", "IMPS", "NEFT"], columns: ["ID", "Partner", "Type", "Amount", "Bank", "Status", "Actions"], renderRow: (p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: p.id }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-semibold text-foreground", children: p.partner }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-md text-xs font-semibold bg-purple-100 text-purple-800", children: p.type || "Payout" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
      "₹",
      p.amount
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-sm", children: p.bank }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: p.status }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-blue-500 hover:bg-blue-50 p-1.5 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }) }) })
  ] }, p.id) });
}
function BBPSRequestPage({
  activePage
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: activePage, icon: Receipt, data: bbpsData, services: ["API", "Reseller", "Electricity", "Water", "Gas"], columns: ["ID", "Partner", "Type", "Biller", "Amount", "Status", "Actions"], renderRow: (b, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: b.id }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-semibold text-foreground", children: b.partner }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-md text-xs font-semibold bg-blue-100 text-blue-800", children: b.type }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-sm", children: b.biller }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
      "₹",
      b.amount
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: b.status }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-blue-500 hover:bg-blue-50 p-1.5 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }) }) })
  ] }, b.id) });
}
function BankingPage({
  activePage
}) {
  if (activePage === "Banking Link Update") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-5 w-5 text-blue-500" }),
        " Banking Link Update"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Service Name", type: "select", options: ["Account Opening", "Credit Card", "Personal Loan", "Business Loan", "Bank BC", "M ATM"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Bank Name", type: "select", options: ["HDFC Bank", "SBI", "ICICI Bank", "Axis Bank", "Kotak Bank", "IDFC FIRST"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Application Link", placeholder: "https://" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Type", type: "select", options: ["Flat", "Percentage"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Value", placeholder: "Enter value" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Status", type: "select", options: ["Active", "Inactive"] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Update Link" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5 text-indigo-500" }),
        " ",
        activePage
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          " Add New"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Export" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Name", "Mobile", "Product", "Bank", "Amount", "Status", "Date", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bankingData.map((b, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: b.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: b.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: b.mobile }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full text-xs font-semibold", children: b.product }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: b.bank }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: b.amount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: b.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: b.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: FileText, color: "blue" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Settings, color: "gray" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Trash2, color: "red" })
        ] }) })
      ] }, b.id)) })
    ] }) }) })
  ] });
}
function BillingPage({
  activePage
}) {
  const colorMap = {
    "Recharge Billing": "from-blue-500 to-indigo-600",
    "TDS Billing": "from-amber-500 to-orange-600",
    "GST Billing": "from-emerald-500 to-teal-600"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "h-5 w-5 text-blue-500" }),
        " ",
        activePage
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `px-4 py-2 bg-gradient-to-r ${colorMap[activePage]} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }),
          " Download PDF"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Export CSV" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [{
      label: "Total Transactions",
      value: activePage === "Recharge Billing" ? "1,240" : activePage === "TDS Billing" ? "87" : "43"
    }, {
      label: "Total Amount",
      value: "₹2,45,890"
    }, {
      label: activePage === "TDS Billing" ? "Total TDS" : activePage === "GST Billing" ? "Total GST" : "Total Commission",
      value: "₹7,376"
    }, {
      label: "Net Payable",
      value: "₹2,31,138"
    }].map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 flex items-center gap-3 hover:shadow-md transition-shadow", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-10 w-10 rounded-lg bg-gradient-to-br ${["from-blue-500 to-indigo-600", "from-emerald-500 to-teal-600", "from-orange-500 to-amber-600", "from-purple-500 to-violet-600"][i]} flex items-center justify-center text-white flex-shrink-0`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: c.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", children: c.value })
      ] })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Partner", "Service", "TXN ID", "Amount", ...activePage === "Recharge Billing" ? ["Commission", "TDS", "GST", "Net"] : activePage === "TDS Billing" ? ["TDS (10%)"] : ["GST (18%)"], "Date"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: billingData.map((b, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: b.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: b.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: b.service }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: b.txn }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: b.amount }),
        activePage === "Recharge Billing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-emerald-600 font-semibold", children: b.commission }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-amber-600 font-semibold", children: b.tds }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-blue-600 font-semibold", children: b.gst }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-bold", children: b.net })
        ] }),
        activePage === "TDS Billing" && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-amber-600 font-semibold", children: b.tds }),
        activePage === "GST Billing" && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-blue-600 font-semibold", children: b.gst }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: b.date })
      ] }, b.id)) })
    ] }) }) })
  ] });
}
function SettingsReportsPage({
  activePage
}) {
  if (activePage === "Transaction History") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5 text-blue-500" }),
          " Transaction History"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Filter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Export" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["TXN ID", "Partner", "Service", "Amount", "Commission", "Status", "Date"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: txnHistoryData.map((t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: t.id }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: t.partner }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: t.service }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold", children: t.amount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-emerald-600 font-semibold", children: t.commission }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: t.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: t.date })
          ] }, t.id)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Showing 6 of 9,821 entries" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `px-3 py-1.5 rounded-md ${n === 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"} transition-colors`, children: n }, n)) })
        ] })
      ] })
    ] });
  }
  if (activePage === "Commission" || activePage === "Commission Set") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "h-5 w-5 text-emerald-500" }),
        " ",
        activePage
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Partner Type", type: "select", options: ["All Partners", "API Partner", "B2B Partner", "Reseller Partner", "BL Partner"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Service", type: "select", options: ["Mobile Recharge", "DTH Recharge", "AEPS", "BBPS", "Money Transfer", "PAN Card", "Bus Booking", "Flight Booking"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Type", type: "select", options: ["Percentage (%)", "Flat Amount (₹)", "Per Transaction (₹)"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Commission Value", placeholder: "Enter value" }),
        activePage === "Commission Set" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Effective From", placeholder: "YYYY-MM-DD" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Effective To", placeholder: "YYYY-MM-DD" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Remark", placeholder: "Optional remark" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: activePage === "Commission Set" ? "Set Commission" : "Save Commission" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
      ] })
    ] });
  }
  if (activePage === "Website Setting") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-5 w-5 text-blue-500" }),
        " Website Setting"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Company Name", placeholder: "Enter company name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Support Email", placeholder: "support@company.com" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Support Mobile", placeholder: "+91 XXXXXXXXXX" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Website URL", placeholder: "https://" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "WhatsApp Number", placeholder: "+91 XXXXXXXXXX" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "GST Number", placeholder: "Enter GST number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Company Address", placeholder: "Enter full address" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-semibold text-muted-foreground mb-1.5", children: "Company Logo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-ring transition-colors cursor-pointer bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-medium", children: "Click or drag to upload logo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: "PNG, JPG up to 2MB" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Save Settings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
      ] })
    ] });
  }
  if (activePage === "Complain All") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-5 w-5 text-rose-500" }),
          " Complain All"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-rose-100 text-rose-800 px-3 py-1 rounded-full font-semibold", children: [
          complainData.length,
          " Complaints"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Partner", "Subject", "Type", "Priority", "Status", "Date", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: complainData.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: c.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: c.partner }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs max-w-[180px] truncate", children: c.subject }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-semibold", children: c.type }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-semibold ${c.priority === "Critical" ? "bg-red-100 text-red-800" : c.priority === "High" ? "bg-rose-100 text-rose-800" : c.priority === "Medium" ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-800"}`, children: c.priority }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded-full text-xs font-semibold ${c.status === "Open" ? "bg-rose-100 text-rose-800" : c.status === "In Progress" ? "bg-amber-100 text-amber-800" : c.status === "Resolved" ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-800"}`, children: c.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: c.date }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: CircleCheck, color: "green" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: MessageSquare, color: "blue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Trash2, color: "red" })
          ] }) })
        ] }, c.id)) })
      ] }) }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border p-12 text-center text-muted-foreground", children: "Select a report or setting from the sidebar." });
}
function ManageStaffPage({
  activePage
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Saved successfully!");
    if (e.target && e.target.reset) e.target.reset();
  };
  if (activePage === "Add Staff") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserCog, { className: "h-5 w-5 text-purple-500" }),
        " Add New Staff"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Full Name", placeholder: "Enter staff name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Role", type: "select", options: ["Support Executive", "Accounts Manager", "KYC Verifier", "Sales Manager", "IT Admin", "Operations Manager"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Email Address", placeholder: "Enter email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Mobile Number", placeholder: "Enter mobile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Username", placeholder: "Enter login username" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Password", placeholder: "Enter password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Access Level", type: "select", options: ["Full Access", "Read Only", "Limited Access"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Status", type: "select", options: ["Active", "Inactive"] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "px-6 py-2.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Add Staff" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "reset", className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
        ] })
      ] })
    ] });
  }
  if (activePage === "Staff Permissions") {
    const permissions = ["Partner Management", "Service Management", "Fund Management", "Payout Management", "BBPS Management", "Banking Management", "Billing & Reports", "Settings", "Staff Management"];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-emerald-500" }),
        " Staff Permissions"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Select Staff Member", type: "select", options: staffData.map((s) => `${s.name} (${s.role})`) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5", children: permissions.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 bg-muted hover:bg-secondary rounded-lg px-4 py-3 cursor-pointer transition-colors group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-4 w-4 rounded border-border accent-primary", defaultChecked: Math.random() > 0.3 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium group-hover:text-foreground", children: p })
        ] }, p)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Update Permissions" }) })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserCog, { className: "h-5 w-5 text-purple-500" }),
        " All Staff"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "px-4 py-2 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add Staff"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [{
      label: "Total Staff",
      value: "12",
      g: "from-purple-500 to-violet-600"
    }, {
      label: "Active",
      value: "10",
      g: "from-emerald-500 to-teal-600"
    }, {
      label: "Inactive",
      value: "2",
      g: "from-rose-500 to-red-600"
    }, {
      label: "Roles",
      value: "6",
      g: "from-blue-500 to-indigo-600"
    }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 flex items-center gap-3 hover:shadow-md transition-shadow", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-10 w-10 rounded-lg bg-gradient-to-br ${c.g} flex items-center justify-center text-white flex-shrink-0`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: c.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg", children: c.value })
      ] })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Name", "Role", "Email", "Mobile", "Status", "Joined", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: staffData.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: s.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: s.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-semibold", children: s.role }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: s.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: s.mobile }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: s.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: s.joined }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Settings, color: "gray" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Key, color: "blue" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Trash2, color: "red" })
        ] }) })
      ] }, s.id)) })
    ] }) }) })
  ] });
}
function StatusBadge({
  status
}) {
  const styles = status === "Active" || status === "Approved" || status === "Success" ? "bg-emerald-100 text-emerald-800" : status === "Pending" || status === "Submitted" ? "bg-amber-100 text-amber-800" : status === "Rejected" || status === "Inactive" || status === "Failed" ? "bg-rose-100 text-rose-800" : "bg-gray-100 text-gray-800";
  const icon = status === "Active" || status === "Approved" || status === "Success" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }) : status === "Pending" || status === "Submitted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${styles}`, children: [
    icon,
    " ",
    status
  ] });
}
function ActionBtn({
  icon: Icon,
  color
}) {
  const colorMap = {
    blue: "hover:bg-blue-100 hover:text-blue-700",
    red: "hover:bg-rose-100 hover:text-rose-700",
    green: "hover:bg-emerald-100 hover:text-emerald-700",
    gray: "hover:bg-gray-100 hover:text-gray-700"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `h-7 w-7 rounded-md flex items-center justify-center text-muted-foreground transition-colors ${colorMap[color] || ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }) });
}
function FormField({
  label,
  placeholder,
  type = "text",
  options,
  name
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-semibold text-muted-foreground mb-1.5", children: label }),
    type === "select" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: name || label.replace(/\s+/g, ""), className: "w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: "", children: [
        "Select ",
        label
      ] }),
      options?.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, name: name || label.replace(/\s+/g, ""), placeholder, className: "w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground/50" })
  ] });
}
function ApiKeysPage() {
  const [keys, setKeys] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [copiedPub, setCopiedPub] = reactExports.useState(false);
  const [copiedSec, setCopiedSec] = reactExports.useState(false);
  const fetchKeys = async () => {
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/api-keys");
      const data = await res.json();
      if (data.status === "success" && data.data) {
        setKeys(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };
  reactExports.useEffect(() => {
    fetchKeys();
  }, []);
  const handleRegenerate = async () => {
    if (!confirm("Are you sure you want to regenerate your keys? Old keys will immediately stop working!")) return;
    setLoading(true);
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/api-keys/regenerate", {
        method: "POST"
      });
      const data = await res.json();
      if (data.status === "success" && data.data) {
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
  const copyKey = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === "pub") {
      setCopiedPub(true);
      setTimeout(() => setCopiedPub(false), 2e3);
    } else {
      setCopiedSec(true);
      setTimeout(() => setCopiedSec(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "h-5 w-5 text-indigo-500" }),
      " API Panel Keys"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted p-4 rounded-lg border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm mb-2", children: "Live Public Key" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", readOnly: true, value: keys?.publicKey || "Loading...", className: "w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono text-muted-foreground outline-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => copyKey(keys?.publicKey || "", "pub"), className: "px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 w-24", children: copiedPub ? "Copied!" : "Copy" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted p-4 rounded-lg border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm mb-2", children: "Live Secret Key" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", readOnly: true, value: keys?.secretKey || "Loading...", className: "w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono text-muted-foreground outline-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => copyKey(keys?.secretKey || "", "sec"), className: "px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 w-24", children: copiedSec ? "Copied!" : "Copy" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleRegenerate, disabled: loading, className: "text-sm text-indigo-600 font-semibold hover:underline disabled:opacity-50", children: loading ? "Rolling Keys..." : "Roll / Regenerate Keys" })
    ] })
  ] });
}
function IpWhitelistingPage() {
  const [ips, setIps] = reactExports.useState([]);
  const [newIp, setNewIp] = reactExports.useState("");
  const fetchIps = async () => {
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/api-keys");
      const data = await res.json();
      if (data.status === "success" && data.data) {
        setIps(data.data.whitelistedIps || []);
      }
    } catch (err) {
      console.error(err);
    }
  };
  reactExports.useEffect(() => {
    fetchIps();
  }, []);
  const handleAdd = async () => {
    if (!newIp) return;
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/api-keys/whitelist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ip: newIp
        })
      });
      const data = await res.json();
      if (data.status === "success") {
        setIps(data.data.whitelistedIps);
        setNewIp("");
      } else alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };
  const handleRemove = async (ip) => {
    if (!confirm("Remove IP?")) return;
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/api-keys/whitelist", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ip
        })
      });
      const data = await res.json();
      if (data.status === "success") {
        setIps(data.data.whitelistedIps);
      } else alert(data.message);
    } catch (err) {
      console.error(err);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-green-500" }),
      " IP Whitelisting"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Enter IP Address (e.g., 203.0.113.1)", value: newIp, onChange: (e) => setNewIp(e.target.value), className: "flex-1 bg-muted border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleAdd, className: "px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700", children: "Add IP" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto border border-border rounded-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "IP Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Action" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        ips.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 2, className: "px-4 py-3 text-center text-muted-foreground", children: "No IPs whitelisted. Open to all (not recommended)." }) }),
        ips.map((ip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-sm", children: ip }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleRemove(ip), className: "text-red-500 hover:text-red-700 font-medium text-xs", children: "Remove" }) })
        ] }, ip))
      ] })
    ] }) })
  ] });
}
function ApiDocsPage() {
  const [activeCategory, setActiveCategory] = reactExports.useState("AEPS");
  const categories = ["AEPS", "BBPS", "DMT", "Recharge", "Partners & Packages"];
  const endpoints = {
    AEPS: [{
      method: "POST",
      name: "Cash Withdrawal",
      path: "https://api.meradigitalpay.com/api/v1/aeps/cash-withdrawal",
      desc: "Perform a cash withdrawal using Aadhaar number and biometric data.",
      body: `{
  "nationalBankIdentificationNumber": "607152",
  "aadhaarNumber": "123456789012",
  "transactionAmount": "500",
  "mobileNumber": "9876543210",
  "biometricData": "<BASE64_XML_PID_DATA>"
}`
    }, {
      method: "POST",
      name: "Balance Enquiry",
      path: "https://api.meradigitalpay.com/api/v1/aeps/balance-enquiry",
      desc: "Check the account balance linked to an Aadhaar number.",
      body: `{
  "nationalBankIdentificationNumber": "607152",
  "aadhaarNumber": "123456789012",
  "mobileNumber": "9876543210",
  "biometricData": "<BASE64_XML_PID_DATA>"
}`
    }, {
      method: "POST",
      name: "Mini Statement",
      path: "https://api.meradigitalpay.com/api/v1/aeps/mini-statement",
      desc: "Fetch the last 10 transactions of an Aadhaar linked bank account.",
      body: `{
  "nationalBankIdentificationNumber": "607152",
  "aadhaarNumber": "123456789012",
  "mobileNumber": "9876543210",
  "biometricData": "<BASE64_XML_PID_DATA>"
}`
    }, {
      method: "POST",
      name: "Aadhaar Pay",
      path: "https://api.meradigitalpay.com/api/v1/aeps/aadhaar-pay",
      desc: "Withdraw cash securely using Aadhaar Pay beyond normal AEPS limits.",
      body: `{
  "nationalBankIdentificationNumber": "607152",
  "aadhaarNumber": "123456789012",
  "transactionAmount": "5000",
  "mobileNumber": "9876543210",
  "biometricData": "<BASE64_XML_PID_DATA>"
}`
    }],
    BBPS: [{
      method: "POST",
      name: "Fetch Bill",
      path: "https://api.meradigitalpay.com/api/v1/bbps/viewbill",
      desc: "Fetch the current outstanding bill amount for a customer.",
      body: `{
  "billerId": "MSEB00000MAH",
  "customerParams": [
    { "name": "Consumer Number", "value": "123456789" }
  ]
}`
    }, {
      method: "POST",
      name: "Pay Bill",
      path: "https://api.meradigitalpay.com/api/v1/bbps/paybill",
      desc: "Pay a utility bill (Electricity, Water, DTH, etc.) through the Bharat Bill Payment System.",
      body: `{
  "billerId": "MSEB00000MAH",
  "customerParams": [
    { "name": "Consumer Number", "value": "123456789" }
  ],
  "amount": "1500"
}`
    }],
    DMT: [{
      method: "POST",
      name: "Remitter Login / Details",
      path: "https://api.meradigitalpay.com/api/v1/dmt/login-remitter",
      desc: "Login a remitter or check if the sender exists by their mobile number.",
      body: `{
  "remitterMobile": "9876543210"
}`
    }, {
      method: "POST",
      name: "Add Beneficiary",
      path: "https://api.meradigitalpay.com/api/v1/dmt/add-bene",
      desc: "Register a new beneficiary account to the sender's mobile number.",
      body: `{
  "remitterMobile": "9876543210",
  "beneficiaryName": "Jane Doe",
  "accountNumber": "98765432100",
  "ifsc": "HDFC0001234"
}`
    }, {
      method: "POST",
      name: "Do Transaction",
      path: "https://api.meradigitalpay.com/api/v1/dmt/do-transaction",
      desc: "Initiate a Domestic Money Transfer to a beneficiary bank account.",
      body: `{
  "remitterMobile": "9876543210",
  "beneficiaryId": "BEN123456",
  "amount": "2000",
  "channel": "IMPS"
}`
    }],
    Recharge: [{
      method: "POST",
      name: "Fetch Plans",
      path: "https://api.meradigitalpay.com/api/v1/recharge/plans",
      desc: "Fetch available prepaid recharge plans for an operator and circle.",
      body: `{
  "operatorCode": "AT",
  "circleCode": "1"
}`
    }, {
      method: "POST",
      name: "Process Recharge",
      path: "https://api.meradigitalpay.com/api/v1/recharge/process",
      desc: "Perform a mobile or DTH recharge.",
      body: `{
  "mobileNumber": "9876543210",
  "operatorCode": "AT",
  "amount": "299",
  "referenceId": "UNIQUE_REQ_123"
}`
    }],
    "Partners & Packages": [{
      method: "POST",
      name: "Create Partner",
      path: "https://api.meradigitalpay.com/api/v1/admin/partners",
      desc: "Creates a new partner and assigns a package.",
      body: `{
  "firstName": "John",
  "lastName": "Doe",
  "mobile": "9876543210",
  "email": "john@example.com",
  "packageId": "60d5ecb7...",
  "userCategory": "Api partner"
}`
    }, {
      method: "GET",
      name: "Fetch Packages",
      path: "https://api.meradigitalpay.com/api/v1/packages",
      desc: "Retrieves the list of all available service packages.",
      body: null
    }]
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5 text-blue-500" }),
        " API Developer Guide"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Welcome to the Mera Digital Pay API documentation. Integrate AEPS, BBPS, DMT, and other services seamlessly using your API Panel Keys." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-blue-50 text-blue-800 p-4 rounded-lg border border-blue-200", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm mb-1", children: "Authentication Header" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-2 opacity-80", children: "All API requests must include your Secret Key in the Authorization header." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs bg-white px-2 py-1 rounded shadow-sm border border-blue-100 font-mono", children: "Authorization: Bearer YOUR_SECRET_KEY" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full md:w-64 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden sticky top-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm", children: "Categories" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActiveCategory(cat), className: `w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat ? "bg-indigo-50 text-indigo-700" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`, children: cat }, cat)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold border-b border-border pb-3 mb-4", children: [
          activeCategory,
          " APIs"
        ] }),
        endpoints[activeCategory].map((ep, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-muted/30 px-6 py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-base flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 rounded text-xs font-bold tracking-wider ${ep.method === "GET" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`, children: ep.method }),
              ep.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mt-2 text-muted-foreground", children: ep.path })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: ep.desc }),
            ep.body && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm mb-2", children: "Request Body" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1e1e1e] text-[#d4d4d4] p-4 rounded-lg font-mono text-xs overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { children: ep.body }) })
            ] })
          ] })
        ] }, idx))
      ] })
    ] })
  ] });
}
function PackageManagePage({
  activePage
}) {
  const [packages, setPackages] = reactExports.useState([]);
  reactExports.useEffect(() => {
    fetch("https://api.meradigitalpay.com/api/v1/packages").then((res) => res.json()).then((data) => {
      if (data.success && data.data) {
        setPackages(data.data);
      }
    }).catch((err) => console.error("Failed to fetch packages:", err));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border p-4 flex flex-wrap items-center justify-between gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-base flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-emerald-500" }),
      " ",
      activePage
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border overflow-hidden mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: ["ID", "Package Name", "Description", "Price", "Services", "Status", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        packages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "text-center py-4 text-muted-foreground", children: "No packages found." }) }),
        packages.map((pkg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: pkg._id.substring(0, 6).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: pkg.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: pkg.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold", children: [
            "₹",
            pkg.price
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-xs", children: [
            pkg.services?.length || 0,
            " services"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${pkg.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: pkg.isActive ? "Active" : "Inactive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Settings, color: "gray" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActionBtn, { icon: Trash2, color: "red" })
          ] }) })
        ] }, pkg._id))
      ] })
    ] }) }) })
  ] });
}
function AddPackagePage() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      isActive: formData.get("status") === "Active"
    };
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/packages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok || data.success) {
        alert("Package added successfully!");
        e.target.reset();
      } else {
        alert("Error adding package: " + data.message);
      }
    } catch (err) {
      alert("Failed to add package: " + err.message);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-bold mb-6 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-5 w-5 text-emerald-500" }),
      " Add New Package"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Package Name", placeholder: "Enter package name", name: "name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Price", placeholder: "Enter price", type: "number", name: "price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Description", placeholder: "Enter description", name: "description" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "Status", type: "select", options: ["Active", "Inactive"], name: "status" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5", children: "Add Package" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "reset", className: "px-6 py-2.5 bg-muted rounded-lg text-sm font-medium hover:bg-secondary transition-colors", children: "Reset" })
      ] })
    ] })
  ] });
}
export {
  UnifiedPanel as component
};

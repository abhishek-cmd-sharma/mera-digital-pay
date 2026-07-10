import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as AdvancedTransactionTable, M as ModernStatusBadge } from "./AdvancedTransactionTable-CERpDKVq.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { U as User, L as LayoutDashboard, G as Globe, y as Smartphone, z as Tv, A as FingerprintPattern, R as Receipt, B as Banknote, D as Plane, I as Store, J as Landmark, v as UserPlus, C as ChevronDown, N as LogOut, e as ChevronLeft, f as Search, g as Bell, a as Users, O as ArrowRight, m as CircleCheck, u as Clock, o as CircleX, x as RefreshCcw, b as Send, Q as CreditCard, i as ShieldCheck, W as Wallet, F as FileText, Z as Zap, V as Calendar, h as Layers } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Legend, a as Bar, P as PieChart, b as Pie, c as Cell } from "../_libs/recharts.mjs";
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
import "../_libs/clsx.mjs";
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const icon_amazon_seller = "data:image/png;base64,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";
const icon_flipkart_seller = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAlCAYAAADfosCNAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAABElJREFUeAHtWE1sG0UU/mZ2179rO+vgxFYoSaCUtqQUyRIcSCuo1KqoRZwAcUAigh564I56gRsHDggkzggJDhwQCkgVQiBSmrQiIKJGBArGkFCqpHETJ7EdO7V3h3nbPye2Uq933VM/abS7s34738x775s3ZnCJ/Hx+AJr2Nud4HmBd8AACYkxsVEeMlDFLzwwuQAS53/e9vB1AB2CZ1jNGIjLG4QZyBdEhggSusPfsK1yAc7YfHQV7PJ8vD7giKYQwcBfgzt13CfdIeoV6CVJkMxP3H3oz4O95HYwHKei2M+5JGH3bvVc1BY892oe3To0gFAxCURQ4hcX44E2SitGb3ttlpKer1/KSGHOln/WQCmDP98SrR3DyxDGoiurInkjS1Fg8Htdj8af/rVXXPCVIIF8Iq4qpCxl0RYMY2vugHKH1IQRj79sxqcePTddqBXKtpwTrYZom3v3gtFxZ52lgW3Cu9Hu2gozL7/mgqiEostXPu1Yt4uz4JJxC1fXehGWZcAOaHud+hCMBpIcfQl9/P3wBv6THkJnJYPybKdAYQliYnsniwPATjr4vo5gJuIBcOPh8Mbzw2iH4ZQZfJ3179R4e2oXJH/5AZb1wa0JO4UonacBQKIZX3jhuEyRyzZLivh4f3MAVSVWL4uWTx205rSdXL6/UX6m4CydnolUH0r+DR/dIebGky/kmgpNnfsbFCwt2DFJcSuWAG7RPUglj8JGdm/qI4Llvf5QE/77TZuVsLLSJRKoxzsi1f83kPCVIaJMkw+59gw29q8tLUrTL8BptkGSyUPCjpy/Z8Gb+0rzUwxq83bgqK01jktwWCoehaEAwpMkmdxB5H9LD8PlV2lChR2MNdl3xKIaP7JeTYPhlIoPCWhHuwGYNw2hOkgQw1d+NofROLC+uYNe+3WgFyR0PyHb9Xo9FcPqzCRmf7cuPxcwRujZ1N8lK9rc5fPflOcR7u20pcQJKnNX8imO7W/YQZywmj7NGZIyema4nE/Hk4UXL2qBHkUhGmOYLQPUDfp9m14JPHU5LF6qbSNyp3Pr0w1GU1xvdXS5dOrV05fw7cIAt7haiuGYyIQqSnCKJWDIWC/j8o6+oUpKVjYqN8jUcffEgYkZ8k+XVKws4+/WUtBNYL5qolEnAvUmgrTHJy+ulbQ2o/Io0SZrs71ks5/J1GuldhjuWINrm+JazChG7PLfkuYjfhGOSgVDjClF8FlbbS5JWwG3Rc4DUjmjTfmG1Nl8O50dGtVjUCt1UxbS4ENmLOcxmRlHvWAoBy2yl0pG/E+YMHEImzn8VzpSClNxIKwaWWbVbO1C1MJYWz38BhyAfsVL+1wOMa50LKhqE9p5a+WO0kQcUH6JUunxVj+3JqWrgWSFolbw9e8uvCc0f/mnuz0+eo/HgEPVkWCSS6o4lhkdVVX+Sih24hDziyZ27ulDI//NSPjcxfqPbtU516s8BV9/9H8Q0YZe/FgZPAAAAAElFTkSuQmCC";
const icon_kotak_account_open = "data:image/png;base64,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";
const icon_kotak_bc_apply = "data:image/png;base64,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";
const sidebarGroups = [{
  label: "API SYSTEM",
  icon: Globe,
  items: ["API Docs"]
}, {
  label: "Recharge Channel 1",
  icon: Smartphone,
  items: ["Mobile Recharge"]
}, {
  label: "DTH Recharge",
  icon: Tv,
  items: ["DTH Recharge"]
}, {
  label: "AEPS Channel ICICI 1",
  icon: FingerprintPattern,
  items: ["AEPS Withdrawal", "Balance Enquiry", "Mini Statement", "Cash Deposit", "Aadhar Pay", "M ATM"]
}, {
  label: "BBPS Channel JIO 2",
  icon: Receipt,
  items: ["Electricity", "Prepaid Electricity", "Fastag", "Postpaid", "Broadband", "LPG", "Insurance", "Gas", "Water Bill", "Cable", "EMI Payment 1", "EMI Payment 2", "Municipal Taxes", "LIC Payment", "Credit Card Payment"]
}, {
  label: "Banking Multi Services",
  icon: Banknote,
  items: ["PPI DMT", "Payout NEFT", "Payout IMPS", "CMS Airtel"]
}, {
  label: "Travel Service",
  icon: Plane,
  items: ["IRCTC Agent", "Bas Booking", "Flight Booking"]
}, {
  label: "Seller Registration",
  icon: Store,
  items: ["Flipkart Seller", "Amazon Seller", "ONDC Seller", "Kotak BC Apply"]
}, {
  label: "Government Service",
  icon: Landmark,
  items: ["PAN Card Apply", "ITR Registration", "GST Registration", "Udyam Registration", "ISO Registration"]
}, {
  label: "Account Opening",
  icon: UserPlus,
  items: ["NSDL Account Open", "Kotak Account Open", "IDFC Account Open", "Airtel Account Open", "Tide Account Open"]
}];
const transactionStats = [{
  label: "Success Transaction",
  value: "0",
  icon: CircleCheck,
  tone: "success"
}, {
  label: "Pending Transaction",
  value: "0",
  icon: Clock,
  tone: "warning"
}, {
  label: "Failed Transaction",
  value: "0",
  icon: CircleX,
  tone: "destructive"
}, {
  label: "Refund Transaction",
  value: "0",
  icon: RefreshCcw,
  tone: "info"
}];
const walletTxnSummary = [{
  label: "AEPS CHANNEL 1",
  value: "₹0",
  icon: FingerprintPattern
}, {
  label: "AEPS CHANNEL 2",
  value: "₹0",
  icon: FingerprintPattern
}, {
  label: "PPI DMT",
  value: "₹0",
  icon: Send
}, {
  label: "BBPS",
  value: "₹0",
  icon: Smartphone
}, {
  label: "PAYOUT",
  value: "₹0",
  icon: Banknote
}, {
  label: "NSDL PAN CARD",
  value: "₹0",
  icon: CreditCard
}, {
  label: "M ATM",
  value: "₹0",
  icon: CreditCard
}, {
  label: "IRCTC AGENT",
  value: "₹0",
  icon: Plane
}, {
  label: "CMS",
  value: "₹0",
  icon: ShieldCheck
}, {
  label: "DTH RECHARGE",
  value: "₹0",
  icon: Tv
}, {
  label: "MOBILE RECHARGE",
  value: "₹0",
  icon: Smartphone
}, {
  label: "NSDL ACCOUNT OPENING",
  value: "₹0",
  icon: UserPlus
}, {
  label: "BUS BOOKING",
  value: "₹0",
  icon: Plane
}, {
  label: "FLIGHT BOOKING",
  value: "₹0",
  icon: Plane
}];
const walletCommissionSummary = [{
  label: "COMPANY AEPS WALLET",
  value: "₹0",
  icon: FingerprintPattern
}, {
  label: "COMPANY E-WALLET",
  value: "₹0",
  icon: Landmark
}, {
  label: "COMPANY PARTNER WALLET",
  value: "₹0",
  icon: Wallet
}, {
  label: "ALL CUSTOMER USER WALLET",
  value: "₹0",
  icon: FileText
}, {
  label: "TODAY COMMISSION AEPS",
  value: "₹0",
  icon: FingerprintPattern
}, {
  label: "MONTHLY COMMISSION AEPS",
  value: "₹0",
  icon: FingerprintPattern
}, {
  label: "TODAY CHARGE ALL SERVICE",
  value: "₹0",
  icon: Zap
}, {
  label: "MONTHLY CHARGE ALL SERVICE",
  value: "₹0",
  icon: Zap
}, {
  label: "CREDIT COMMISSION ALL",
  value: "₹0",
  icon: CreditCard
}, {
  label: "DEBIT COMMISSION ALL",
  value: "₹0",
  icon: Banknote
}, {
  label: "NET COMMISSION ALL",
  value: "₹0",
  icon: Wallet
}];
const partnerSummary = [{
  label: "API PARTNER",
  value: "0",
  icon: icon_kotak_bc_apply
}, {
  label: "RESALER PARTNER",
  value: "0",
  icon: UserPlus
}, {
  label: "B2B PARTNER",
  value: "0",
  icon: icon_amazon_seller
}, {
  label: "WL PARTNER",
  value: "0",
  icon: icon_kotak_account_open
}, {
  label: "TOTAL CUSTOMER",
  value: "0",
  icon: icon_flipkart_seller
}];
const weekData = [{
  day: "Sunday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Monday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Tuesday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Wednesday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Thursday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Friday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}, {
  day: "Saturday",
  api: 0,
  reseller: 0,
  b2b: 0,
  wl: 0,
  total: 0
}];
const pieData = [{
  name: "API Partner",
  value: 0,
  color: "#FFB74D"
}, {
  name: "Reseller Partner",
  value: 0,
  color: "#EC407A"
}, {
  name: "B2B Partner",
  value: 0,
  color: "#26A69A"
}, {
  name: "WL Partner",
  value: 0,
  color: "#7E57C2"
}, {
  name: "Total Customer",
  value: 0,
  color: "#1A237E"
}];
const monthlyAmounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map((v, i) => ({
  day: i + 1,
  amount: v
}));
function Dashboard() {
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate({
        to: "/login"
      });
    }
  }, [navigate]);
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const [openGroup, setOpenGroup] = reactExports.useState("Recharge Channel 1");
  const [active, setActive] = reactExports.useState("Dashboard");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: `${collapsed ? "w-16" : "w-72"} sticky top-0 h-screen flex-shrink-0 bg-sidebar text-sidebar-foreground transition-all duration-300 overflow-hidden flex flex-col border-r border-sidebar-border`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-5 border-b border-sidebar-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "Mera Digital", className: "w-10 h-10 rounded-lg shadow-sm" }),
        !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold tracking-wide", children: "Mera Digital" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sky-500 tracking-wide -mt-0.5", children: "Pay" })
        ] })
      ] }),
      !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 flex items-center gap-3 border-b border-sidebar-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-full bg-sidebar-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Hello Admin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70", children: "Account Balance - ₹0" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex-1 overflow-y-auto px-2 py-3 space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarItem, { icon: LayoutDashboard, label: "Dashboard", collapsed, active: active === "Dashboard", onClick: () => setActive("Dashboard") }),
        sidebarGroups.map((g) => {
          const isSingleItem = g.items.length === 1;
          const isActive = isSingleItem && active === g.items[0];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              if (isSingleItem) {
                setActive(g.items[0]);
              } else {
                setOpenGroup(openGroup === g.label ? null : g.label);
              }
            }, className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${isActive ? "bg-accent text-accent-foreground" : "hover:bg-sidebar-accent"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(g.icon, { className: "h-4 w-4 flex-shrink-0" }),
              !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left truncate", children: g.label }),
                !isSingleItem && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `h-4 w-4 transition-transform ${openGroup === g.label ? "rotate-180" : ""}` })
              ] })
            ] }),
            !collapsed && !isSingleItem && openGroup === g.label && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3", children: g.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(it), className: `block w-full text-left text-xs py-1.5 px-2 rounded transition-colors ${active === it ? "bg-accent text-accent-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent"}`, children: it }, it)) })
          ] }, g.label);
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }, className: "m-3 mb-1 flex items-center justify-center gap-2 rounded-md bg-red-500/10 text-red-500 py-2 text-xs hover:bg-red-500/20 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
        !collapsed && "Logout"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCollapsed(!collapsed), className: "m-3 flex items-center justify-center gap-2 rounded-md bg-sidebar-accent py-2 text-xs hover:bg-sidebar-accent/70 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: `h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}` }),
        !collapsed && "Collapse"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-10 bg-card border-b border-border px-6 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Welcome back, Admin · Mera Digital Pay API Panel" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-2 bg-muted px-3 py-1.5 rounded-md text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "bg-transparent outline-none w-48", placeholder: "Search services..." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "relative h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-secondary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-semibold", children: "A" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-6", children: active === "Dashboard" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/panel", className: "group bg-card rounded-xl border border-border p-5 flex items-center gap-4 hover:shadow-xl hover:-translate-y-1 transition-all block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-7 w-7" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-base", children: "Admin Operations & Control Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: "Manage partners, services, wallet funds, payouts, banking services, staff management, website settings and reports." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all flex-shrink-0" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: transactionStats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...s }, s.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-[#1C2256]", children: "Company wallet transaction summary mera digital pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {})
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3", children: walletTxnSummary.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryTile, { label: w.label, value: w.value, icon: w.icon }, w.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-[#1C2256] mb-4", children: "Wallet and commission charge summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3", children: walletCommissionSummary.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryTile, { label: w.label, value: w.value, icon: w.icon }, w.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-[#1C2256]", children: "Company partner summary Mera Digital pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {})
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-5", children: partnerSummary.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryTile, { label: p.label, value: p.value, icon: p.icon }, p.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 rounded-lg border border-border p-4 bg-background", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold mb-2 text-muted-foreground", children: "Payout Wallet Transaction Graph" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: weekData, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "oklch(0.92 0.013 255)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
                  fontSize: 11
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
                  fontSize: 11
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, { wrapperStyle: {
                  fontSize: 11
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "api", name: "API partner", fill: "#FFB74D", radius: [3, 3, 0, 0] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "reseller", name: "Reseller", fill: "#EC407A", radius: [3, 3, 0, 0] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "b2b", name: "B2B", fill: "#26A69A", radius: [3, 3, 0, 0] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "wl", name: "WL", fill: "#7E57C2", radius: [3, 3, 0, 0] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "total", name: "Customer", fill: "#1A237E", radius: [3, 3, 0, 0] })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border p-4 bg-background flex flex-col", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold mb-2 text-muted-foreground", children: "Partner Distribution" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: pieData, innerRadius: 55, outerRadius: 85, dataKey: "value", paddingAngle: 2, children: pieData.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: e.color }, i)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {})
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1 text-[10px] mt-1", children: pieData.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-sm", style: {
                  background: p.color
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: p.name })
              ] }, p.name)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-base", children: "Monthly Service Volume" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DateInput, {})
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 320, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: monthlyAmounts, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "oklch(0.92 0.013 255)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
              fontSize: 10
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
              fontSize: 10
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "amount", fill: "oklch(0.32 0.16 265)", radius: [3, 3, 0, 0] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "text-center text-xs text-muted-foreground py-4", children: [
          "Powered by ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "ONDC Network" }),
          " · Mera Digital Pay © 2026"
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ServicePageRenderer, { serviceName: active }) })
    ] })
  ] });
}
function SidebarItem({
  icon: Icon,
  label,
  collapsed,
  active,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${active ? "bg-accent text-accent-foreground font-semibold" : "hover:bg-sidebar-accent"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
    !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
  ] });
}
function StatCard({
  label,
  value,
  icon: Icon,
  tone
}) {
  const toneMap = {
    success: "bg-green-500",
    warning: "bg-amber-500",
    destructive: "bg-red-500",
    info: "bg-blue-500"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 flex items-center gap-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-none hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-12 w-12 rounded-full ${toneMap[tone]} flex-shrink-0 flex items-center justify-center text-white shadow-sm`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold mt-0.5 text-[#1C2256]", children: value })
    ] })
  ] });
}
function SummaryTile({
  label,
  value,
  icon
}) {
  const [imgErr, setImgErr] = reactExports.useState(false);
  const getUrl = (ic) => {
    if (typeof ic === "string") return ic;
    if (ic?.r2_key) return `https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/${ic.r2_key}`;
    return ic?.url || "";
  };
  const url = getUrl(icon);
  const isComponent = !url && icon;
  const IconCmp = isComponent ? icon : Layers;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-none p-3 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all cursor-pointer", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 flex-shrink-0 flex items-center justify-center", children: !imgErr && url ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: label, className: "h-12 w-12 object-contain", onError: () => setImgErr(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-md bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCmp, { className: "h-6 w-6 text-blue-500" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase leading-tight text-gray-700 dark:text-foreground tracking-wide line-clamp-2", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-gray-900 dark:text-foreground mt-0.5", children: value })
    ] })
  ] });
}
function DateInput() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted text-xs px-2.5 py-1.5 rounded border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "bg-transparent outline-none text-xs" })
  ] });
}
function ServicePageRenderer({
  serviceName
}) {
  const isMobileRecharge = ["Mobile Recharge", "Airtel", "Vi", "Jio", "BSNL"].includes(serviceName);
  const isDTH = ["DTH Recharge", "Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"].includes(serviceName);
  const isAEPS = ["AEPS Withdrawal", "Balance Enquiry", "Mini Statement", "Cash Deposit", "Aadhar Pay", "M ATM"].includes(serviceName);
  const isBBPS = ["Electricity", "Prepaid Electricity", "Fastag", "Postpaid", "Broadband", "LPG", "Insurance", "Gas", "Water Bill", "Cable", "EMI Payment 1", "EMI Payment 2", "Municipal Taxes", "LIC Payment", "Credit Card Payment"].includes(serviceName);
  const isBanking = ["PPI DMT", "Payout NEFT", "Payout IMPS", "CMS Airtel"].includes(serviceName);
  const isTravel = ["IRCTC Agent", "Bas Booking", "Flight Booking"].includes(serviceName);
  if (serviceName === "API Docs") return /* @__PURE__ */ jsxRuntimeExports.jsx(ApiDocsPage, {});
  if (isMobileRecharge) return /* @__PURE__ */ jsxRuntimeExports.jsx(MobileRechargeApiPage, { serviceName });
  if (isDTH) return /* @__PURE__ */ jsxRuntimeExports.jsx(DTHApiPage, { serviceName });
  if (isAEPS) return /* @__PURE__ */ jsxRuntimeExports.jsx(AEPSApiPage, { serviceName });
  if (isBBPS) return /* @__PURE__ */ jsxRuntimeExports.jsx(BBPSApiPage, { serviceName });
  if (isBanking) return /* @__PURE__ */ jsxRuntimeExports.jsx(BankingApiPage, { serviceName });
  if (isTravel) return /* @__PURE__ */ jsxRuntimeExports.jsx(TravelApiPage, { serviceName });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(GenericApiPage, { serviceName });
}
function MobileRechargeApiPage({
  serviceName
}) {
  const [operator, setOperator] = reactExports.useState(["Airtel", "Vi", "Jio", "BSNL"].includes(serviceName) ? serviceName : "Airtel");
  const [transactions, setTransactions] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const operators = ["Airtel", "Vi", "Jio", "BSNL"];
  reactExports.useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/v1/admin/transactions", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (data.status === "success") {
          const formatted = data.data.filter((t) => t.service === "Recharge" || !t.service).map((t) => ({
            id: t.referenceId || t._id.substring(0, 8).toUpperCase(),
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl font-extrabold flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "h-8 w-8" }),
            "Mobile Recharge Hub"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 opacity-90 max-w-xl", children: "Live monitoring of all prepaid and postpaid telecom routing. Manage APIs and view latency metrics instantly." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex bg-white/20 p-1 rounded-lg backdrop-blur-sm self-start", children: operators.map((op) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOperator(op), className: `px-4 py-2 rounded-md text-sm font-bold transition-colors ${operator === op ? "bg-white text-orange-600 shadow" : "text-white hover:bg-white/10"}`, children: op }, op)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "h-48 w-48" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-l-4 border-orange-500 p-4 rounded-r-xl shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold", children: "Today's Volume" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-black mt-1", children: "₹0" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-l-4 border-green-500 p-4 rounded-r-xl shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold", children: "Success Rate" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-black mt-1", children: "0%" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-l-4 border-blue-500 p-4 rounded-r-xl shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold", children: "Avg Latency" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-black mt-1", children: "0s" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl shadow-sm flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-orange-600 dark:text-orange-400 font-bold", children: "Primary API" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mt-1", children: "ACTIVE" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "h-8 w-8 bg-orange-200 dark:bg-orange-800 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "h-4 w-4 text-orange-700 dark:text-orange-300" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Latest Top-Ups", data: transactions, columns: ["Txn ID", "Number", "Amount", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: row.id }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-medium", children: row.number }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
        "₹",
        row.amount
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
    ] }, idx) }) })
  ] });
}
function AEPSApiPage({
  serviceName
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-purple-200 dark:border-purple-900/50 rounded-2xl p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold text-purple-700 dark:text-purple-400 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FingerprintPattern, { className: "h-6 w-6" }),
              " AEPS: ",
              serviceName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Aadhaar Enabled Payment System Analytics" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 px-3 py-1 rounded-full text-xs font-bold border border-purple-200", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-purple-500 animate-pulse" }),
            "API ONLINE"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-lg p-4 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Cash Dispensed Today" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-black mt-1 text-foreground", children: "₹0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-lg p-4 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Aadhaar Auth Rate" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-black mt-1 text-foreground", children: "0%" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full md:w-80 bg-purple-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-lg mb-1", children: "Settlement API" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-80", children: "Next scheduled sweep in 45 mins." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "w-full py-2 bg-white text-purple-700 font-bold rounded-lg hover:bg-gray-100 transition-colors mt-6", children: "Force Settlement Now" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "AEPS Transactions", data: [], columns: ["Reference", "Aadhaar Last 4", "Bank", "Retailer", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: row.ref }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-bold text-muted-foreground", children: row.aadhaar }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-medium", children: row.bank }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-sm", children: row.retailer }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
    ] }, idx) }) }) })
  ] });
}
function BBPSApiPage({
  serviceName
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-t-4 border-emerald-500 rounded-xl shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col md:flex-row justify-between items-center bg-gradient-to-b from-emerald-50/50 to-transparent dark:from-emerald-900/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 bg-white dark:bg-card border border-emerald-100 dark:border-emerald-900 shadow-sm rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "h-8 w-8 text-emerald-600" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold", children: [
            "Bharat BillPay: ",
            serviceName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Centralized Biller Management & API Routing" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 md:mt-0 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-semibold rounded-lg text-sm border border-emerald-200", children: "Fetch Biller List" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg text-sm shadow-md", children: "Settings" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [{
      l: "Bills Fetched",
      v: "0"
    }, {
      l: "Bills Paid",
      v: "0"
    }, {
      l: "Total BBPS Vol",
      v: "₹0"
    }, {
      l: "Failed Fetch",
      v: "0%"
    }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-4 border border-border shadow-sm text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold mb-1", children: s.l }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground", children: s.v })
    ] }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-b border-border font-bold", children: "Recent Bill Payments" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "BBPS Transactions", data: [], columns: ["Biller & Consumer", "Reference", "Amount", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: row.biller }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Consumer: ",
            row.consumer
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-mono text-xs", children: row.ref }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
          "₹",
          row.amount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
      ] }, idx) }) }) })
    ] })
  ] });
}
function BankingApiPage({
  serviceName
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-indigo-950 rounded-2xl p-6 text-white shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-1 bg-indigo-800 text-[10px] uppercase font-bold tracking-widest rounded text-indigo-200 mb-3 inline-block", children: "Secure Banking Node" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl font-black", children: [
            serviceName,
            " Controller"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-300 mt-1", children: "Manage high-volume fund transfers and payout routing." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { className: "h-16 w-16 text-indigo-800/50" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-400 text-xs font-semibold", children: "Total Pool Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-mono", children: "₹0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-400 text-xs font-semibold", children: "Hourly Throughput" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-mono", children: "₹0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-400 text-xs font-semibold", children: "Node Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-emerald-400 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-3 rounded-full bg-emerald-400" }),
            "Operational"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 p-4 border-b border-border flex justify-between items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground", children: "Transfer Queue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-indigo-600 text-sm font-semibold hover:underline", children: "View All →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Payouts", data: [], columns: ["Account Details", "Partner", "Mode", "Amount", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-medium", children: row.acc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "IFSC: ",
            row.ifsc
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-semibold", children: row.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-muted px-2 py-1 rounded text-xs", children: row.mode }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
          "₹",
          row.amount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
      ] }, idx) }) })
    ] })
  ] });
}
function TravelApiPage({
  serviceName
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-sky-200 dark:border-sky-900 shadow-sm p-6 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 p-6 opacity-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-32 w-32 text-sky-500" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold text-sky-700 dark:text-sky-400", children: [
        serviceName,
        " Bookings API"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mt-2", children: "Oversee PNR generation, cancellation requests, and partner markup configurations." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-sky-50 dark:bg-sky-900/20 px-4 py-3 rounded-lg border border-sky-100 dark:border-sky-800", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-sky-600 dark:text-sky-400", children: "Total Bookings Today" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold", children: "0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-sky-50 dark:bg-sky-900/20 px-4 py-3 rounded-lg border border-sky-100 dark:border-sky-800", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-sky-600 dark:text-sky-400", children: "Total Cancellations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-rose-500", children: "0" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border p-1 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Travel Bookings", data: [], columns: ["PNR / Ref", "Sector", "Travel Date", "Amount", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-bold text-sky-600", children: row.pnr }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: row.sector }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: row.date }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-bold", children: [
        "₹",
        row.amount
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
    ] }, idx) }) }) })
  ] });
}
function GenericApiPage({
  serviceName
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-slate-800 text-white rounded-xl p-6 shadow-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold", children: [
          serviceName,
          " Pipeline"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-300 mt-1", children: "Review incoming applications, KYC statuses, and partner logs." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-white text-slate-900 px-4 py-2 rounded font-bold text-sm", children: "Download Reports" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: ["Total Applications", "Approved Today", "Pending KYC"].map((lbl, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 text-center shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold", children: lbl }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-2", children: "0" })
    ] }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl shadow-sm p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-4 px-2", children: "Application Tracking" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdvancedTransactionTable, { title: "Recent Applications", data: [], columns: ["Applicant", "Partner", "Status"], renderRow: (row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? "bg-background" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: row.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "ID: ",
            row.appId
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: row.partner }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ModernStatusBadge, { status: row.status }) })
      ] }, idx) }) })
    ] })
  ] });
}
function DTHApiPage({
  serviceName
}) {
  const [operator, setOperator] = reactExports.useState(["Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"].includes(serviceName) ? serviceName : "Airtel DTH");
  const operators = ["Airtel DTH", "Dish TV DTH", "Sun Direct DTH", "Tata Play DTH", "Videocon DTH"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-blue-600 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between md:items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tv, { className: "h-6 w-6" }),
          " DTH Recharge Hub"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-blue-200 mt-1", children: "Direct integration with DTH operators." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap bg-blue-900/40 p-1 rounded-lg self-start", children: operators.map((op) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOperator(op), className: `px-4 py-2 rounded-md text-sm font-bold transition-colors ${operator === op ? "bg-white text-blue-700 shadow" : "text-white hover:bg-white/20"}`, children: op }, op)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 rounded-xl shadow-sm flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-semibold", children: "Total Recharges Today" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-black", children: "0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border p-4 rounded-xl shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-10", children: "DTH Logs and Transactions rendering here." }) })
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
export {
  Dashboard as component
};

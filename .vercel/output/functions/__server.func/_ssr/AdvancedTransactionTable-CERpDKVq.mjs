import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { x as RefreshCcw, f as Search, m as CircleCheck, u as Clock, o as CircleX } from "../_libs/lucide-react.mjs";
const API_BASE = "https://api.meradigitalpay.com";
const apiUrl = (path) => `${API_BASE}${path}`;
const authHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...token ? { Authorization: `Bearer ${token}` } : {}
  };
};
function ModernStatusBadge({ status }) {
  const s = (status || "").toLowerCase();
  if (s === "success" || s === "completed" || s === "active" || s === "approved" || s === "SUCCESS") return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
    " ",
    status
  ] });
  if (s === "pending" || s === "in process" || s === "open" || s === "PENDING") return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
    " ",
    status
  ] });
  if (s === "failed" || s === "rejected" || s === "closed" || s === "FAILED") return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
    " ",
    status
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700", children: status });
}
function AdvancedTransactionTable({ title, icon: Icon, columns, renderRow, services = [], defaultService = "" }) {
  const [fromDate, setFromDate] = reactExports.useState("");
  const [toDate, setToDate] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("All");
  const [service, setService] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [fetchedData, setFetchedData] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const url = apiUrl("/api/v1/b2b/transactions");
      const res = await fetch(url, { headers: authHeaders() });
      const json = await res.json();
      console.log("Transactions API Response:", json);
      let raw = [];
      if (Array.isArray(json)) {
        raw = json;
      } else if (json.status === "success" || json.success) {
        raw = json.data || json.transactions || [];
      }
      const mapped = raw.map((txn) => {
        let num = "--";
        if (txn.requestBody) {
          num = txn.requestBody.mobile || txn.requestBody.account || txn.requestBody.aadhaar || txn.requestBody.customer || "--";
        }
        let stat = "Pending";
        if (txn.responseBody && txn.responseBody.status) {
          stat = txn.responseBody.status;
        } else if (txn.status) {
          stat = txn.status;
        } else if (txn.responseStatus === 200) {
          stat = "Success";
        }
        let svc = txn.service || "";
        if (!svc && txn.endpoint) {
          if (txn.endpoint.includes("recharge")) svc = "recharge";
          else if (txn.endpoint.includes("nsdl")) svc = "nsdl";
          else if (txn.endpoint.includes("bbps")) svc = "bbps";
          else if (txn.endpoint.includes("payout")) svc = "payout";
          else if (txn.endpoint.includes("travel")) svc = "travel";
          else if (txn.endpoint.includes("aeps")) svc = "aeps";
        }
        return {
          ...txn,
          referenceId: txn.referenceId || txn._id || "--",
          number: txn.number || num,
          amount: txn.amount || txn.cost || 0,
          status: txn.status || stat,
          service: svc,
          date: txn.createdAt || txn.date || (/* @__PURE__ */ new Date()).toISOString()
        };
      });
      setFetchedData(mapped);
    } catch (e) {
      console.error("Error fetching transactions", e);
      setFetchedData([]);
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    fetchTransactions();
  }, []);
  const filteredData = fetchedData.filter((item) => {
    const activeService = service !== "All" ? service : defaultService && defaultService !== "all" ? defaultService : "All";
    if (activeService !== "All") {
      const ep = (item.endpoint || item.service || "").toLowerCase();
      if (!ep.includes(activeService.toLowerCase())) return false;
    }
    if (status !== "All") {
      if ((item.status || "").toLowerCase() !== status.toLowerCase()) return false;
    }
    if (search) {
      const str = JSON.stringify(item).toLowerCase();
      if (!str.includes(search.toLowerCase())) return false;
    }
    if (fromDate && item.date && new Date(item.date) < new Date(fromDate)) return false;
    if (toDate && item.date && new Date(item.date) > /* @__PURE__ */ new Date(toDate + "T23:59:59")) return false;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-bold text-lg flex items-center gap-2 text-foreground", children: [
          Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-blue-500" }),
          " ",
          title
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchTransactions, disabled: loading, className: "p-2 bg-muted rounded-full hover:bg-muted/80 disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-100 dark:border-blue-800", children: [
            filteredData.length,
            " Records"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground", children: "From Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: fromDate, onChange: (e) => setFromDate(e.target.value), className: "w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground", children: "To Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: toDate, onChange: (e) => setToDate(e.target.value), className: "w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" })
        ] }),
        services.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground", children: "Service / Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: service, onChange: (e) => setService(e.target.value), className: "w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: "All Services" }),
            services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: status, onChange: (e) => setStatus(e.target.value), className: "w-full text-sm px-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: "All Statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Success", children: "Success" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Pending", children: "Pending" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Failed", children: "Failed" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold text-muted-foreground", children: "Search" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Search...", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full text-sm pl-9 pr-3 py-2 rounded-lg border border-border bg-background outline-none focus:border-blue-500 transition-colors" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/50 border-b border-border", children: columns.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3.5 font-bold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap", children: h }, h)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, className: "px-4 py-12 text-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "h-6 w-6 animate-spin mx-auto opacity-50" }) }) }) : filteredData.length > 0 ? filteredData.map((row, idx) => renderRow(row, idx)) : /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, className: "px-4 py-12 text-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-8 w-8 opacity-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No transactions found for the selected filters." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          setFromDate("");
          setToDate("");
          setStatus("All");
          setService("All");
          setSearch("");
        }, className: "text-blue-500 hover:underline mt-2 text-sm font-semibold", children: "Clear Filters" })
      ] }) }) }) })
    ] }) }) })
  ] });
}
export {
  AdvancedTransactionTable as A,
  ModernStatusBadge as M
};

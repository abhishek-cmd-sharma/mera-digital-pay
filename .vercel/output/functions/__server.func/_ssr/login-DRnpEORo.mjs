import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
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
function Login() {
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState(1);
  const [email, setEmail] = reactExports.useState("admin@meradigitalpay.com");
  const [password, setPassword] = reactExports.useState("123456");
  const [otp, setOtp] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [success, setSuccess] = reactExports.useState("");
  const [mobileEnd, setMobileEnd] = reactExports.useState("");
  const handleStep1 = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/auth/login-step1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          userType: "admin"
        })
      });
      const data = await res.json();
      if (res.ok && (data.success || data.status === "success" || data.message)) {
        setSuccess(data.message || "OTP sent successfully");
        if (data.mobileEnd) setMobileEnd(data.mobileEnd);
        setStep(2);
      } else {
        setError(data.message || "Login failed. Invalid credentials.");
      }
    } catch (err) {
      setError(err.message || "An error occurred during login.");
    }
    setLoading(false);
  };
  const handleStep2 = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("https://api.meradigitalpay.com/api/v1/auth/login-step2", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          otp,
          userType: "admin"
        })
      });
      const data = await res.json();
      if (res.ok && (data.token || data.data?.token)) {
        localStorage.setItem("token", data.token || data.data?.token);
        localStorage.setItem("user", JSON.stringify(data.user || data.data || {}));
        navigate({
          to: "/"
        });
      } else {
        setError(data.message || "Invalid OTP.");
      }
    } catch (err) {
      setError(err.message || "An error occurred during OTP verification.");
    }
    setLoading(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "Logo", className: "w-16 h-16 mx-auto mb-4 rounded-xl shadow-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "API Panel Login" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-2", children: "Sign in to manage Mera Digital Pay API" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm", children: error }),
    success && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-sm", children: success }),
    step === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleStep1, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Email Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all", required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all", required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors mt-2 flex items-center justify-center gap-2", children: loading ? "Sending OTP..." : "Login & Get OTP" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleStep2, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 text-sm text-gray-600 text-center", children: [
        "We've sent a 6-digit OTP to your registered mobile number ",
        mobileEnd ? `ending in ${mobileEnd}` : "",
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Enter OTP" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: otp, onChange: (e) => setOtp(e.target.value), placeholder: "123456", className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-center tracking-widest text-lg", required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors mt-2 flex items-center justify-center gap-2", children: loading ? "Verifying..." : "Verify OTP & Login" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
        setStep(1);
        setError("");
        setSuccess("");
      }, className: "w-full text-indigo-600 font-medium py-2 text-sm hover:underline", children: "Back to Email & Password" })
    ] })
  ] }) });
}
export {
  Login as component
};

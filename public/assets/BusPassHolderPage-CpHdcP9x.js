import {r, j as e} from "./motion-rF5D8Kf7.js";
import {a as p, N as b, bb as t, ak as h, M as f, bc as g, bd as j, T as N, D as w} from "./index-CpzAwVnI.js";
import {R as v, p as y, B as k, T as S} from "./speechUtils-CjsjhDrT.js";
import {D as B} from "./droplet-BaJUeMIc.js";
import "./react-uAftAFi2.js";
import "./pdf-DirJWtUY.js";
import "./index-o5Rlas3F.js";
import "./BusTrackModal-BUQ2dxnA.js";
import "./esm-Be7ggo8c.js";
import "./clock-3-Cn6WH-X8.js";
import "./html5-qrcode-scanner-BTTyjYSJ.js";
import "./circle-x-BUGREmTb.js";
import "./camera-B4TOOhYH.js";
const n = N.default;
function Q() {
    const {busPass: s, authReady: o, logout: i} = p()
      , [d,a] = r.useState(!1)
      , [c,l] = r.useState(!1);
    if (!o)
        return null;
    if (!s)
        return e.jsx(b, {
            to: "/",
            replace: !0
        });
    const x = s.registerNumber ? "Register No" : "Bio ID"
      , m = s.registerNumber || s.bioId || "-"
      , u = s.busRoute || s.routeNo || "Route";
    return e.jsxs("div", {
        className: "min-h-[100dvh] w-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col items-center px-4 py-6",
        children: [e.jsxs("div", {
            className: "w-full max-w-md flex items-center justify-between mb-4",
            children: [e.jsxs("div", {
                className: "inline-flex items-center gap-2 text-slate-700 font-bold",
                children: [e.jsx(t, {
                    className: "w-5 h-5 text-blue-600"
                }), " E-Bus Pass"]
            }), e.jsxs("button", {
                type: "button",
                onClick: i,
                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50",
                children: [e.jsx(h, {
                    className: "w-3.5 h-3.5"
                }), " Logout"]
            })]
        }), e.jsxs("div", {
            className: "w-full max-w-md overflow-hidden rounded-2xl border shadow-xl bg-white",
            children: [e.jsxs("div", {
                className: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-4 flex items-center justify-between",
                children: [e.jsxs("span", {
                    className: "inline-flex items-center gap-1.5 text-sm font-bold tracking-wide",
                    children: [e.jsx(t, {
                        className: "w-4 h-4"
                    }), " BUS PASS"]
                }), e.jsx("span", {
                    className: "text-[10px] font-semibold uppercase tracking-wider opacity-90 truncate max-w-[55%] text-right",
                    children: s.institution || ""
                })]
            }), e.jsxs("div", {
                className: "px-5 pt-5 pb-3 flex flex-col items-center text-center text-gray-900",
                children: [e.jsx("div", {
                    className: "w-20 h-20 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold border-4 border-blue-50 shadow",
                    children: (s.name || "?").trim().charAt(0).toUpperCase()
                }), e.jsx("div", {
                    className: "mt-2 text-lg font-bold leading-tight",
                    children: s.name || "-"
                }), e.jsxs("div", {
                    className: "text-xs text-gray-500",
                    children: [x, ": ", m]
                }), s.course ? e.jsx("div", {
                    className: "text-[11px] text-gray-400 mt-0.5",
                    children: s.course
                }) : null, e.jsxs("div", {
                    className: "mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-800",
                    children: [e.jsx(t, {
                        className: "w-4 h-4 text-blue-600"
                    }), u, s.routeNo ? e.jsxs("span", {
                        className: "text-gray-400",
                        children: ["· ", s.routeNo]
                    }) : null]
                }), e.jsxs("div", {
                    className: "mt-1 flex items-center justify-center gap-1.5 text-[11px] text-gray-600",
                    children: [e.jsx(f, {
                        className: "w-3.5 h-3.5 text-emerald-500"
                    }), e.jsxs("span", {
                        className: "text-center",
                        children: [s.boardingPoint || "Boarding", " → ", s.destination || "Destination"]
                    })]
                }), e.jsxs("div", {
                    className: "mt-3 flex flex-wrap items-center justify-center gap-2",
                    children: [e.jsx("span", {
                        className: "rounded-full bg-blue-100 text-blue-700 px-2.5 py-0.5 text-[11px] font-semibold",
                        children: s.passType || "Annual Pass"
                    }), e.jsx("span", {
                        className: "rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold",
                        children: "Paid"
                    })]
                })]
            }), e.jsxs("div", {
                className: "relative",
                children: [e.jsx("div", {
                    className: "border-t-2 border-dashed border-gray-200"
                }), e.jsx("span", {
                    className: "absolute -left-2 -top-2 w-4 h-4 rounded-full bg-blue-50 border"
                }), e.jsx("span", {
                    className: "absolute -right-2 -top-2 w-4 h-4 rounded-full bg-indigo-50 border"
                })]
            }), e.jsxs("div", {
                className: "relative",
                children: [e.jsx("div", {
                    className: "border-t-2 border-dashed border-gray-200"
                }), e.jsx("span", {
                    className: "absolute -left-2 -top-2 w-4 h-4 rounded-full bg-blue-50 border"
                }), e.jsx("span", {
                    className: "absolute -right-2 -top-2 w-4 h-4 rounded-full bg-indigo-50 border"
                })]
            }), e.jsx(v, {
                tokenEndpoint: "/api/transport-applications/bus-pass/pass-token"
            })]
        }), e.jsxs("div", {
            className: "w-full max-w-md grid grid-cols-2 gap-3 mt-4",
            children: [e.jsxs("button", {
                type: "button",
                onClick: () => {
                    y(),
                    a(!0)
                }
                ,
                className: "group rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex flex-col items-center text-center gap-1.5 transition-all hover:-translate-y-0.5 hover:shadow-md",
                children: [e.jsx("span", {
                    className: "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md transition-transform group-hover:scale-110",
                    children: e.jsx(g, {
                        className: "w-5 h-5"
                    })
                }), e.jsx("span", {
                    className: "text-[13px] font-bold text-slate-800",
                    children: "Bus Attendance"
                }), e.jsx("span", {
                    className: "text-[11px] text-slate-400",
                    children: "Scan the bus QR"
                })]
            }), e.jsxs("button", {
                type: "button",
                onClick: () => l(!0),
                className: "group rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex flex-col items-center text-center gap-1.5 transition-all hover:-translate-y-0.5 hover:shadow-md",
                children: [e.jsx("span", {
                    className: "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md transition-transform group-hover:scale-110",
                    children: e.jsx(j, {
                        className: "w-5 h-5"
                    })
                }), e.jsx("span", {
                    className: "text-[13px] font-bold text-slate-800",
                    children: "Track My Bus"
                }), e.jsx("span", {
                    className: "text-[11px] text-slate-400",
                    children: "Live location"
                })]
            })]
        }), d ? e.jsx(k, {
            styles: n,
            onClose: () => a(!1)
        }) : null, c ? e.jsx(S, {
            styles: n,
            onClose: () => l(!1)
        }) : null, e.jsxs("div", {
            className: "mt-4 flex items-center gap-4 text-[11px] text-slate-400",
            children: [s.contactNumber ? e.jsxs("span", {
                className: "inline-flex items-center gap-1",
                children: [e.jsx(w, {
                    className: "w-3 h-3"
                }), " ", s.contactNumber]
            }) : null, s.bloodGroup ? e.jsxs("span", {
                className: "inline-flex items-center gap-1",
                children: [e.jsx(B, {
                    className: "w-3 h-3"
                }), " ", s.bloodGroup]
            }) : null]
        })]
    })
}
export {Q as default};

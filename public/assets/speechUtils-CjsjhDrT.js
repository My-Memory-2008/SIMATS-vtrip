import {r, j as e} from "./motion-rF5D8Kf7.js";
import {Q as U} from "./index-o5Rlas3F.js";
import {x as A, d as I, bd as H, X as O, j as Q, M as V, bb as M, I as F, H as C, ag as $} from "./index-CpzAwVnI.js";
import {r as _} from "./react-uAftAFi2.js";
import {B as W} from "./BusTrackModal-BUQ2dxnA.js";
import {H as T} from "./html5-qrcode-scanner-BTTyjYSJ.js";
import {C as w} from "./circle-x-BUGREmTb.js";
import {C as D} from "./clock-3-Cn6WH-X8.js";
import {C as q} from "./camera-B4TOOhYH.js";
function re({tokenEndpoint: t}) {
    const [l,o] = r.useState("")
      , [u,b] = r.useState("")
      , [N,s] = r.useState("")
      , [j,h] = r.useState(0)
      , m = r.useRef(null);
    return r.useEffect( () => {
        let a = !1;
        const i = async () => {
            try {
                const {data: n} = await I.get(t);
                if (a)
                    return;
                o(n?.token || ""),
                b(n?.code || ""),
                h(Number(n?.expiresIn || 60)),
                s("")
            } catch (n) {
                if (a)
                    return;
                s(n?.response?.data?.message || "Could not load pass"),
                o("")
            }
        }
        ;
        i();
        const x = setInterval(i, 50 * 1e3);
        return () => {
            a = !0,
            clearInterval(x)
        }
    }
    , [t]),
    r.useEffect( () => (m.current && clearInterval(m.current),
    m.current = setInterval( () => {
        h(a => a > 0 ? a - 1 : 0)
    }
    , 1e3),
    () => clearInterval(m.current)), [l]),
    e.jsx("div", {
        className: "px-4 py-4 flex flex-col items-center text-gray-900",
        children: N ? e.jsx("div", {
            className: "text-xs text-red-600 text-center py-6",
            children: N
        }) : l ? e.jsxs(e.Fragment, {
            children: [e.jsx("div", {
                className: "p-2 bg-white rounded-lg border",
                children: e.jsx(U, {
                    value: l,
                    size: 148,
                    level: "M",
                    includeMargin: !1
                })
            }), u ? e.jsxs("div", {
                className: "mt-2 text-center",
                children: [e.jsx("div", {
                    className: "text-[10px] uppercase tracking-wider text-gray-400",
                    children: "Manual code"
                }), e.jsxs("div", {
                    className: "font-mono font-bold text-lg tracking-[0.3em] text-gray-900",
                    children: [u.slice(0, 3), " ", u.slice(3)]
                })]
            }) : null, e.jsxs("div", {
                className: "mt-0.5 inline-flex items-center gap-1 text-[10px] text-gray-400",
                children: [e.jsx(A, {
                    className: "w-3 h-3"
                }), "Refreshes in ", j, "s"]
            })]
        }) : e.jsx("div", {
            className: "text-xs text-gray-400 py-10",
            children: "Loading secure QR…"
        })
    })
}
function ae({styles: t, onClose: l}) {
    const [o,u] = r.useState(!0)
      , [b,N] = r.useState("")
      , [s,j] = r.useState(null)
      , [h,m] = r.useState(null);
    if (r.useEffect( () => {
        let n = !1;
        return (async () => {
            try {
                u(!0);
                const {data: p} = await I.get("/api/transport-applications/my-bus");
                if (n)
                    return;
                j(p);
                const y = p?.suggested
                  , g = y === "pickup" ? p?.pickup?.busNumber : y === "drop" ? p?.drop?.busNumber : null;
                g && m(g)
            } catch (p) {
                n || N(p?.response?.data?.message || "Failed to locate your bus.")
            } finally {
                n || u(!1)
            }
        }
        )(),
        () => {
            n = !0
        }
    }
    , []),
    h)
        return e.jsx(W, {
            busNumber: h,
            styles: t,
            onClose: l
        });
    const a = s?.pickup || null
      , i = s?.drop || null
      , x = !o && !b && !a && !i;
    return _.createPortal(e.jsx("div", {
        className: "fixed inset-0 z-[120] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4",
        onMouseDown: l,
        children: e.jsxs("div", {
            className: `${t.card} w-full max-w-sm overflow-hidden rounded-2xl`,
            onMouseDown: n => n.stopPropagation(),
            children: [e.jsxs("div", {
                className: `${t.cardHeader} flex items-center justify-between gap-2 px-4 py-3`,
                children: [e.jsxs("div", {
                    className: "flex items-center gap-2 min-w-0",
                    children: [e.jsx(H, {
                        className: "w-4 h-4 text-violet-500 shrink-0"
                    }), e.jsx("h3", {
                        className: `text-sm font-bold ${t.textPrimary}`,
                        children: "Track My Bus"
                    })]
                }), e.jsx("button", {
                    onClick: l,
                    className: `${t.textMuted} hover:text-red-500`,
                    children: e.jsx(O, {
                        className: "w-4 h-4"
                    })
                })]
            }), e.jsx("div", {
                className: "p-5",
                children: o ? e.jsxs("div", {
                    className: `flex flex-col items-center gap-2 py-6 text-xs ${t.textMuted}`,
                    children: [e.jsx(Q, {
                        className: "w-6 h-6 animate-spin text-violet-500"
                    }), "Finding your bus…"]
                }) : b ? e.jsx("div", {
                    className: "rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700",
                    children: b
                }) : x ? e.jsxs("div", {
                    className: "flex flex-col items-center gap-2 py-4 text-center",
                    children: [e.jsx("div", {
                        className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600",
                        children: e.jsx(V, {
                            className: "w-6 h-6"
                        })
                    }), e.jsx("div", {
                        className: `text-sm font-semibold ${t.textPrimary}`,
                        children: "Bus not mapped"
                    }), e.jsx("div", {
                        className: `text-xs ${t.textMuted}`,
                        children: s?.message || "Your bus is not mapped to any route today. Please contact the transport coordinator."
                    })]
                }) : e.jsxs("div", {
                    className: "space-y-3",
                    children: [e.jsx("div", {
                        className: `text-center text-xs ${t.textMuted}`,
                        children: "Which bus would you like to track?"
                    }), a ? e.jsxs("button", {
                        type: "button",
                        onClick: () => m(a.busNumber),
                        className: `w-full rounded-2xl border p-3 flex items-center gap-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${t.menuItem}`,
                        children: [e.jsx("span", {
                            className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white",
                            children: e.jsx(M, {
                                className: "w-5 h-5"
                            })
                        }), e.jsxs("span", {
                            className: "min-w-0 flex-1",
                            children: [e.jsxs("span", {
                                className: `block text-[13px] font-bold ${t.textPrimary}`,
                                children: ["Pickup Bus · ", a.busNumber]
                            }), e.jsx("span", {
                                className: `block text-[11px] ${t.textMuted}`,
                                children: a.route || "Pickup trip"
                            })]
                        })]
                    }) : null, i ? e.jsxs("button", {
                        type: "button",
                        onClick: () => m(i.busNumber),
                        className: `w-full rounded-2xl border p-3 flex items-center gap-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${t.menuItem}`,
                        children: [e.jsx("span", {
                            className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white",
                            children: e.jsx(M, {
                                className: "w-5 h-5"
                            })
                        }), e.jsxs("span", {
                            className: "min-w-0 flex-1",
                            children: [e.jsxs("span", {
                                className: `block text-[13px] font-bold ${t.textPrimary}`,
                                children: ["Drop Bus · ", i.busNumber]
                            }), e.jsx("span", {
                                className: `block text-[11px] ${t.textMuted}`,
                                children: i.route || "Drop trip"
                            })]
                        })]
                    }) : null]
                })
            })]
        })
    }), document.body)
}
const S = "bus-verify-qr-reader"
  , z = t => {
    const l = String(t || "").trim();
    try {
        const o = JSON.parse(l);
        if (o?.token)
            return String(o.token)
    } catch {}
    try {
        const o = new URL(l)
          , u = o.searchParams.get("t") || o.searchParams.get("token");
        if (u)
            return u
    } catch {}
    return l
}
  , R = {
    ALLOWED: {
        title: "Allowed to Travel",
        tone: "emerald",
        Icon: C
    },
    ROUTE_MISMATCH_ALLOWED: {
        title: "Allowed to Travel - Different Route",
        tone: "emerald",
        Icon: C
    },
    ROUTE_MISMATCH_DENIED: {
        title: "Bus Pass Mismatch",
        tone: "red",
        Icon: w
    },
    WRONG_DIRECTION_DENIED: {
        title: "Wrong Trip Direction",
        tone: "red",
        Icon: w
    },
    PASS_TIME_DENIED: {
        title: "Trip Pass Not Valid Now",
        tone: "amber",
        Icon: D
    },
    NO_PASS: {
        title: "No Valid Bus Pass",
        tone: "red",
        Icon: w
    },
    BUS_NOT_MAPPED: {
        title: "Bus Not Mapped",
        tone: "blue",
        Icon: F
    },
    NO_ACTIVE_TRIP: {
        title: "No Active Trip",
        tone: "amber",
        Icon: D
    },
    INVALID_BUS: {
        title: "Unrecognised QR",
        tone: "red",
        Icon: w
    },
    ERROR: {
        title: "Attendance Not Marked",
        tone: "red",
        Icon: w
    }
}
  , B = {
    emerald: "border-emerald-300 bg-emerald-50 text-emerald-700",
    amber: "border-amber-300 bg-amber-50 text-amber-800",
    red: "border-red-300 bg-red-50 text-red-700",
    blue: "border-blue-300 bg-blue-50 text-blue-700"
};
function ne({styles: t, onClose: l}) {
    const [o,u] = r.useState(!0)
      , [b,N] = r.useState(!1)
      , [s,j] = r.useState(null)
      , [h,m] = r.useState("")
      , a = r.useRef(null)
      , i = r.useRef(!1)
      , x = r.useRef(null)
      , n = r.useRef(!1)
      , p = r.useRef(null)
      , y = d => {
        try {
            const f = window.speechSynthesis;
            if (!f || !d)
                return;
            const c = new SpeechSynthesisUtterance(String(d));
            c.rate = 1,
            c.volume = 1,
            c.onend = () => {
                p.current === c && (p.current = null)
            }
            ,
            p.current = c,
            f.speak(c)
        } catch {}
    }
    ;
    r.useEffect( () => {
        if (!s)
            return;
        const d = R[s.result] || R.ERROR
          , f = d.tone === "emerald" && s.commuterName ? `${d.title}. ${s.commuterName}` : d.title;
        y(f)
    }
    , [s]);
    const g = async () => {
        x.current && (clearTimeout(x.current),
        x.current = null);
        try {
            a.current && (await a.current.stop(),
            a.current.clear())
        } catch {}
        a.current = null,
        n.current = !1
    }
      , L = async d => {
        const f = String(d || "").trim();
        if (!(!f || i.current)) {
            i.current = !0,
            N(!0),
            await g(),
            u(!1);
            try {
                const {data: c} = await I.post("/api/transport-applications/verify-bus", {
                    token: f
                });
                j({
                    result: c?.result || "ERROR",
                    message: c?.message || "",
                    busNumber: c?.busNumber || "",
                    busRoute: c?.busRoute || "",
                    passRoute: c?.passRoute || "",
                    commuterName: c?.commuterName || "",
                    commuterPhoto: c?.commuterPhoto || ""
                })
            } catch (c) {
                j({
                    result: "ERROR",
                    message: c?.response?.data?.message || "Attendance could not be marked."
                })
            } finally {
                N(!1),
                i.current = !1
            }
        }
    }
      , P = () => {
        j(null),
        m(""),
        u(!0),
        i.current = !1,
        x.current && clearTimeout(x.current),
        x.current = setTimeout(async () => {
            if (x.current = null,
            !(a.current || n.current)) {
                n.current = !0;
                try {
                    const d = document.getElementById(S);
                    d && (d.innerHTML = "");
                    const f = await T.getCameras();
                    if (!f.length) {
                        m("No camera found on this device."),
                        n.current = !1;
                        return
                    }
                    const c = f.find(k => k.label?.toLowerCase().includes("back")) || f[0]
                      , E = new T(S);
                    a.current = E,
                    await E.start(c.id, {
                        fps: 12,
                        qrbox: 250
                    }, k => L(z(k)))
                } catch {
                    m("Camera unavailable or permission denied. Allow camera access and try again.")
                } finally {
                    n.current = !1
                }
            }
        }
        , 120)
    }
    ;
    r.useEffect( () => (P(),
    () => {
        g()
    }
    ), []);
    const v = s ? R[s.result] || R.ERROR : null;
    return _.createPortal(e.jsx("div", {
        className: "fixed inset-0 z-[130] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4",
        onMouseDown: l,
        children: e.jsxs("div", {
            className: `${t.card} w-full max-w-md overflow-hidden rounded-2xl flex flex-col`,
            style: {
                maxHeight: "min(90vh, 720px)"
            },
            onMouseDown: d => d.stopPropagation(),
            children: [e.jsxs("div", {
                className: `${t.cardHeader} flex items-center justify-between gap-2 px-4 py-3`,
                children: [e.jsxs("div", {
                    className: "flex items-center gap-2 min-w-0",
                    children: [e.jsx(M, {
                        className: "w-4 h-4 text-emerald-500 shrink-0"
                    }), e.jsxs("div", {
                        className: "min-w-0",
                        children: [e.jsx("h3", {
                            className: `text-sm font-bold ${t.textPrimary}`,
                            children: "Bus Attendance"
                        }), e.jsx("p", {
                            className: `text-[11px] ${t.textMuted}`,
                            children: "Point the camera at the QR sticker on the bus to mark your attendance."
                        })]
                    })]
                }), e.jsx("button", {
                    onClick: l,
                    className: `${t.textMuted} hover:text-red-500`,
                    children: e.jsx(O, {
                        className: "w-4 h-4"
                    })
                })]
            }), e.jsx("div", {
                className: "p-4 overflow-auto",
                children: o ? e.jsxs("div", {
                    className: "space-y-3",
                    children: [e.jsx("div", {
                        id: S,
                        className: "w-full overflow-hidden rounded-xl border bg-black/5"
                    }), h ? e.jsx("div", {
                        className: "rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-800",
                        children: h
                    }) : e.jsxs("div", {
                        className: `inline-flex items-center gap-1.5 text-[11px] ${t.textMuted}`,
                        children: [e.jsx(q, {
                            className: "w-3.5 h-3.5"
                        }), " Scanning for the bus QR…"]
                    })]
                }) : e.jsxs("div", {
                    className: "space-y-4",
                    children: [b ? e.jsx("div", {
                        className: `text-center text-xs ${t.textMuted}`,
                        children: "Marking attendance…"
                    }) : e.jsxs(e.Fragment, {
                        children: [v?.tone === "emerald" && s?.commuterName ? e.jsxs("div", {
                            className: "flex flex-col items-center text-center",
                            children: [$(s.commuterPhoto) ? e.jsx("img", {
                                src: $(s.commuterPhoto),
                                alt: s.commuterName || "Commuter",
                                className: "w-24 h-24 rounded-full object-cover border-4 border-emerald-100 shadow"
                            }) : e.jsx("div", {
                                className: "w-24 h-24 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-bold border-4 border-emerald-50 shadow",
                                children: (s.commuterName || "?").trim().charAt(0).toUpperCase()
                            }), e.jsx("div", {
                                className: `mt-2 text-sm font-bold ${t.textPrimary}`,
                                children: s.commuterName
                            })]
                        }) : null, e.jsxs("div", {
                            className: `rounded-xl border p-4 text-center ${B[v?.tone] || B.red}`,
                            children: [v?.Icon ? e.jsx(v.Icon, {
                                className: "w-10 h-10 mx-auto"
                            }) : null, e.jsx("div", {
                                className: "mt-2 text-base font-extrabold tracking-wide",
                                children: v?.title
                            }), s?.message ? e.jsx("div", {
                                className: "mt-1 text-xs opacity-90",
                                children: s.message
                            }) : null]
                        }), s?.busNumber || s?.busRoute || s?.passRoute ? e.jsxs("div", {
                            className: `${t.card} rounded-xl p-3 space-y-1.5 text-xs`,
                            children: [s.busNumber ? e.jsxs("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [e.jsx("span", {
                                    className: t.textMuted,
                                    children: "Bus"
                                }), e.jsx("span", {
                                    className: `font-semibold ${t.textPrimary}`,
                                    children: s.busNumber
                                })]
                            }) : null, s.busRoute ? e.jsxs("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [e.jsx("span", {
                                    className: t.textMuted,
                                    children: "Bus Route"
                                }), e.jsx("span", {
                                    className: `font-semibold text-right ${t.textPrimary}`,
                                    children: s.busRoute
                                })]
                            }) : null, s.passRoute ? e.jsxs("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [e.jsx("span", {
                                    className: t.textMuted,
                                    children: "Your Pass Route"
                                }), e.jsx("span", {
                                    className: `font-semibold text-right ${t.textPrimary}`,
                                    children: s.passRoute
                                })]
                            }) : null]
                        }) : null]
                    }), e.jsxs("button", {
                        type: "button",
                        onClick: P,
                        className: `${t.btnPrimary} w-full justify-center px-4 py-2 text-sm font-semibold inline-flex items-center gap-2`,
                        children: [e.jsx(A, {
                            className: "w-4 h-4"
                        }), " Scan Again"]
                    })]
                })
            })]
        })
    }), document.body)
}
const ce = () => {
    try {
        const t = window.speechSynthesis;
        if (!t)
            return;
        t.getVoices();
        const l = new SpeechSynthesisUtterance("ready");
        l.volume = 0,
        t.speak(l)
    } catch {}
}
;
export {ne as B, re as R, ae as T, ce as p};

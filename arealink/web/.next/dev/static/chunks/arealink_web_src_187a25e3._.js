(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/arealink/web/src/components/ErrorStates.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CampaignNotFoundState",
    ()=>CampaignNotFoundState,
    "ErrorState",
    ()=>ErrorState,
    "LoadingState",
    ()=>LoadingState,
    "NetworkErrorState",
    ()=>NetworkErrorState,
    "NoCampaignsState",
    ()=>NoCampaignsState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
;
;
;
;
const ErrorState = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5";
    }
    const { title: t1, message, onRetry, showRetry: t2, showBackButton: t3, backUrl: t4 } = t0;
    const title = t1 === undefined ? "Something went wrong" : t1;
    const showRetry = t2 === undefined ? true : t2;
    const showBackButton = t3 === undefined ? false : t3;
    const backUrl = t4 === undefined ? "/donor/dashboard" : t4;
    let t5;
    let t6;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            opacity: 0,
            y: 20
        };
        t6 = {
            opacity: 1,
            y: 0
        };
        $[1] = t5;
        $[2] = t6;
    } else {
        t5 = $[1];
        t6 = $[2];
    }
    let t7;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "w-10 h-10 text-red-600",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                    lineNumber: 45,
                    columnNumber: 201
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                lineNumber: 45,
                columnNumber: 107
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 45,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[3] = t7;
    } else {
        t7 = $[3];
    }
    let t8;
    if ($[4] !== title) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl font-bold text-gray-900 mb-4",
            children: title
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 52,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[4] = title;
        $[5] = t8;
    } else {
        t8 = $[5];
    }
    const t9 = message || "We encountered an unexpected error. Please try again or contact support if the problem persists.";
    let t10;
    if ($[6] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600 mb-8 leading-relaxed",
            children: t9
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 61,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[6] = t9;
        $[7] = t10;
    } else {
        t10 = $[7];
    }
    let t11;
    if ($[8] !== onRetry || $[9] !== showRetry) {
        t11 = showRetry && onRetry && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
            whileHover: {
                scale: 1.05
            },
            whileTap: {
                scale: 0.95
            },
            onClick: onRetry,
            className: "px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg",
            children: "Try Again"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 69,
            columnNumber: 35
        }, ("TURBOPACK compile-time value", void 0));
        $[8] = onRetry;
        $[9] = showRetry;
        $[10] = t11;
    } else {
        t11 = $[10];
    }
    let t12;
    if ($[11] !== backUrl || $[12] !== showBackButton) {
        t12 = showBackButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].a, {
            whileHover: {
                scale: 1.05
            },
            whileTap: {
                scale: 0.95
            },
            href: backUrl,
            className: "px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 text-center",
            children: "Go Back"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 82,
            columnNumber: 29
        }, ("TURBOPACK compile-time value", void 0));
        $[11] = backUrl;
        $[12] = showBackButton;
        $[13] = t12;
    } else {
        t12 = $[13];
    }
    let t13;
    if ($[14] !== t11 || $[15] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col sm:flex-row gap-4 justify-center",
            children: [
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 95,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[14] = t11;
        $[15] = t12;
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            children: "Need help?"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 104,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[17] = t14;
    } else {
        t14 = $[17];
    }
    let t15;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-8 p-4 bg-gray-50 rounded-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-600",
                children: [
                    t14,
                    " Contact our support team at",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "mailto:support@aidlink.org",
                        className: "text-purple-600 hover:text-purple-700 font-medium",
                        children: "support@aidlink.org"
                    }, void 0, false, {
                        fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                        lineNumber: 111,
                        columnNumber: 134
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                lineNumber: 111,
                columnNumber: 59
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 111,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[18] = t15;
    } else {
        t15 = $[18];
    }
    let t16;
    if ($[19] !== t10 || $[20] !== t13 || $[21] !== t8) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t5,
            animate: t6,
            className: "flex flex-col items-center justify-center min-h-[400px] px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center max-w-md",
                children: [
                    t7,
                    t8,
                    t10,
                    t13,
                    t15
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                lineNumber: 118,
                columnNumber: 122
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 118,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[19] = t10;
        $[20] = t13;
        $[21] = t8;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    return t16;
};
_c = ErrorState;
const NetworkErrorState = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5";
    }
    const { onRetry } = t0;
    let t1;
    if ($[1] !== onRetry) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ErrorState, {
            title: "Connection Error",
            message: "Unable to connect to our servers. Please check your internet connection and try again.",
            onRetry: onRetry
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 143,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[1] = onRetry;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
};
_c1 = NetworkErrorState;
const CampaignNotFoundState = ()=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ErrorState, {
            title: "Campaign Not Found",
            message: "The campaign you're looking for doesn't exist or has been removed. Browse other active campaigns below.",
            showRetry: false,
            showBackButton: true,
            backUrl: "/donor/dashboard"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 163,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
};
_c2 = CampaignNotFoundState;
const NoCampaignsState = ()=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5";
    }
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            opacity: 0,
            y: 20
        };
        t1 = {
            opacity: 1,
            y: 0
        };
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    let t2;
    let t3;
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "w-10 h-10 text-gray-400",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                    lineNumber: 201,
                    columnNumber: 203
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                lineNumber: 201,
                columnNumber: 108
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 201,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl font-bold text-gray-900 mb-4",
            children: "No Active Campaigns"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 202,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600 mb-8 leading-relaxed",
            children: "There are no active campaigns at the moment. Check back soon or explore other ways to make a difference."
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 203,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[3] = t2;
        $[4] = t3;
        $[5] = t4;
    } else {
        t2 = $[3];
        t3 = $[4];
        t4 = $[5];
    }
    let t5;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t0,
            animate: t1,
            className: "flex flex-col items-center justify-center min-h-[400px] px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center max-w-md",
                children: [
                    t2,
                    t3,
                    t4,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/donor/stories",
                                className: "block px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg text-center",
                                children: "Read Impact Stories"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                                lineNumber: 214,
                                columnNumber: 198
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/donor/profile",
                                className: "block px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 text-center",
                                children: "Update Your Profile"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                                lineNumber: 214,
                                columnNumber: 465
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                        lineNumber: 214,
                        columnNumber: 171
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                lineNumber: 214,
                columnNumber: 121
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 214,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    return t5;
};
_c3 = NoCampaignsState;
const LoadingState = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "74f78e1e5d6634dc4924b34be3717c6ce806da9920854f4afcaa128d03d222b5";
    }
    const { message: t1 } = t0;
    const message = t1 === undefined ? "Loading..." : t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 237,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    let t3;
    if ($[2] !== message) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center min-h-[400px] px-6",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-600",
                    children: message
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/components/ErrorStates.js",
                    lineNumber: 244,
                    columnNumber: 92
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/arealink/web/src/components/ErrorStates.js",
            lineNumber: 244,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[2] = message;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    return t3;
};
_c4 = LoadingState;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "ErrorState");
__turbopack_context__.k.register(_c1, "NetworkErrorState");
__turbopack_context__.k.register(_c2, "CampaignNotFoundState");
__turbopack_context__.k.register(_c3, "NoCampaignsState");
__turbopack_context__.k.register(_c4, "LoadingState");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/arealink/web/src/components/AidAssist.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AidAssist
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AidAssist() {
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [userRole, setUserRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 1,
            text: "Hello! I'm Area Link Assist. How can I help you today?",
            sender: "bot"
        }
    ]);
    // Update initial message based on user role
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AidAssist.useEffect": ()=>{
            if (userRole) {
                setMessages([
                    {
                        id: 1,
                        text: userRole === "ngo" ? "Hello! I'm Area Link Assist. I'm here to help you manage your campaigns, post impact updates, and maximize your NGO's impact on Area Link." : "Hello! I'm Area Link Assist. I'm here to help you discover campaigns, make donations, and see the impact of your contributions on Area Link.",
                        sender: "bot"
                    }
                ]);
            }
        }
    }["AidAssist.useEffect"], [
        userRole
    ]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isTyping, setIsTyping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showQuickQuestions, setShowQuickQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const messagesEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Pre-built questions and answers for different user types
    const donorQA = [
        {
            question: "How do I make a donation?",
            answer: "Browse the home page to find a cause you care about. Click 'Donate Now', select your amount, and choose your preferred payment method—we support Khalti for local payments and Stripe for international contributions."
        },
        {
            question: "Are the NGOs on this platform legitimate?",
            answer: "Absolutely. Every NGO on Area Link undergoes a rigorous manual verification process by our Admin team, which includes a review of their official PAN registration and legal documents before they are allowed to post campaigns."
        },
        {
            question: "How can I see where my money goes?",
            answer: "Visit the 'Stories of Impact' section in the navbar. NGOs post real-time updates with field photos and specific metrics (like families helped or supplies delivered) so you can track the direct results of your donation."
        },
        {
            question: "Can I get a record of my donations?",
            answer: "Yes. Your Donor Profile maintains a secure, complete history of every contribution you've made. You can view this at any time to see your total impact across all supported missions."
        },
        {
            question: "How do I contact support?",
            answer: "For any technical issues or formal inquiries, you can reach out to our team directly at teamaidlink@gmail.com. We typically respond within 24 hours."
        }
    ];
    const ngoQA = [
        {
            question: "Why is campaign deletion restricted?",
            answer: "To maintain financial transparency and audit integrity, any campaign that has received 'Completed' donations is locked in the system. This ensures that the financial history of our donors remains permanent and traceable."
        },
        {
            question: "How do I report back to my donors?",
            answer: "Go to the 'Impact' section in your dashboard. By posting 'Stories of Impact' with field photos and specific metrics (like families helped), you provide the transparency donors need to continue supporting your mission."
        },
        {
            question: "Can I adjust my campaign goal or details?",
            answer: "Yes. You can modify your title, description, and fundraising goal at any time through the 'Manage Campaigns' interface. The updates will be reflected instantly for all potential donors."
        },
        {
            question: "How do I engage with donor comments?",
            answer: "When a donor leaves a comment on your Impact Story, you can reply directly to them. This creates a meaningful connection and shows your organization's active commitment to the cause."
        },
        {
            question: "How do I update our organization's branding?",
            answer: "You can update your NGO's display picture and organization details in the 'Profile' section. Keeping your profile professional helps build trust with new donors visiting your campaigns."
        }
    ];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AidAssist.useEffect": ()=>{
            // Detect user role from localStorage
            const userData = localStorage.getItem("user");
            if (userData) {
                const user = JSON.parse(userData);
                setUserRole(user.role);
            }
        }
    }["AidAssist.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AidAssist.useEffect": ()=>{
            scrollToBottom();
        }
    }["AidAssist.useEffect"], [
        messages
    ]);
    // Get theme colors based on user role
    const getThemeColors = ()=>{
        if (userRole === "ngo") {
            return {
                primary: "green",
                primaryFrom: "from-green-600",
                primaryTo: "to-emerald-600",
                primaryBg: "bg-green-600",
                primaryHover: "hover:bg-green-700",
                primaryText: "text-green-600",
                primaryBorder: "border-green-600",
                primaryRing: "focus:ring-green-500",
                primaryFocus: "focus:border-green-500",
                lightBg: "bg-green-50",
                lightHover: "hover:bg-green-100",
                lightText: "text-green-700",
                lightBorder: "border-green-200",
                shadowColor: "hover:shadow-green-500/50"
            };
        } else if (userRole === "admin") {
            return {
                primary: "gray",
                primaryFrom: "from-gray-600",
                primaryTo: "to-gray-700",
                primaryBg: "bg-gray-600",
                primaryHover: "hover:bg-gray-700",
                primaryText: "text-gray-600",
                primaryBorder: "border-gray-600",
                primaryRing: "focus:ring-gray-500",
                primaryFocus: "focus:border-gray-500",
                lightBg: "bg-gray-700",
                lightHover: "hover:bg-gray-600",
                lightText: "text-gray-300",
                lightBorder: "border-gray-600",
                shadowColor: "hover:shadow-gray-500/50"
            };
        } else {
            return {
                primary: "blue",
                primaryFrom: "from-blue-600",
                primaryTo: "to-blue-700",
                primaryBg: "bg-blue-600",
                primaryHover: "hover:bg-blue-700",
                primaryText: "text-blue-600",
                primaryBorder: "border-blue-600",
                primaryRing: "focus:ring-blue-500",
                primaryFocus: "focus:border-blue-500",
                lightBg: "bg-blue-50",
                lightHover: "hover:bg-blue-100",
                lightText: "text-blue-700",
                lightBorder: "border-blue-200",
                shadowColor: "hover:shadow-blue-500/50"
            };
        }
    };
    const theme = getThemeColors();
    const scrollToBottom = ()=>{
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    };
    const handleQuickQuestion = (qa)=>{
        const userMessage = {
            id: Date.now(),
            text: qa.question,
            sender: "user"
        };
        setMessages((prev)=>[
                ...prev,
                userMessage
            ]);
        setIsTyping(true);
        setShowQuickQuestions(false); // Hide questions to make room for answer
        // Staggered response for professional feel and readability
        setTimeout(()=>{
            const botMessage = {
                id: Date.now() + 1,
                text: qa.answer,
                sender: "bot"
            };
            setMessages((prev_0)=>[
                    ...prev_0,
                    botMessage
                ]);
            setIsTyping(false);
        }, 800);
    };
    const handleSend = ()=>{
        if (!input.trim()) return;
        const userMessage_0 = {
            id: messages.length + 1,
            text: input,
            sender: "user"
        };
        setMessages([
            ...messages,
            userMessage_0
        ]);
        setInput("");
        setIsTyping(true);
        // Simulate bot response for custom questions
        setTimeout(()=>{
            const botResponses = [
                "Thank you for your question! I'm here to help you navigate Area Link. You can browse campaigns, make donations, or view impact stories.",
                "For more specific assistance, please check our help center or contact our support team.",
                "Is there anything specific about Area Link you'd like to know more about?",
                "I'm here to help! Feel free to ask any questions about using the platform."
            ];
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
            const botMessage_0 = {
                id: Date.now() + 2,
                text: randomResponse,
                sender: "bot"
            };
            setMessages((prev_1)=>[
                    ...prev_1,
                    botMessage_0
                ]);
            setIsTyping(false);
        }, 1500);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                initial: {
                    scale: 0
                },
                animate: {
                    scale: 1
                },
                whileHover: {
                    scale: 1.1
                },
                whileTap: {
                    scale: 0.9
                },
                onClick: ()=>setIsOpen(!isOpen),
                className: `fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r ${theme.primaryFrom} ${theme.primaryTo} text-white rounded-full shadow-2xl flex items-center justify-center z-50 ${theme.shadowColor} transition-all`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "w-6 h-6",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: "2",
                        d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    }, void 0, false, {
                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                    lineNumber: 191,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                lineNumber: 182,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                    },
                    className: "fixed bottom-24 right-8 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `bg-gradient-to-r ${theme.primaryFrom} ${theme.primaryTo} text-white p-4 rounded-t-2xl flex items-center justify-between`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-6 h-6",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                    lineNumber: 216,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 215,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                            lineNumber: 214,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-semibold",
                                                    children: "Area Link Assist"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                    lineNumber: 220,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs opacity-90",
                                                    children: "Online"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                    lineNumber: 221,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                            lineNumber: 219,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsOpen(false),
                                    className: "w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-5 h-5",
                                        fill: "none",
                                        stroke: "currentColor",
                                        viewBox: "0 0 24 24",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: "2",
                                            d: "M6 18L18 6M6 6l12 12"
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                            lineNumber: 226,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 225,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                    lineNumber: 224,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none'
                            },
                            className: "jsx-b074f2fc9007dd1c" + " " + "flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    id: "b074f2fc9007dd1c",
                                    children: ".scrollbar-hide.jsx-b074f2fc9007dd1c::-webkit-scrollbar{display:none}"
                                }, void 0, false, void 0, this),
                                messages.map((message)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-b074f2fc9007dd1c" + " " + `flex ${message.sender === "user" ? "justify-end" : "justify-start"}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-b074f2fc9007dd1c" + " " + `max-w-[80%] rounded-2xl px-4 py-2 ${message.sender === "user" ? `${theme.primaryBg} text-white` : "bg-gray-100 text-gray-900"}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "jsx-b074f2fc9007dd1c" + " " + "text-sm",
                                                children: message.text
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 243,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                            lineNumber: 242,
                                            columnNumber: 19
                                        }, this)
                                    }, message.id, false, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 241,
                                        columnNumber: 40
                                    }, this)),
                                isTyping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-b074f2fc9007dd1c" + " " + "flex justify-start",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-b074f2fc9007dd1c" + " " + "bg-gray-100 rounded-2xl px-4 py-3 flex gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                                animate: {
                                                    opacity: [
                                                        0.3,
                                                        1,
                                                        0.3
                                                    ]
                                                },
                                                transition: {
                                                    repeat: Infinity,
                                                    duration: 1
                                                },
                                                className: "w-1.5 h-1.5 bg-gray-400 rounded-full"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 250,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                                animate: {
                                                    opacity: [
                                                        0.3,
                                                        1,
                                                        0.3
                                                    ]
                                                },
                                                transition: {
                                                    repeat: Infinity,
                                                    duration: 1,
                                                    delay: 0.2
                                                },
                                                className: "w-1.5 h-1.5 bg-gray-400 rounded-full"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 256,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                                animate: {
                                                    opacity: [
                                                        0.3,
                                                        1,
                                                        0.3
                                                    ]
                                                },
                                                transition: {
                                                    repeat: Infinity,
                                                    duration: 1,
                                                    delay: 0.4
                                                },
                                                className: "w-1.5 h-1.5 bg-gray-400 rounded-full"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 263,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 249,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                    lineNumber: 248,
                                    columnNumber: 28
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    children: userRole && showQuickQuestions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        layout: true,
                                        initial: {
                                            opacity: 0,
                                            y: 20
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: 20
                                        },
                                        className: "mt-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "jsx-b074f2fc9007dd1c" + " " + "text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1",
                                                children: "Suggested Questions"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 285,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-b074f2fc9007dd1c" + " " + "space-y-2 pb-2",
                                                children: (userRole === "ngo" ? ngoQA : donorQA).map((qa_0, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>handleQuickQuestion(qa_0),
                                                        className: "jsx-b074f2fc9007dd1c" + " " + `w-full text-left text-xs ${theme.lightBg} ${theme.lightHover} ${theme.lightText} rounded-xl px-4 py-3 transition-all border ${theme.lightBorder} font-semibold shadow-sm hover:translate-x-1`,
                                                        children: qa_0.question
                                                    }, index, false, {
                                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                        lineNumber: 287,
                                                        columnNumber: 84
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 286,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 275,
                                        columnNumber: 52
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                    lineNumber: 274,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: messagesEndRef,
                                    className: "jsx-b074f2fc9007dd1c"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                    lineNumber: 294,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                            lineNumber: 232,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: input,
                                        onChange: (e)=>setInput(e.target.value),
                                        onFocus: ()=>{
                                            setShowQuickQuestions(true);
                                            setTimeout(scrollToBottom, 250); // Increased delay for all 5 to render
                                        },
                                        onKeyPress: (e_0)=>e_0.key === "Enter" && handleSend(),
                                        placeholder: "Click for questions...",
                                        className: `flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 ${theme.primaryRing} ${theme.primaryFocus} outline-none transition bg-white shadow-inner`
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 299,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleSend,
                                        className: `px-4 py-3 ${theme.primaryBg} text-white rounded-xl ${theme.primaryHover} transition shadow-lg flex items-center justify-center`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-5 h-5",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                                lineNumber: 305,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                            lineNumber: 304,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                        lineNumber: 303,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                                lineNumber: 298,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/arealink/web/src/components/AidAssist.js",
                            lineNumber: 297,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/arealink/web/src/components/AidAssist.js",
                    lineNumber: 198,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/components/AidAssist.js",
                lineNumber: 197,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(AidAssist, "sg6pHsvEVa0v+ezfJb0LKR1EHfA=");
_c = AidAssist;
var _c;
__turbopack_context__.k.register(_c, "AidAssist");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/arealink/web/src/components/DonorNavbar.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DonorNavbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function DonorNavbar() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "3871f2e5c8ac0db11f57e855139b94ccaa173803bd32c39b9f3da26771d9d0d3") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3871f2e5c8ac0db11f57e855139b94ccaa173803bd32c39b9f3da26771d9d0d3";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showLogoutConfirm, setShowLogoutConfirm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showDropdown, setShowDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "DonorNavbar[useEffect()]": ()=>{
                const userData = localStorage.getItem("user");
                if (userData) {
                    setUser(JSON.parse(userData));
                }
                const root = window.document.documentElement;
                const initialColorValue = localStorage.getItem("theme");
                if (initialColorValue === "dark") {
                    setIsDarkMode(true);
                    root.classList.add("dark");
                } else {
                    setIsDarkMode(false);
                    root.classList.remove("dark");
                }
                const handleClickOutside = {
                    "DonorNavbar[useEffect() > handleClickOutside]": (event)=>{
                        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                            setShowDropdown(false);
                        }
                    }
                }["DonorNavbar[useEffect() > handleClickOutside]"];
                document.addEventListener("mousedown", handleClickOutside);
                return ()=>document.removeEventListener("mousedown", handleClickOutside);
            }
        })["DonorNavbar[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[3] !== isDarkMode) {
        t2 = ({
            "DonorNavbar[toggleDarkMode]": ()=>{
                const root_0 = window.document.documentElement;
                if (isDarkMode) {
                    setIsDarkMode(false);
                    root_0.classList.remove("dark");
                    localStorage.setItem("theme", "light");
                } else {
                    setIsDarkMode(true);
                    root_0.classList.add("dark");
                    localStorage.setItem("theme", "dark");
                }
            }
        })["DonorNavbar[toggleDarkMode]"];
        $[3] = isDarkMode;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const toggleDarkMode = t2;
    let t3;
    if ($[5] !== router) {
        t3 = ({
            "DonorNavbar[handleLogout]": ()=>{
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                router.push("/auth/login");
            }
        })["DonorNavbar[handleLogout]"];
        $[5] = router;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const handleLogout = t3;
    let t4;
    if ($[7] !== pathname) {
        t4 = ({
            "DonorNavbar[isActive]": (path)=>pathname === path
        })["DonorNavbar[isActive]"];
        $[7] = pathname;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const isActive = t4;
    let t5;
    if ($[9] !== isActive) {
        t5 = ({
            "DonorNavbar[getNavLinkClass]": (path_0)=>isActive(path_0) ? "px-4 py-2 font-medium transition-all duration-200 relative text-blue-600 dark:text-blue-400" : "px-4 py-2 font-medium transition-all duration-200 relative text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
        })["DonorNavbar[getNavLinkClass]"];
        $[9] = isActive;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const getNavLinkClass = t5;
    let t6;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-2xl font-black tracking-tight text-blue-700 dark:text-blue-500",
            children: "Area"
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 121,
            columnNumber: 10
        }, this);
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/donor/dashboard",
            className: "flex items-center gap-3 group",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative inline-flex items-end gap-0 select-none",
                children: [
                    t6,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative text-2xl font-black tracking-tight text-green-600 dark:text-green-400",
                        children: [
                            "Link",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute -bottom-1 left-0 w-full h-0.5 rounded-full bg-gradient-to-r from-green-500 to-blue-500 opacity-60"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 128,
                                columnNumber: 254
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 128,
                        columnNumber: 153
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                lineNumber: 128,
                columnNumber: 82
            }, this)
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 128,
            columnNumber: 10
        }, this);
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== getNavLinkClass || $[14] !== isActive) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "hidden md:flex items-center gap-6",
            children: [
                {
                    path: "/donor/dashboard",
                    label: "Dashboard"
                },
                {
                    path: "/donor/explore",
                    label: "Explore"
                },
                {
                    path: "/donor/stories",
                    label: "Stories"
                }
            ].map({
                "DonorNavbar[(anonymous)()]": (link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: link.path,
                            className: getNavLinkClass(link.path),
                            children: [
                                link.label,
                                isActive(link.path) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                    layoutId: "activeTab",
                                    className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                    lineNumber: 145,
                                    columnNumber: 187
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                            lineNumber: 145,
                            columnNumber: 89
                        }, this)
                    }, link.path, false, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 145,
                        columnNumber: 47
                    }, this)
            }["DonorNavbar[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 135,
            columnNumber: 10
        }, this);
        $[13] = getNavLinkClass;
        $[14] = isActive;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] !== isDarkMode || $[17] !== showDropdown || $[18] !== toggleDarkMode || $[19] !== user) {
        t9 = user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            ref: dropdownRef,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "DonorNavbar[<button>.onClick]": ()=>setShowDropdown(!showDropdown)
                    }["DonorNavbar[<button>.onClick]"],
                    className: "flex items-center gap-3 text-left focus:outline-none group px-3 py-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition",
                    children: [
                        user.profilePicture ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: user.profilePicture,
                            alt: "Profile",
                            className: "w-10 h-10 rounded-full object-cover border-2 border-transparent group-hover:border-blue-100 dark:group-hover:border-blue-800 shadow-sm"
                        }, void 0, false, {
                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                            lineNumber: 157,
                            columnNumber: 212
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 dark:from-blue-700 dark:to-purple-900 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm border-2 border-transparent group-hover:border-blue-200 dark:group-hover:border-blue-800",
                            children: user.name?.charAt(0).toUpperCase() || "D"
                        }, void 0, false, {
                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                            lineNumber: 157,
                            columnNumber: 409
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden sm:flex flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[10px] uppercase tracking-widest text-gray-400 dark:text-slate-500 font-bold group-hover:text-blue-500 dark:group-hover:text-blue-400 transition",
                                    children: "Donor Account"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                    lineNumber: 157,
                                    columnNumber: 785
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-300 transition",
                                            children: user.name || "User"
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                            lineNumber: 157,
                                            columnNumber: 1010
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: `w-4 h-4 text-gray-400 dark:text-slate-500 transition-transform duration-200 ${showDropdown ? "rotate-180 text-blue-600 dark:text-blue-400" : "group-hover:text-blue-500 dark:group-hover:text-blue-400"}`,
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M19 9l-7 7-7-7"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 157,
                                                columnNumber: 1440
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                            lineNumber: 157,
                                            columnNumber: 1166
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                    lineNumber: 157,
                                    columnNumber: 967
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                            lineNumber: 157,
                            columnNumber: 744
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                    lineNumber: 155,
                    columnNumber: 62
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    children: showDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10,
                            scale: 0.95
                        },
                        animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1
                        },
                        exit: {
                            opacity: 0,
                            y: 10,
                            scale: 0.95
                        },
                        transition: {
                            duration: 0.2
                        },
                        className: "absolute right-0 mt-3 w-64 bg-white dark:bg-[#1e293b] rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-gray-100 dark:border-slate-700 py-3 z-50 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-5 pb-3 mb-2 border-b border-gray-100 dark:border-slate-700/50 sm:hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500",
                                        children: "Signed in as"
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 171,
                                        columnNumber: 333
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-bold text-gray-900 dark:text-white truncate",
                                        children: user.email
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 171,
                                        columnNumber: 430
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 171,
                                columnNumber: 241
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col px-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/donor/profile",
                                        onClick: {
                                            "DonorNavbar[<Link>.onClick]": ()=>setShowDropdown(false)
                                        }["DonorNavbar[<Link>.onClick]"],
                                        className: "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-4 h-4",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                    lineNumber: 173,
                                                    columnNumber: 335
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 173,
                                                columnNumber: 256
                                            }, this),
                                            "Profile"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 171,
                                        columnNumber: 560
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/donor/profile",
                                        onClick: {
                                            "DonorNavbar[<Link>.onClick]": ()=>setShowDropdown(false)
                                        }["DonorNavbar[<Link>.onClick]"],
                                        className: "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-4 h-4",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                        lineNumber: 175,
                                                        columnNumber: 335
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                        lineNumber: 175,
                                                        columnNumber: 892
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 175,
                                                columnNumber: 256
                                            }, this),
                                            "Settings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 173,
                                        columnNumber: 496
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-gray-100 dark:border-slate-700/50 my-1"
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 175,
                                        columnNumber: 1019
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer",
                                        onClick: {
                                            "DonorNavbar[<div>.onClick]": (e)=>{
                                                e.stopPropagation();
                                                toggleDarkMode();
                                            }
                                        }["DonorNavbar[<div>.onClick]"],
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    isDarkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-4 h-4 text-blue-400",
                                                        fill: "currentColor",
                                                        viewBox: "0 0 20 20",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                            lineNumber: 180,
                                                            columnNumber: 180
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                        lineNumber: 180,
                                                        columnNumber: 101
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-4 h-4 text-yellow-500",
                                                        fill: "currentColor",
                                                        viewBox: "0 0 20 20",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            fillRule: "evenodd",
                                                            d: "M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z",
                                                            clipRule: "evenodd"
                                                        }, void 0, false, {
                                                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                            lineNumber: 180,
                                                            columnNumber: 348
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                        lineNumber: 180,
                                                        columnNumber: 267
                                                    }, this),
                                                    "Dark Mode"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 180,
                                                columnNumber: 46
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${isDarkMode ? "bg-blue-600" : "bg-gray-300"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${isDarkMode ? "translate-x-5" : "translate-x-0"}`
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                    lineNumber: 180,
                                                    columnNumber: 1146
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 180,
                                                columnNumber: 921
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 175,
                                        columnNumber: 1093
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-gray-100 dark:border-slate-700/50 my-1"
                                    }, void 0, false, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 180,
                                        columnNumber: 1359
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "DonorNavbar[<button>.onClick]": ()=>{
                                                setShowDropdown(false);
                                                setShowLogoutConfirm(true);
                                            }
                                        }["DonorNavbar[<button>.onClick]"],
                                        className: "w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm font-bold text-gray-700 dark:text-slate-200 hover:text-red-700 dark:hover:text-red-400 rounded-xl transition",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-4 h-4",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                    lineNumber: 185,
                                                    columnNumber: 341
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                                lineNumber: 185,
                                                columnNumber: 262
                                            }, this),
                                            "Logout"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                        lineNumber: 180,
                                        columnNumber: 1433
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 171,
                                columnNumber: 524
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 157,
                        columnNumber: 1589
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                    lineNumber: 157,
                    columnNumber: 1555
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 155,
            columnNumber: 18
        }, this);
        $[16] = isDarkMode;
        $[17] = showDropdown;
        $[18] = toggleDarkMode;
        $[19] = user;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    let t10;
    if ($[21] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4",
            children: t9
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 196,
            columnNumber: 11
        }, this);
        $[21] = t9;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] !== t10 || $[24] !== t8) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-6 py-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    t7,
                    t8,
                    t10
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                lineNumber: 204,
                columnNumber: 56
            }, this)
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 204,
            columnNumber: 11
        }, this);
        $[23] = t10;
        $[24] = t8;
        $[25] = t11;
    } else {
        t11 = $[25];
    }
    let t12;
    if ($[26] !== handleLogout || $[27] !== showLogoutConfirm) {
        t12 = showLogoutConfirm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 dark:bg-black/60 backdrop-blur-sm",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    scale: 0.9,
                    opacity: 0,
                    y: 20
                },
                animate: {
                    scale: 1,
                    opacity: 1,
                    y: 0
                },
                exit: {
                    scale: 0.9,
                    opacity: 0,
                    y: 20
                },
                className: "bg-white dark:bg-[#1e293b] rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-gray-100 dark:border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "w-8 h-8 text-red-500 dark:text-red-400",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: "2",
                                d: "M12 15v2m0 0v2m0-2h2m-2 0h-2m3.342-11.035a5 5 0 01.096 7.039m-9.176 0a5 5 0 01.096-7.039m7.92 10.367a11.963 11.963 0 01-3.18 1.028m-2.28 0a11.963 11.963 0 01-3.18-1.028"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 225,
                                columnNumber: 377
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                            lineNumber: 225,
                            columnNumber: 267
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 225,
                        columnNumber: 152
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-bold text-gray-900 dark:text-white mb-2",
                        children: "Logging out?"
                    }, void 0, false, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 225,
                        columnNumber: 631
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-500 dark:text-slate-400 mb-8 font-medium",
                        children: "Are you sure you want to end your session? You'll need to login again to make further donations."
                    }, void 0, false, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 225,
                        columnNumber: 717
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleLogout,
                                className: "w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-red-200 dark:shadow-none",
                                children: "Yes, Log me out"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 225,
                                columnNumber: 920
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "DonorNavbar[<button>.onClick]": ()=>setShowLogoutConfirm(false)
                                }["DonorNavbar[<button>.onClick]"],
                                className: "w-full py-3.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300 rounded-xl font-bold transition-all border border-transparent dark:border-slate-700",
                                children: "Stay Logged In"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                                lineNumber: 225,
                                columnNumber: 1118
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                        lineNumber: 225,
                        columnNumber: 883
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
                lineNumber: 213,
                columnNumber: 157
            }, this)
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 213,
            columnNumber: 32
        }, this);
        $[26] = handleLogout;
        $[27] = showLogoutConfirm;
        $[28] = t12;
    } else {
        t12 = $[28];
    }
    let t13;
    if ($[29] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: t12
        }, void 0, false, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 236,
            columnNumber: 11
        }, this);
        $[29] = t12;
        $[30] = t13;
    } else {
        t13 = $[30];
    }
    let t14;
    if ($[31] !== t11 || $[32] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: "bg-white dark:bg-[#0f172a] shadow-sm dark:shadow-none border-b border-gray-100 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300",
            children: [
                t11,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/arealink/web/src/components/DonorNavbar.js",
            lineNumber: 244,
            columnNumber: 11
        }, this);
        $[31] = t11;
        $[32] = t13;
        $[33] = t14;
    } else {
        t14 = $[33];
    }
    return t14;
}
_s(DonorNavbar, "OiiHZc+J+vGIY7vsVGlPXhNEHRo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = DonorNavbar;
var _c;
__turbopack_context__.k.register(_c, "DonorNavbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/arealink/web/src/app/donor/explore/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExploreCampaigns
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$ErrorStates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/src/components/ErrorStates.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$AidAssist$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/src/components/AidAssist.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$DonorNavbar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/arealink/web/src/components/DonorNavbar.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function ExploreCampaigns() {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [campaigns, setCampaigns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All Categories");
    const [selectedUrgency, setSelectedUrgency] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All Urgency");
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const fetchCampaigns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ExploreCampaigns.useCallback[fetchCampaigns]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const API_URL = ("TURBOPACK compile-time value", "http://localhost:5055/api") || "http://localhost:5000/api";
                const BASE_URL = ("TURBOPACK compile-time value", "http://localhost:3000") || "http://localhost:5000";
                const response = await fetch(`${API_URL}/campaigns`);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                if (data.success && data.campaigns) {
                    setCampaigns(data.campaigns.map({
                        "ExploreCampaigns.useCallback[fetchCampaigns]": (c)=>({
                                id: c._id,
                                image: c.image ? c.image.startsWith("data:") ? c.image : c.image.startsWith("http") ? c.image : `${BASE_URL}${c.image}` : "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
                                urgency: c.urgency,
                                organization: c.ngo?.organizationName || "NGO",
                                verified: c.ngo?.isVerified || false,
                                title: c.title,
                                location: c.location,
                                date: new Date(c.createdAt).toLocaleDateString(),
                                description: c.description,
                                raised: c.raised || 0,
                                goal: c.goal,
                                donors: c.donors || 0,
                                category: c.category,
                                status: c.status || "Active"
                            })
                    }["ExploreCampaigns.useCallback[fetchCampaigns]"]));
                } else {
                    setCampaigns([]);
                }
            } catch (err) {
                console.error(err);
                if (err.name === "TypeError" && err.message.includes("Failed to fetch")) setError("network");
                else setError("general");
            } finally{
                setLoading(false);
            }
        }
    }["ExploreCampaigns.useCallback[fetchCampaigns]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExploreCampaigns.useEffect": ()=>{
            const userData = localStorage.getItem("user");
            if (!userData) {
                router.push("/auth/login");
                return;
            }
            const u = JSON.parse(userData);
            if (u.role === "admin") {
                router.push("/admin/dashboard");
                return;
            }
            if (u.role !== "donor") {
                router.push("/auth/login");
                return;
            }
            setUser(u);
            fetchCampaigns();
        }
    }["ExploreCampaigns.useEffect"], [
        router,
        fetchCampaigns
    ]);
    const filtered = campaigns.filter((c_0)=>{
        const q = searchQuery.toLowerCase();
        const matchSearch = c_0.title.toLowerCase().includes(q) || c_0.organization.toLowerCase().includes(q) || c_0.location.toLowerCase().includes(q);
        const matchCat = selectedCategory === "All Categories" || c_0.category === selectedCategory;
        const matchUrg = selectedUrgency === "All Urgency" || c_0.urgency === selectedUrgency;
        return matchSearch && matchCat && matchUrg;
    });
    if (error === "network") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-slate-50 dark:bg-[#0f172a] font-sans transition-colors duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$ErrorStates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorState"], {
                title: "Connection Error",
                message: "Unable to connect. Check your internet and try again.",
                onRetry: fetchCampaigns
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 80,
                columnNumber: 136
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$AidAssist$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 80,
                columnNumber: 264
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
        lineNumber: 80,
        columnNumber: 35
    }, this);
    if (error === "general") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-slate-50 dark:bg-[#0f172a] font-sans transition-colors duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$ErrorStates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorState"], {
                title: "Error Loading Campaigns",
                message: "Something went wrong. Please try again.",
                onRetry: fetchCampaigns
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 81,
                columnNumber: 136
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$AidAssist$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 81,
                columnNumber: 257
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
        lineNumber: 81,
        columnNumber: 35
    }, this);
    if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-slate-50 dark:bg-[#0f172a] font-sans transition-colors duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$ErrorStates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LoadingState"], {
                message: "Loading campaigns…"
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 82,
                columnNumber: 124
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$AidAssist$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 82,
                columnNumber: 169
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
        lineNumber: 82,
        columnNumber: 23
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-slate-50 dark:bg-[#0f172a] font-sans transition-colors duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$DonorNavbar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-[#0f172a] pt-12 pb-16 border-b border-gray-100 dark:border-slate-800/60 transition-colors duration-300",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        className: "mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-blue-600 dark:text-blue-400 font-black text-xs uppercase tracking-widest bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full mb-3 inline-block shadow-sm",
                                children: "Explore"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-3xl md:text-5xl font-black text-blue-950 dark:text-white tracking-tight mt-2",
                                children: "Browse Campaigns"
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-500 dark:text-slate-400 font-medium text-lg mt-3 max-w-2xl",
                                children: "Filter through verified organizations and critical needs. Find a cause that speaks to you and make a direct impact where it matters most."
                            }, void 0, false, {
                                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                lineNumber: 100,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                    lineNumber: 88,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-slate-50 dark:bg-[#0f172a] py-12 transition-colors duration-300",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white dark:bg-slate-800 rounded-[20px] shadow-sm border border-gray-200 dark:border-slate-700/80 p-5 mb-10 flex flex-col md:flex-row gap-4 sticky top-20 z-40 transition-colors duration-300",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            }, void 0, false, {
                                                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                lineNumber: 115,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            placeholder: "Search campaigns, NGOs, or locations…",
                                            value: searchQuery,
                                            onChange: (e)=>setSearchQuery(e.target.value),
                                            className: "w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50 dark:bg-slate-900 transition-colors"
                                        }, void 0, false, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 117,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            value: selectedCategory,
                                            onChange: (e_0)=>setSelectedCategory(e_0.target.value),
                                            className: "px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 text-sm font-semibold text-gray-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50 dark:bg-slate-900 transition-colors cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "All Categories"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 121,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "Disaster Relief"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 122,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "Education"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 123,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "Healthcare"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 124,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "Environment"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 125,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            value: selectedUrgency,
                                            onChange: (e_1)=>setSelectedUrgency(e_1.target.value),
                                            className: "px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 text-sm font-semibold text-gray-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50 dark:bg-slate-900 transition-colors cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "All Urgency"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 128,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "HIGH"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 129,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "MEDIUM"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 130,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: "LOW"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 131,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 127,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                            lineNumber: 112,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-end mb-6 px-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-gray-900 dark:text-white tracking-tight",
                                    children: "Active Opportunities"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 137,
                                    columnNumber: 14
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-bold bg-gray-200 dark:bg-slate-800 px-3 py-1 rounded-full text-gray-600 dark:text-slate-300 shadow-sm border border-transparent dark:border-slate-700",
                                    children: [
                                        filtered.length,
                                        " found"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 138,
                                    columnNumber: 14
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this),
                        filtered.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white dark:bg-slate-800 rounded-[24px] border border-gray-100 dark:border-slate-700 shadow-sm p-20 text-center transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-inner dark:shadow-none border border-transparent dark:border-blue-800/30",
                                    children: "🔍"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 145,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-2xl font-black text-gray-900 dark:text-white mb-2",
                                    children: "No matching campaigns"
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-500 dark:text-slate-400 font-medium text-lg",
                                    children: "Adjust your search or filters to find more opportunities."
                                }, void 0, false, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 147,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                            lineNumber: 144,
                            columnNumber: 36
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
                            children: filtered.map((c_1, i)=>{
                                const pct = Math.min(Math.round(c_1.raised / c_1.goal * 100), 100);
                                const isCompleted = c_1.status === "Completed";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        y: 15
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        delay: i * 0.05
                                    },
                                    className: "bg-white dark:bg-slate-800 rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] overflow-hidden border border-gray-100 dark:border-slate-700/80 group transition-all duration-300 flex flex-col hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative h-52 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: c_1.image,
                                                    alt: c_1.title,
                                                    className: "w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 162,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-t from-gray-900/40 dark:from-gray-900/70 to-transparent"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 163,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `absolute top-4 right-4 text-[10px] font-black px-3 py-1.5 rounded-full border uppercase tracking-widest shadow-sm backdrop-blur-md ${c_1.urgency === 'HIGH' ? 'text-red-700 dark:text-red-300 border-red-100 dark:border-red-900/50 bg-white/90 dark:bg-slate-900/90' : 'text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-600 bg-white/90 dark:bg-slate-900/90'}`,
                                                    children: [
                                                        c_1.urgency,
                                                        " Priority"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 164,
                                                    columnNumber: 23
                                                }, this),
                                                isCompleted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute top-4 left-4 bg-green-600 dark:bg-green-600/90 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md backdrop-blur-md",
                                                    children: "✓ Completed"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 167,
                                                    columnNumber: 39
                                                }, this),
                                                !isCompleted && c_1.verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute bottom-4 left-4 font-bold bg-green-500/90 dark:bg-green-600/80 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm",
                                                    children: "Verified NGO"
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 170,
                                                    columnNumber: 56
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 161,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-6 flex flex-col flex-grow",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-black tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-2 truncate",
                                                    children: c_1.organization
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 175,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-xl font-extrabold text-gray-900 dark:text-white line-clamp-2 mb-3 leading-snug",
                                                    children: c_1.title
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 176,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-500 dark:text-slate-400 line-clamp-2 mb-6 leading-relaxed font-medium",
                                                    children: c_1.description
                                                }, void 0, false, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 177,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-xs font-bold text-gray-900 dark:text-slate-300 mb-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "NPR ",
                                                                        c_1.raised.toLocaleString(),
                                                                        " raised"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                                    lineNumber: 180,
                                                                    columnNumber: 28
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-blue-600 dark:text-blue-400",
                                                                    children: [
                                                                        pct,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                                    lineNumber: 181,
                                                                    columnNumber: 28
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                            lineNumber: 179,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-6",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "bg-blue-600 dark:bg-blue-500 h-2 rounded-full shadow-sm transition-all duration-500",
                                                                style: {
                                                                    width: `${pct}%`
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                                lineNumber: 184,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                            lineNumber: 183,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: `/donor/campaigns/${c_1.id}`,
                                                            className: "block w-full py-3.5 bg-slate-50 dark:bg-slate-700/50 hover:bg-blue-600 dark:hover:bg-blue-600 text-gray-700 dark:text-slate-300 hover:text-white dark:hover:text-white font-bold rounded-xl transition-colors shadow-sm text-center text-sm border border-gray-200 dark:border-slate-600 hover:border-transparent dark:hover:border-transparent",
                                                            children: "View Details"
                                                        }, void 0, false, {
                                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                            lineNumber: 188,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                                    lineNumber: 178,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                            lineNumber: 174,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, c_1.id, true, {
                                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                                    lineNumber: 152,
                                    columnNumber: 20
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                            lineNumber: 148,
                            columnNumber: 22
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                    lineNumber: 109,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$src$2f$components$2f$AidAssist$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
                lineNumber: 199,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/arealink/web/src/app/donor/explore/page.js",
        lineNumber: 83,
        columnNumber: 10
    }, this);
}
_s(ExploreCampaigns, "rLvhWUwseTedzYVLx+JvVv/ToXg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$arealink$2f$web$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ExploreCampaigns;
var _c;
__turbopack_context__.k.register(_c, "ExploreCampaigns");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=arealink_web_src_187a25e3._.js.map
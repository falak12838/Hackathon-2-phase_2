(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/auth-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authClient",
    ()=>authClient,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$react$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/client/react/index.mjs [app-client] (ecmascript) <locals>");
;
// Create the BetterAuth client
const betterAuthClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$react$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAuthClient"])({
    baseURL: ("TURBOPACK compile-time value", "http://localhost:3000") || 'http://localhost:3000',
    fetchOptions: {
    }
});
// Create a custom auth client that works with the backend's JWT system
class BackendAuthClient {
    token = null;
    userId = null;
    constructor(){
        // Initialize from localStorage if available
        if ("TURBOPACK compile-time truthy", 1) {
            this.token = localStorage.getItem('better-auth-session-token');
            this.userId = localStorage.getItem('backend_user_id');
        }
    }
    // signIn should be an object with methods like BetterAuth
    signIn = {
        email: async (params)=>{
            return this.doSignIn(params.email, params.password);
        }
    };
    async doSignIn(email, password) {
        try {
            // Authenticate with BetterAuth
            const betterAuthResult = await betterAuthClient.signIn.email({
                email,
                password,
                callbackURL: '/dashboard'
            });
            if (betterAuthResult.error) {
                return {
                    data: null,
                    error: betterAuthResult.error
                };
            }
            // Store the BetterAuth session token to use with backend API
            if (betterAuthResult.data?.token) {
                // Store the BetterAuth token to be used with backend API
                this.setBackendToken(betterAuthResult.data.token, betterAuthResult.data.user.id);
            }
            return betterAuthResult;
        } catch (error) {
            console.error('Sign in error:', error);
            return {
                data: null,
                error: {
                    message: 'Sign in failed'
                }
            };
        }
    }
    async getSession() {
        try {
            // Get session from BetterAuth
            const sessionResult = await betterAuthClient.getSession();
            if (sessionResult.data?.user?.id) {
                // Return session data in the format expected by the backend
                return {
                    data: {
                        user: sessionResult.data.user,
                        accessToken: this.token
                    },
                    error: null
                };
            }
            return {
                data: null,
                error: {
                    message: 'No active session'
                }
            };
        } catch (error) {
            console.error('Get session error:', error);
            return {
                data: null,
                error: {
                    message: 'Failed to get session'
                }
            };
        }
    }
    signOut = async ()=>{
        // Sign out from BetterAuth
        await betterAuthClient.signOut();
        // Clear backend token
        this.token = null;
        this.userId = null;
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.removeItem('better-auth-session-token');
            localStorage.removeItem('backend_user_id');
        }
    };
    // Method to set backend token
    setBackendToken(token, userId) {
        this.token = token;
        this.userId = userId;
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.setItem('better-auth-session-token', token);
            localStorage.setItem('backend_user_id', userId);
        }
    }
    // Method to get BetterAuth session token for backend API
    async getBackendToken() {
        try {
            // Get BetterAuth session
            const sessionResult = await betterAuthClient.getSession();
            if (sessionResult.data?.token) {
                // BetterAuth session tokens are JWTs that can be verified by the backend
                // Store the token for use with backend API
                this.setBackendToken(sessionResult.data.token, sessionResult.data.user.id);
                return sessionResult.data.token;
            }
            return null;
        } catch (error) {
            console.error('Error getting backend token:', error);
            return null;
        }
    }
}
const authClient = new BackendAuthClient();
const __TURBOPACK__default__export__ = authClient;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/auth/ClientProviderWrapper.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ClientProviderWrapper,
    "useAuthClient",
    ()=>useAuthClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth-client.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
// Create context for the auth client
const AuthClientContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function ClientProviderWrapper({ children }) {
    _s();
    const [initialized, setInitialized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ClientProviderWrapper.useEffect": ()=>{
            // Initialize auth client if needed
            setInitialized(true);
        }
    }["ClientProviderWrapper.useEffect"], []);
    if (!initialized) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "Loading..."
        }, void 0, false, {
            fileName: "[project]/app/components/auth/ClientProviderWrapper.tsx",
            lineNumber: 22,
            columnNumber: 12
        }, this); // Or a proper loading component
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthClientContext.Provider, {
        value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"],
        children: children
    }, void 0, false, {
        fileName: "[project]/app/components/auth/ClientProviderWrapper.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(ClientProviderWrapper, "Kqi3FOcoZthoTYGDbMGQxPYNq5w=");
_c = ClientProviderWrapper;
function useAuthClient() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthClientContext);
    if (!context) {
        throw new Error('useAuthClient must be used within a ClientProviderWrapper');
    }
    return context;
}
_s1(useAuthClient, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ClientProviderWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_3631a146._.js.map
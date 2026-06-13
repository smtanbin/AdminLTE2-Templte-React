import { serve } from "bun";
import index from "./index.html";
import CryptoAuth from "@magestica/crypto_auth";

const cryptoAuth = new CryptoAuth("std-portal-secret-key-12345");
const ADMIN_PASSWORD_HASH = cryptoAuth.generatePassword("admin");

const menuGroups = [
    {
        title: "Core Banking",
        icon: "fa fa-bank",
        key: "core",
        items: [
            { name: "Dashboard", path: "/dashboard", icon: "fa fa-dashboard" },
            { name: "Accounts", path: "/accounts", icon: "fa fa-bank" },
            { name: "Customers", path: "/customers", icon: "fa fa-users" },
            { name: "Transactions", path: "/transactions", icon: "fa fa-exchange" },
            { name: "Loans", path: "/loans", icon: "fa fa-money" },
            { name: "Deposits", path: "/deposits", icon: "fa fa-pie-chart" },
            { name: "Treasury", path: "/treasury", icon: "fa fa-briefcase" },
            { name: "Finance", path: "/finance", icon: "fa fa-calculator" }
        ]
    },
    {
        title: "Operations",
        icon: "fa fa-cogs",
        key: "ops",
        items: [
            { name: "Cards", path: "/cards", icon: "fa fa-credit-card" },
            { name: "Branches", path: "/branches", icon: "fa fa-building" },
            { name: "ATMs", path: "/atms", icon: "fa fa-desktop" },
            { name: "Merchants", path: "/merchants", icon: "fa fa-shopping-cart" },
            { name: "Approvals", path: "/approvals", icon: "fa fa-check-square" },
            { name: "Inventory", path: "/inventory", icon: "fa fa-archive" },
            { name: "Schedules", path: "/schedules", icon: "fa fa-calendar" }
        ]
    },
    {
        title: "Reports & Logs",
        icon: "fa fa-file-text",
        key: "reports",
        items: [
            { name: "Reports", path: "/reports", icon: "fa fa-file-text" },
            { name: "Statements", path: "/statements", icon: "fa fa-list-alt" },
            { name: "Audit Logs", path: "/audit-logs", icon: "fa fa-history" },
            { name: "Analytics", path: "/analytics", icon: "fa fa-line-chart" },
            { name: "Monitoring", path: "/monitoring", icon: "fa fa-eye" },
            { name: "Documents", path: "/documents", icon: "fa fa-folder" },
            { name: "Uploads", path: "/uploads", icon: "fa fa-upload" },
            { name: "Downloads", path: "/downloads", icon: "fa fa-download" }
        ]
    },
    {
        title: "Users & Security",
        icon: "fa fa-shield",
        key: "security",
        items: [
            { name: "Users", path: "/users", icon: "fa fa-user" },
            { name: "Roles", path: "/roles", icon: "fa fa-shield" },
            { name: "Permissions", path: "/permissions", icon: "fa fa-lock" },
            { name: "Security", path: "/security", icon: "fa fa-lock" },
            { name: "Fraud Monitoring", path: "/fraud", icon: "fa fa-search" },
            { name: "API Management", path: "/api-management", icon: "fa fa-plug" },
            { name: "Integrations", path: "/integrations", icon: "fa fa-link" },
            { name: "System Health", path: "/health", icon: "fa fa-heartbeat" }
        ]
    },
    {
        title: "Support & Settings",
        icon: "fa fa-life-ring",
        key: "support",
        items: [
            { name: "Support", path: "/support", icon: "fa fa-life-ring" },
            { name: "Tickets", path: "/tickets", icon: "fa fa-ticket" },
            { name: "Messages", path: "/messages", icon: "fa fa-envelope" },
            { name: "Tasks", path: "/tasks", icon: "fa fa-tasks" },
            { name: "Notifications", path: "/notifications", icon: "fa fa-bell" },
            { name: "Settings", path: "/settings", icon: "fa fa-cog" },
            { name: "Profile", path: "/profile", icon: "fa fa-user-circle" },
            { name: "Help", path: "/help", icon: "fa fa-question-circle" },
            { name: "About", path: "/about", icon: "fa fa-info-circle" },
            { name: "Login Page", path: "/", icon: "fa fa-sign-in" }
        ]
    }
];

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/menu-groups": {
        async GET(req) {
            return Response.json(menuGroups);
        }
    },

    "/api/login": {
        async POST(req) {
            try {
                const body = await req.json();
                const { username, password } = body;
                
                // Hashing the request password with CryptoAuth and checking against admin
                const hashedPassword = cryptoAuth.generatePassword(password);
                if (username === "admin" && hashedPassword === ADMIN_PASSWORD_HASH) {
                    // Generate secure encrypted auth token with checksum
                    const tokenResult = cryptoAuth.request(username, hashedPassword);
                    
                    return Response.json({ 
                        success: true, 
                        message: "Login successful!",
                        user: { name: "Alexander Pierce", role: "Web Developer" },
                        token: tokenResult.token,
                        check: tokenResult.check
                    }, {
                        headers: {
                            "Set-Cookie": `PHPSESSION=${tokenResult.token}; Path=/; SameSite=Lax; Max-Age=3600`
                        }
                    });
                }
                return Response.json(
                    { success: false, message: "Invalid username or password. (Hint: use admin / admin)" }, 
                    { status: 401 }
                );
            } catch (err) {
                return Response.json({ success: false, message: "Invalid JSON body payload." }, { status: 400 });
            }
        }
    },

    "/api/recover": {
        async POST(req) {
            try {
                const body = await req.json();
                const { email } = body;
                if (!email) {
                    return Response.json({ success: false, message: "Email is required." }, { status: 400 });
                }
                
                // Logging recovery event
                console.log(`[CryptoAuth Recover] Generating recovery link for ${email}`);
                
                return Response.json({ 
                    success: true, 
                    message: "Password recovery link has been sent to your email address." 
                });
            } catch (err) {
                return Response.json({ success: false, message: "Invalid request payload." }, { status: 400 });
            }
        }
    },

    "/api/register": {
        async POST(req) {
            try {
                const body = await req.json();
                const { name, email, password } = body;
                if (!name || !email || !password) {
                    return Response.json({ success: false, message: "All registration fields are required." }, { status: 400 });
                }
                
                // Hash registered password securely before storing/processing
                const hashedPassword = cryptoAuth.generatePassword(password);
                console.log(`[CryptoAuth Register] Registered User: ${name} (${email}) | Password Hash: ${hashedPassword}`);

                return Response.json({ 
                    success: true, 
                    message: "Registration successful! You can now log in using your credentials." 
                });
            } catch (err) {
                return Response.json({ success: false, message: "Invalid request payload." }, { status: 400 });
            }
        }
    },

    "/api/hello": {
      async GET(req) {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async req => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);

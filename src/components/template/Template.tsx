import { type JSX, useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import CryptoAuth from "@magestica/crypto_auth";
import Navbar from "./Navbar/Navbar";
import Sidenav from "./Sidenav";
import Footer from "./Footer";


export default function Template({ children }: { children: JSX.Element }) {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    useEffect(() => {
        try {
            const token = localStorage.getItem("token");
            const check = localStorage.getItem("check");
            if (!token || !check) {
                navigate({ to: "/" });
                return;
            }
            const cryptoAuth = new CryptoAuth("std-portal-secret-key-12345");
            cryptoAuth.verify({ token, check });
            setIsAuthenticated(true);
        } catch (e) {
            console.error("Session verification failed:", e);
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            localStorage.removeItem("check");
            navigate({ to: "/" });
        }
    }, [navigate]);

    useEffect(() => {
        // AdminLTE2 requires specific classes on the body element
        document.body.classList.add("hold-transition", "skin-blue", "sidebar-mini", "fixed");

        // Handle collapsibility classes on body
        if (isSidebarCollapsed) {
            document.body.classList.add("sidebar-collapse");
        } else {
            document.body.classList.remove("sidebar-collapse");
        }

        // Clean up when component unmounts
        return () => {
            document.body.classList.remove("hold-transition", "skin-blue", "sidebar-mini", "sidebar-collapse", "fixed");
        };
    }, [isSidebarCollapsed]);

    const toggleSidebar = () => {
        setIsSidebarCollapsed((prev) => !prev);
    };

    if (!isAuthenticated) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#ecf0f5" }}>
                <i className="fa fa-spin fa-spinner" style={{ fontSize: "30px", color: "#3c8dbc" }}></i>
            </div>
        );
    }

    return (
        <div className="wrapper" style={{ minHeight: "100vh", position: "relative" }}>
            <Navbar toggleSidebar={toggleSidebar} />
            <Sidenav />
            <div className="content-wrapper" style={{ minHeight: "calc(100vh - 101px)" }}>
                {children}
            </div>
            <Footer />
        </div>
    );
}

// Export template with the typo name just in case it is imported elsewhere
export { Template as Templte };
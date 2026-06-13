import { useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import avatarUrl from "../../../avatar.png";
import Notification from "./Notification";
import AppLuncher from "./AppLuncher";

interface NavbarProps {
    toggleSidebar?: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
    const navigate = useNavigate();
    const [activeDropdown, setActiveDropdown] = useState<"messages" | "user" | null>(null);
    const [user, setUser] = useState<{ name: string; role: string }>({ name: "Alexander Pierce", role: "Web Developer" });

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse stored user:", e);
            }
        }
    }, []);

    const toggleDropdown = (dropdown: "messages" | "user") => {
        if (activeDropdown === dropdown) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(dropdown);
        }
    };

    return (
        <header className="main-header">
            {/* Backdrop overlay for closing dropdowns when clicking outside */}
            {activeDropdown && (
                <div 
                    style={{ position: "fixed", inset: 0, zIndex: 1000, background: "transparent" }}
                    onClick={() => setActiveDropdown(null)} 
                />
            )}

            {/* Logo */}
            <a href="/dashboard" className="logo">
                {/* mini logo for sidebar mini 50x50 pixels */}
                <span className="logo-mini"><b>S</b>P</span>
                {/* logo for regular state and mobile devices */}
                <span className="logo-lg"><b>Standard</b> Portal</span>
            </a>

            {/* Header Navbar */}
            <nav className="navbar navbar-static-top" role="navigation">
                {/* Sidebar Toggle Button */}
                <a 
                    href="#" 
                    className="sidebar-toggle" 
                    role="button" 
                    onClick={(e) => {
                        e.preventDefault();
                        if (toggleSidebar) toggleSidebar();
                    }}
                >
                    <span className="sr-only">Toggle navigation</span>
                </a>

                {/* Navbar Right Menu */}
                <div className="navbar-custom-menu" style={{ zIndex: 1001, position: "relative" }}>
                    <ul className="nav navbar-nav">
                        {/* Messages Dropdown */}
                        <li className={`dropdown messages-menu ${activeDropdown === "messages" ? "open" : ""}`}>
                            <a 
                                href="#" 
                                className="dropdown-toggle" 
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleDropdown("messages");
                                }}
                            >
                                <i className="fa fa-envelope-o"></i>
                                <span className="label label-success">4</span>
                            </a>
                            <ul className="dropdown-menu">
                                <li className="header">You have 4 messages</li>
                                <li>
                                    <ul className="menu" style={{ listStyle: "none", padding: 0 }}>
                                        <li>
                                            <a href="#">
                                                <div className="pull-left">
                                                    <img src={avatarUrl} className="img-circle" alt="User Image" style={{ width: "40px", height: "40px", objectFit: "cover" }} />
                                                </div>
                                                <h4>
                                                    Support Team
                                                    <small><i className="fa fa-clock-o"></i> 5 mins</small>
                                                </h4>
                                                <p>Why not buy a new awesome theme?</p>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">
                                                <div className="pull-left">
                                                    <img src={avatarUrl} className="img-circle" alt="User Image" style={{ width: "40px", height: "40px", objectFit: "cover" }} />
                                                </div>
                                                <h4>
                                                    AdminLTE Design
                                                    <small><i className="fa fa-clock-o"></i> 2 hours</small>
                                                </h4>
                                                <p>The new template styles are ready.</p>
                                            </a>
                                        </li>
                                    </ul>
                                </li>
                                <li className="footer"><a href="#">See All Messages</a></li>
                            </ul>
                        </li>

                        {/* Notifications Stack Dropdown */}
                        <Notification />

                        {/* Google Style App Launcher Dropdown */}
                        <AppLuncher />

                        {/* User Account Menu */}
                        <li className={`dropdown user user-menu ${activeDropdown === "user" ? "open" : ""}`}>
                            <a 
                                href="#" 
                                className="dropdown-toggle" 
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleDropdown("user");
                                }}
                            >
                                <img src={avatarUrl} className="user-image" alt="User" style={{ width: "25px", height: "25px", objectFit: "cover" }} />
                                <span className="hidden-xs">{user.name}</span>
                            </a>
                            <ul className="dropdown-menu">
                                {/* User image */}
                                <li className="user-header" style={{ height: "auto", padding: "15px" }}>
                                    <img src={avatarUrl} className="img-circle" alt="User" style={{ width: "90px", height: "90px", border: "3px solid rgba(255,255,255,0.2)", margin: "0 auto 10px auto", objectFit: "cover" }} />
                                    <p>
                                        {user.name} - {user.role}
                                        <small>Member since Nov. 2012</small>
                                    </p>
                                </li>
                                {/* Menu Body */}
                                <li className="user-body">
                                    <div className="row">
                                        <div className="col-xs-4 text-center">
                                            <a href="#">Followers</a>
                                        </div>
                                        <div className="col-xs-4 text-center">
                                            <a href="#">Sales</a>
                                        </div>
                                        <div className="col-xs-4 text-center">
                                            <a href="#">Friends</a>
                                        </div>
                                    </div>
                                </li>
                                {/* Menu Footer */}
                                <li className="user-footer">
                                    <div className="pull-left">
                                        <a href="/profile" className="btn btn-default btn-flat">Profile</a>
                                    </div>
                                    <div className="pull-right">
                                        <button 
                                            onClick={() => {
                                                setActiveDropdown(null);
                                                localStorage.removeItem("user");
                                                localStorage.removeItem("token");
                                                localStorage.removeItem("check");
                                                navigate({ to: "/" });
                                            }} 
                                            className="btn btn-default btn-flat"
                                        >
                                            Sign out
                                        </button>
                                    </div>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

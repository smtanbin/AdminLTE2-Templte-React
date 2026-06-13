import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import avatarUrl from "../../avatar.png";

interface MenuItem {
    name: string;
    path: string;
    icon: string;
}

interface MenuGroup {
    title: string;
    icon: string;
    key: string;
    items: MenuItem[];
}

export default function Sidenav() {
    const location = useLocation();
    const currentPath = location.pathname;

    const [menuGroups, setMenuGroups] = useState<MenuGroup[]>([]);
    const [isLoading, setIsLoading] = useState(true);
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

    // State tracking open tree view sections
    const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
        core: true, // Default open the core banking section
        ops: false,
        reports: false,
        security: false,
        support: false
    });

    // Fetch Sidenav Menu Groups from backend API
    useEffect(() => {
        fetch("/api/menu-groups")
            .then((res) => {
                if (!res.ok) throw new Error("Network response was not ok");
                return res.json();
            })
            .then((data) => {
                setMenuGroups(data);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch menu groups:", err);
                setIsLoading(false);
            });
    }, []);

    const toggleGroup = (key: string) => {
        setOpenGroups((prev) => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    return (
        <aside className="main-sidebar">
            <section 
                className="sidebar" 
                style={{ 
                    display: "flex", 
                    flexDirection: "column", 
                    height: "calc(100vh - 50px)", 
                    overflow: "hidden" 
                }}
            >
                {/* Fixed Header: User Profile Panel & Search Input */}
                <div style={{ flexShrink: 0 }}>
                    {/* User Profile Panel */}
                    <div className="user-panel">
                        <div className="pull-left image">
                            <img 
                                src={avatarUrl} 
                                className="img-circle" 
                                alt="User" 
                                style={{ width: "45px", height: "45px", objectFit: "cover" }}
                            />
                        </div>
                        <div className="pull-left info">
                            <p>{user.name}</p>
                            <a href="#"><i className="fa fa-circle text-success"></i> Online</a>
                        </div>
                    </div>

                    {/* Search Input */}
                    <form action="#" method="get" className="sidebar-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="input-group">
                            <input 
                                type="text" 
                                name="q" 
                                className="form-control" 
                                placeholder="Search..." 
                            />
                            <span className="input-group-btn">
                                <button type="submit" name="search" id="search-btn" className="btn btn-flat">
                                    <i className="fa fa-search"></i>
                                </button>
                            </span>
                        </div>
                    </form>
                </div>

                {/* Scrollable Sidebar Treeview Menu */}
                <ul 
                    className="sidebar-menu no-scrollbar" 
                    data-widget="tree" 
                    style={{ 
                        flex: 1, 
                        overflowY: "auto", 
                        paddingBottom: "25px",
                        scrollbarWidth: "none",
                        msOverflowStyle: "none"
                    }}
                >
                    <li className="header">MAIN NAVIGATION</li>

                    {/* Loading State */}
                    {isLoading && (
                        <li style={{ padding: "15px", color: "#b8c7ce", textAlign: "center", fontSize: "13px" }}>
                            <i className="fa fa-refresh fa-spin" style={{ marginRight: "8px" }}></i> Loading menu...
                        </li>
                    )}

                    {/* Mapping categorized menu groups dynamically */}
                    {!isLoading && menuGroups.map((group) => {
                        const isOpen = openGroups[group.key];
                        return (
                            <li key={group.key} className={`treeview ${isOpen ? "active menu-open" : ""}`}>
                                <a 
                                    href="#" 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toggleGroup(group.key);
                                    }}
                                >
                                    <i className={group.icon}></i> <span>{group.title}</span>
                                    <span className="pull-right-container">
                                        <i className="fa fa-angle-left pull-right" style={{
                                            transform: isOpen ? "rotate(-90deg)" : "none",
                                            transition: "transform 0.2s ease"
                                        }}></i>
                                    </span>
                                </a>
                                <ul className="treeview-menu" style={{ display: isOpen ? "block" : "none" }}>
                                    {group.items.map((item) => {
                                        const isActive = currentPath === item.path;
                                        return (
                                            <li key={item.path} className={isActive ? "active" : ""}>
                                                <Link to={item.path}>
                                                    <i className={item.icon}></i> <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </li>
                        );
                    })}
                </ul>

                <style dangerouslySetInnerHTML={{__html: `
                    .no-scrollbar::-webkit-scrollbar {
                        display: none;
                    }
                `}} />
            </section>
        </aside>
    );
}

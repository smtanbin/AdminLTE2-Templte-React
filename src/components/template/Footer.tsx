import { useState } from "react";

export default function Footer() {
    const [message, setMessage] = useState("");

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            alert(`Support Message Sent: "${message}"`);
            setMessage("");
        }
    };

    return (
        <footer 
            className="main-footer" 
            style={{ 
                background: "#222d32", 
                borderTop: "1px solid #1a2226", 
                color: "#b8c7ce",
                padding: "40px 30px 20px 30px",
                fontSize: "13px"
            }}
        >
            <div className="container-fluid" style={{ padding: 0 }}>
                {/* Upper Footer: Multi-column grid */}
                <div className="row" style={{ marginBottom: "30px" }}>
                    {/* Column 1: About & Social */}
                    <div className="col-md-3 col-sm-6" style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#ffffff", fontWeight: "700", marginBottom: "15px", fontSize: "16px" }}>
                            Standard Portal
                        </h4>
                        <p style={{ lineHeight: "1.6", color: "#8a9c9f", marginBottom: "15px" }}>
                            Secure operational environment and digital gateway for Standard Bank services, diagnostics, and workflow automation.
                        </p>
                        <div style={{ display: "flex", gap: "12px" }}>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#b8c7ce", fontSize: "18px" }} className="hover-white">
                                <i className="fa fa-facebook-square"></i>
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#b8c7ce", fontSize: "18px" }} className="hover-white">
                                <i className="fa fa-twitter"></i>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "#b8c7ce", fontSize: "18px" }} className="hover-white">
                                <i className="fa fa-linkedin"></i>
                            </a>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: "#b8c7ce", fontSize: "18px" }} className="hover-white">
                                <i className="fa fa-github"></i>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Navigation Links */}
                    <div className="col-md-2 col-sm-6" style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#ffffff", fontWeight: "600", marginBottom: "15px", fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Navigation
                        </h4>
                        <ul className="list-unstyled" style={{ lineHeight: "2" }}>
                            <li><a href="/dashboard" style={{ color: "#b8c7ce" }} className="hover-white">Dashboard</a></li>
                            <li><a href="/profile" style={{ color: "#b8c7ce" }} className="hover-white">User Profile</a></li>
                            <li><a href="/" style={{ color: "#b8c7ce" }} className="hover-white">Login Page</a></li>
                            <li><a href="#" style={{ color: "#b8c7ce" }} className="hover-white">Operational Docs</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Resources & Legal */}
                    <div className="col-md-3 col-sm-6" style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#ffffff", fontWeight: "600", marginBottom: "15px", fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Legal & Security
                        </h4>
                        <ul className="list-unstyled" style={{ lineHeight: "2" }}>
                            <li><a href="#" style={{ color: "#b8c7ce" }} className="hover-white">Privacy Statement</a></li>
                            <li><a href="#" style={{ color: "#b8c7ce" }} className="hover-white">Terms of Use</a></li>
                            <li><a href="#" style={{ color: "#b8c7ce" }} className="hover-white">Cybersecurity Policies</a></li>
                            <li><a href="#" style={{ color: "#b8c7ce" }} className="hover-white">Compliance & Audit</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Support Ticket Box */}
                    <div className="col-md-4 col-sm-6" style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#ffffff", fontWeight: "600", marginBottom: "15px", fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Support Center
                        </h4>
                        <p style={{ color: "#8a9c9f", marginBottom: "10px", fontSize: "12px" }}>
                            Have questions or facing issues? Submit a message directly to our support desk.
                        </p>
                        <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: "8px", margin: 0 }}>
                            <textarea 
                                rows={2}
                                className="form-control" 
                                placeholder="Describe your request..." 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                style={{ 
                                    background: "#1e282c", 
                                    border: "1px solid #1a2226", 
                                    color: "#ffffff", 
                                    borderRadius: "4px",
                                    fontSize: "13px",
                                    padding: "8px 10px",
                                    resize: "none",
                                    width: "100%"
                                }} 
                            />
                            <button 
                                type="submit" 
                                className="btn btn-primary btn-flat"
                                style={{ 
                                    background: "#3c8dbc", 
                                    border: "none", 
                                    height: "36px",
                                    borderRadius: "4px",
                                    fontWeight: "600",
                                    fontSize: "13px",
                                    alignSelf: "flex-end",
                                    padding: "0 20px"
                                }}
                            >
                                <i className="fa fa-paper-plane" style={{ marginRight: "6px" }}></i> Send Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Footer: Copyright & Fine Print */}
                <div className="row" style={{ borderTop: "1px solid #2c3b41", paddingTop: "20px" }}>
                    <div className="col-sm-12 text-center" style={{ color: "#8a9c9f", fontSize: "12px" }}>
                        <strong>
                            Copyright &copy; 2026 <a href="https://www.standardbankbd.com" target="_blank" rel="noopener noreferrer" style={{ color: "#ffffff" }}>standardbankbd.com</a>.
                        </strong>{" "}
                        All rights reserved.
                    </div>
                </div>
            </div>

            {/* Inline CSS styling for hover effects */}
            <style dangerouslySetInnerHTML={{__html: `
                .hover-white:hover {
                    color: #ffffff !important;
                    text-decoration: none !important;
                    transition: color 0.15s ease-in-out;
                }
            `}} />
        </footer>
    );
}

import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import CryptoAuth from "@magestica/crypto_auth";

interface LoginFormProps {
    onSwitchView: (view: "recover" | "register") => void;
}

export default function LoginForm({ onSwitchView }: LoginFormProps) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();
            setIsLoading(false);

            if (response.ok && data.success) {
                try {
                    const cryptoAuth = new CryptoAuth("std-portal-secret-key-12345");
                    const verified = cryptoAuth.verify({ token: data.token, check: data.check });
                    localStorage.setItem("user", JSON.stringify({ name: verified.username, role: data.user?.role || "Web Developer" }));
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("check", data.check);
                    navigate({ to: "/dashboard" });
                } catch (verifyErr) {
                    setError("Token verification failed.");
                    console.error("Token verification error:", verifyErr);
                }
            } else {
                setError(data.message || "Invalid username or password.");
            }
        } catch (err) {
            setIsLoading(false);
            setError("A network error occurred. Please try again.");
            console.error("Login fetch error:", err);
        }
    };

    return (
        <div>
            <p className="login-box-msg">Sign in to start your session</p>

            {error && (
                <div className="alert alert-danger" style={{ padding: "8px 12px", fontSize: "13px", borderRadius: "3px", marginBottom: "15px" }}>
                    <i className="fa fa-times-circle" style={{ marginRight: "6px" }}></i> {error}
                </div>
            )}

            <form onSubmit={handleLogin}>
                <div className="form-group has-feedback" style={{ marginBottom: "15px" }}>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Username" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-user form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                <div className="form-group has-feedback" style={{ marginBottom: "20px" }}>
                    <input 
                        type="password" 
                        className="form-control" 
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-lock form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                <div className="row" style={{ display: "flex", alignItems: "center" }}>
                    <div className="col-xs-8">
                        <div className="checkbox" style={{ margin: 0 }}>
                            <label style={{ fontWeight: "normal", fontSize: "13px", cursor: "pointer", userSelect: "none" }}>
                                <input type="checkbox" style={{ marginTop: "2px" }} /> Remember Me
                            </label>
                        </div>
                    </div>
                    <div className="col-xs-4">
                        <button 
                            type="submit" 
                            className="btn btn-primary btn-block btn-flat"
                            disabled={isLoading}
                            style={{ 
                                background: "#3c8dbc", 
                                borderColor: "#367fa9", 
                                borderRadius: "3px",
                                fontWeight: "600",
                                height: "34px"
                            }}
                        >
                            {isLoading ? <i className="fa fa-spin fa-spinner"></i> : "Sign In"}
                        </button>
                    </div>
                </div>
            </form>

            <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px", fontSize: "13px" }}>
                <a href="#" onClick={(e) => { e.preventDefault(); onSwitchView("recover"); }} style={{ color: "#3c8dbc", display: "block", marginBottom: "5px" }}>
                    I forgot my password
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); onSwitchView("register"); }} style={{ color: "#3c8dbc", display: "block" }}>
                    Register a new membership
                </a>
            </div>
        </div>
    );
}

import { useState } from "react";

interface RegisterFormProps {
    onBack: () => void;
    onSuccess: (messageText: string) => void;
}

export default function RegisterForm({ onBack, onSuccess }: RegisterFormProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);
    
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password || !confirmPass) {
            setError("Please fill in all fields.");
            return;
        }

        if (password !== confirmPass) {
            setError("Passwords do not match.");
            return;
        }

        if (!agreeTerms) {
            setError("You must agree to the terms.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();
            setIsLoading(false);

            if (response.ok && data.success) {
                onSuccess(data.message);
            } else {
                setError(data.message || "Failed to register account.");
            }
        } catch (err) {
            setIsLoading(false);
            setError("A network error occurred. Please try again.");
            console.error("Registration fetch error:", err);
        }
    };

    return (
        <div>
            <p className="login-box-msg">Register a new membership</p>

            {error && (
                <div className="alert alert-danger" style={{ padding: "8px 12px", fontSize: "13px", borderRadius: "3px", marginBottom: "15px" }}>
                    <i className="fa fa-times-circle" style={{ marginRight: "6px" }}></i> {error}
                </div>
            )}

            <form onSubmit={handleRegister}>
                {/* Full Name */}
                <div className="form-group has-feedback" style={{ marginBottom: "15px" }}>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Full Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-user form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                {/* Email */}
                <div className="form-group has-feedback" style={{ marginBottom: "15px" }}>
                    <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Email Address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-envelope form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                {/* Password */}
                <div className="form-group has-feedback" style={{ marginBottom: "15px" }}>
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

                {/* Retype Password */}
                <div className="form-group has-feedback" style={{ marginBottom: "20px" }}>
                    <input 
                        type="password" 
                        className="form-control" 
                        placeholder="Retype password" 
                        value={confirmPass}
                        onChange={(e) => setConfirmPass(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-lock form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                {/* Terms and Submit */}
                <div className="row" style={{ display: "flex", alignItems: "center" }}>
                    <div className="col-xs-8">
                        <div className="checkbox" style={{ margin: 0 }}>
                            <label style={{ fontWeight: "normal", fontSize: "13px", cursor: "pointer", userSelect: "none" }}>
                                <input 
                                    type="checkbox" 
                                    style={{ marginTop: "2px" }}
                                    checked={agreeTerms}
                                    onChange={(e) => setAgreeTerms(e.target.checked)}
                                /> I agree to the <a href="#" onClick={(e) => { e.preventDefault(); alert("Standard Bank Terms of Agreement"); }} style={{ color: "#3c8dbc" }}>terms</a>
                            </label>
                        </div>
                    </div>
                    <div className="col-xs-4">
                        <button 
                            type="submit" 
                            className="btn btn-success btn-block btn-flat"
                            disabled={isLoading}
                            style={{ 
                                background: "#00a65a", 
                                borderColor: "#008d4c", 
                                borderRadius: "3px",
                                fontWeight: "600",
                                height: "34px"
                            }}
                        >
                            {isLoading ? <i className="fa fa-spin fa-spinner"></i> : "Register"}
                        </button>
                    </div>
                </div>
            </form>

            <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px", fontSize: "13px" }}>
                <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} style={{ color: "#3c8dbc" }}>
                    I already have a membership
                </a>
            </div>
        </div>
    );
}

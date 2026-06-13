import { useState } from "react";

interface RecoverFormProps {
    onBack: () => void;
}

export default function RecoverForm({ onBack }: RecoverFormProps) {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState<{ type: "success" | "danger"; text: string } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleRecover = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        if (!email) {
            setMessage({ type: "danger", text: "Please enter your email address." });
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/recover", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();
            setIsLoading(false);

            if (response.ok && data.success) {
                setMessage({ type: "success", text: data.message });
                setEmail("");
            } else {
                setMessage({ type: "danger", text: data.message || "Failed to request recovery link." });
            }
        } catch (err) {
            setIsLoading(false);
            setMessage({ type: "danger", text: "A network error occurred. Please try again." });
            console.error("Recovery fetch error:", err);
        }
    };

    return (
        <div>
            <p className="login-box-msg">Retrieve your lost password</p>

            {message && (
                <div className={`alert alert-${message.type}`} style={{ padding: "8px 12px", fontSize: "13px", borderRadius: "3px", marginBottom: "15px" }}>
                    <i className={`fa ${message.type === "success" ? "fa-check-circle" : "fa-times-circle"}`} style={{ marginRight: "6px" }}></i> 
                    {message.text}
                </div>
            )}

            <form onSubmit={handleRecover}>
                <div className="form-group has-feedback" style={{ marginBottom: "20px" }}>
                    <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Registered Email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        style={{ borderRadius: "3px" }}
                    />
                    <span className="fa fa-envelope form-control-feedback" style={{ lineHeight: "34px", color: "#888" }}></span>
                </div>

                <div className="row">
                    <div className="col-xs-12">
                        <button 
                            type="submit" 
                            className="btn btn-warning btn-block btn-flat"
                            disabled={isLoading}
                            style={{ 
                                background: "#f39c12", 
                                borderColor: "#e08e0b", 
                                borderRadius: "3px",
                                fontWeight: "600",
                                height: "34px"
                            }}
                        >
                            {isLoading ? <i className="fa fa-spin fa-spinner"></i> : "Request Reset Link"}
                        </button>
                    </div>
                </div>
            </form>

            <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px", fontSize: "13px" }}>
                <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} style={{ color: "#3c8dbc" }}>
                    <i className="fa fa-arrow-left" style={{ marginRight: "5px" }}></i> Back to Login
                </a>
            </div>
        </div>
    );
}

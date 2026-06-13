import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import RecoverForm from "./components/RecoverForm";
import RegisterForm from "./components/RegisterForm";

type LoginView = "login" | "recover" | "register";

export default function Login() {
    const [view, setView] = useState<LoginView>("login");
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        // Apply AdminLTE login page styling to body
        document.body.classList.add("login-page");
        
        return () => {
            document.body.classList.remove("login-page");
        };
    }, []);

    const switchView = (newView: LoginView) => {
        setView(newView);
        setSuccessMessage(null);
    };

    const handleRegisterSuccess = (msg: string) => {
        setSuccessMessage(msg);
        setView("login");
    };

    return (
        <div className="login-box" style={{ marginTop: "7%" }}>
            {/* Logo Header */}
            <div className="login-logo">
                <a href="#" onClick={(e) => e.preventDefault()}>
                    <b>Standard</b> Portal
                </a>
            </div>

            {/* Form Box */}
            <div className="login-box-body" style={{ borderRadius: "5px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
                {successMessage && (
                    <div className="alert alert-success" style={{ padding: "8px 12px", fontSize: "13px", borderRadius: "3px", marginBottom: "15px" }}>
                        <i className="fa fa-check-circle" style={{ marginRight: "6px" }}></i> 
                        {successMessage}
                    </div>
                )}

                {/* Render view-specific component */}
                {view === "login" && (
                    <LoginForm onSwitchView={switchView} />
                )}

                {view === "recover" && (
                    <RecoverForm onBack={() => switchView("login")} />
                )}

                {view === "register" && (
                    <RegisterForm 
                        onBack={() => switchView("login")} 
                        onSuccess={handleRegisterSuccess} 
                    />
                )}
            </div>
        </div>
    );
}
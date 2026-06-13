import Template from "../../components/template/Template";
import FIFACards from "./components/FIFACards";
import WelcomeCards from "./components/WelcomeCards";
import Widget from "./components/Widgets";

export default function Dashboard() {
    return (
        <Template>
            <div>
                {/* Content Header (Page header) */}
                <section className="content-header">
                    <h1>
                        Dashboard
                        <small>Control panel</small>
                    </h1>
                    <ol className="breadcrumb">
                        <li>
                            <a href="#"><i className="fa fa-dashboard"></i> Home</a>
                        </li>
                        <li className="active">Dashboard</li>
                    </ol>
                </section>

                {/* Main Content */}
                <section className="content">
                    {/* Small boxes (Stat box) */}
                    <Widget />

                    {/* Main Row */}
                    <div className="row">
                        {/* Welcome Box */}

                        <WelcomeCards />
                        {/* Quick Info Box */}
                        <FIFACards />
                    </div>
                </section>
            </div>
        </Template>
    );
}
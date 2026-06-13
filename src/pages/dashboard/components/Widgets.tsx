export default function Widget() {
    return (
        <div className="row">
            {/* New Orders Box */}
            <div className="col-lg-3 col-xs-6">
                <div className="small-box bg-aqua">
                    <div className="inner">
                        <h3>150</h3>
                        <p>New Orders</p>
                    </div>
                    <div className="icon">
                        <i className="fa fa-shopping-cart"></i>
                    </div>
                    <a href="#" className="small-box-footer">
                        More info <i className="fa fa-arrow-circle-right"></i>
                    </a>
                </div>
            </div>

            {/* Bounce Rate Box */}
            <div className="col-lg-3 col-xs-6">
                <div className="small-box bg-green">
                    <div className="inner">
                        <h3>53<sup style={{ fontSize: "20px" }}>%</sup></h3>
                        <p>Bounce Rate</p>
                    </div>
                    <div className="icon">
                        <i className="fa fa-bar-chart"></i>
                    </div>
                    <a href="#" className="small-box-footer">
                        More info <i className="fa fa-arrow-circle-right"></i>
                    </a>
                </div>
            </div>

            {/* User Registrations Box */}
            <div className="col-lg-3 col-xs-6">
                <div className="small-box bg-yellow">
                    <div className="inner">
                        <h3>44</h3>
                        <p>User Registrations</p>
                    </div>
                    <div className="icon">
                        <i className="fa fa-user-plus"></i>
                    </div>
                    <a href="#" className="small-box-footer">
                        More info <i className="fa fa-arrow-circle-right"></i>
                    </a>
                </div>
            </div>

            {/* Unique Visitors Box */}
            <div className="col-lg-3 col-xs-6">
                <div className="small-box bg-red">
                    <div className="inner">
                        <h3>65</h3>
                        <p>Unique Visitors</p>
                    </div>
                    <div className="icon">
                        <i className="fa fa-pie-chart"></i>
                    </div>
                    <a href="#" className="small-box-footer">
                        More info <i className="fa fa-arrow-circle-right"></i>
                    </a>
                </div>
            </div>
        </div>
    )
}
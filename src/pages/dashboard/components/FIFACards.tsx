export default function FIFACards() {
    return (
        <div className="col-md-4">
            <div className="box box-warning">
                <div className="box-header with-border">
                    <h3 className="box-title">System Status</h3>
                </div>
                <div className="box-body">
                    <ul className="list-group list-group-unbordered">
                        <li className="list-group-item">
                            <b>Database Connection</b> <span className="pull-right label label-success">Active</span>
                        </li>
                        <li className="list-group-item">
                            <b>HMR Server</b> <span className="pull-right label label-success">Running</span>
                        </li>
                        <li className="list-group-item">
                            <b>API Response Time</b> <span className="pull-right font-bold text-gray">12ms</span>
                        </li>
                    </ul>
                    <button className="btn btn-warning btn-block"><b>Run Diagnostics</b></button>
                </div>
            </div>
        </div>
    )
}
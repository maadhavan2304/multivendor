import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getVendors } from "../../services/adminService";

function AdminVendorList() {

    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVendors();
    }, []);

    const fetchVendors = async () => {
        try {
            setLoading(true);

            const res = await getVendors();
            setVendors(res.data.data);

        } catch (error) {
            console.log("Error fetching vendors:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>

            <h2 className="mb-4">Vendor management</h2>

            <hr />
     {/* LOADING STATE */}
            {loading && <p>Loading vendors...</p>}

            {/* TABLE */}
            {!loading && (
                <div className="table-responsive">

                    <table className="table table-striped table-hover">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {vendors.length > 0 ? (
                                vendors.map((vendor) => (
                                    <tr key={vendor.id}>
                                        <td>{vendor.id}</td>
                                        <td>{vendor.name}</td>
                                        <td>{vendor.email}</td>

                                        <td>
                                            <span
                                                className={
                                                    vendor.status === "active"
                                                        ? "badge bg-success"
                                                        : "badge bg-danger"
                                                }
                                            >
                                                {vendor.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center">
                                        No vendors found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>
            )}

        </DashboardLayout>
    );
}

export default AdminVendorList;
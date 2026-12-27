
import { useCallback, useContext, useEffect, useState } from "react";
import { themeContext } from "../components/ThemeProvider";
import axiosInstance from "../api/axiosInstance";
import Modal from "../components/Modal";

export default function ManageRoles() {

    const { darkmode } = useContext(themeContext);
const [permissions, setPermissions] = useState("");
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [showAddModal, setShowAddModal] = useState(false);
    const [roleName, setRoleName] = useState("");

    const [selectedRole, setSelectedRole] = useState(null);

    const [modal, setModal] = useState({
        show: false,
        title: "",
        message: "",
        action: null
    });

    const defaultRoles = ["USER", "ADMIN", "MANAGER"];

    // Fetch All Roles
    const fetchRoles = useCallback(async () => {
        try {
            setLoading(true);

            const response = await axiosInstance.get("/all-roles");

            setRoles(response.data.roles || []);

        } catch (error) {
            console.error("Error fetching roles:", error);

            setModal({
                show: true,
                title: "Error",
                message: error.response?.data?.message ||
                    "Unable to fetch roles.",
                action: null
            });

        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRoles();
    }, [fetchRoles]);


    // Save New Role
   const handleSaveRole = async (e) => {
    e.preventDefault();

    const name = roleName.trim().toUpperCase();
    const permissionValue = permissions.trim();

    if (!name || !permissionValue) {
        return;
    }

    try {
        setSaving(true);

        const response = await axiosInstance.post("/save-role", {
            name: name,
            permissions: permissionValue
        });
console.log("save role response  =  "+response.data);
        setShowAddModal(false);
        setRoleName("");
        setPermissions("");
           if(response.data.status==="success"){
setModal({
            show: true,
            title: "success",
            message: 
                "Role saved successfully.",
            action: null
        });
           }
        

        await fetchRoles();

    } catch (error) {
        setModal({
            show: true,
            title: "Save Failed",
            message: error.response?.data?.message ||
                "Unable to save role.",
            action: null
        });

    } finally {
        setSaving(false);
    }
};

    // Open Delete Confirmation
    const handleDeleteClick = (role) => {
        setSelectedRole(role);

        setModal({
            show: true,
            title: "Confirm Role Deletion",
            message: `Are you sure you want to delete the ${role.name} role?`,
            action: "DELETE_ROLE"
        });
    };


    // Confirm Delete Role
    const handleConfirmDelete = async () => {

        if (!selectedRole) return;

        try {
            setLoading(true);

            const response = await axiosInstance.delete(
                `/delete-role/${selectedRole.roleId}`
            );

            setSelectedRole(null);

            setModal({
                show: true,
                title: "Success",
                message: response.data.message ||
                    "Role deleted successfully.",
                action: null
            });

            await fetchRoles();

        } catch (error) {
            setModal({
                show: true,
                title: "Delete Failed",
                message: error.response?.data?.message ||
                    "Unable to delete role.",
                action: null
            });

        } finally {
            setLoading(false);
        }
    };


    // Close Reusable Modal
    const closeModal = () => {
        setModal({
            show: false,
            title: "",
            message: "",
            action: null
        });

        setSelectedRole(null);
    };


    return (
        <div className={`container-fluid py-4 ${
            darkmode ? "text-light" : ""
        }`}>

            {/* Page Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">

                <div>
                    <h3 className="fw-bold mb-1">
                        <i className="bi bi-person-gear me-2"></i>
                        Manage Roles
                    </h3>

                    <p className={darkmode ? "text-light opacity-75 mb-0" : "text-muted mb-0"}>
                        Create and manage user roles.
                    </p>
                </div>

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setShowAddModal(true)}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Add New Role
                </button>

            </div>


            {/* Role Statistics */}
            <div className="row mb-4">

                <div className="col-md-4">
                    <div className={`card shadow-sm border-0 ${
                        darkmode ? "bg-dark text-light" : ""
                    }`}>
                        <div className="card-body d-flex align-items-center gap-3">

                            <div className="rounded-circle bg-primary bg-opacity-10 text-primary p-3">
                                <i className="bi bi-shield-lock fs-4"></i>
                            </div>

                            <div>
                                <h4 className="fw-bold mb-0">{roles.length}</h4>
                                <small className="text-muted">Total Roles</small>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4 mt-3 mt-md-0">
                    <div className={`card shadow-sm border-0 ${
                        darkmode ? "bg-dark text-light" : ""
                    }`}>
                        <div className="card-body d-flex align-items-center gap-3">

                            <div className="rounded-circle bg-success bg-opacity-10 text-success p-3">
                                <i className="bi bi-shield-check fs-4"></i>
                            </div>

                            <div>
                                <h4 className="fw-bold mb-0">{defaultRoles.length}</h4>
                                <small className="text-muted">Default Roles</small>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4 mt-3 mt-md-0">
                    <div className={`card shadow-sm border-0 ${
                        darkmode ? "bg-dark text-light" : ""
                    }`}>
                        <div className="card-body d-flex align-items-center gap-3">

                            <div className="rounded-circle bg-warning bg-opacity-10 text-warning p-3">
                                <i className="bi bi-person-plus fs-4"></i>
                            </div>

                            <div>
                                <h4 className="fw-bold mb-0">
                                    {roles.filter(
                                        role => !defaultRoles.includes(
                                            role.name?.toUpperCase()
                                        )
                                    ).length}
                                </h4>
                                <small className="text-muted">Custom Roles</small>
                            </div>

                        </div>
                    </div>
                </div>

            </div>


            {/* Roles Table */}
            <div className={`card shadow-sm border-0 ${
                darkmode ? "bg-dark text-light" : ""
            }`}>

                <div className="card-header bg-transparent d-flex justify-content-between align-items-center py-3">

                    <h5 className="fw-semibold mb-0">
                        <i className="bi bi-list-ul me-2"></i>
                        All Roles
                    </h5>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={fetchRoles}
                        disabled={loading}
                    >
                        <i className={`bi bi-arrow-clockwise me-1 ${
                            loading ? "spinner-border spinner-border-sm" : ""
                        }`}></i>
                        Refresh
                    </button>

                </div>

                <div className="card-body p-0">

                    <div className="table-responsive">

                        <table className={`table align-middle mb-0 ${
                            darkmode ? "table-dark" : ""
                        }`}>

                            <thead>
                                <tr>
                                    <th className="ps-4">#</th>
                                    <th>Role Name</th>
                                    <th>Type</th>
                                    <th>Permissions</th>
                                    <th className="text-end pe-4">Action</th>
                                    
                                </tr>
                            </thead>

                            <tbody>

                                {loading && roles.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="text-center py-5">
                                            <div className="spinner-border text-primary"></div>
                                            <p className="mt-2 mb-0 text-muted">
                                                Loading roles...
                                            </p>
                                        </td>
                                    </tr>
                                ) : roles.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="text-center py-5 text-muted">
                                            <i className="bi bi-shield-x fs-2 d-block mb-2"></i>
                                            No roles found.
                                        </td>
                                    </tr>
                                ) : (
                                    roles.map((role, index) => {

                                        const isDefault = defaultRoles.includes(
                                            role.name?.toUpperCase()
                                        );

                                        return (
                                            <tr key={role.roleId}>

                                                <td className="ps-4">
                                                    {index + 1}
                                                </td>

                                                <td>
                                                    <span className="fw-semibold">
                                                        <i className="bi bi-shield-fill me-2 text-primary"></i>
                                                        {role.name}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className={`badge ${
                                                        isDefault
                                                            ? "bg-success"
                                                            : "bg-primary"
                                                    }`}>
                                                        {isDefault ? "Default" : "Custom"}
                                                    </span>
                                                </td>
<td>
    <span className="text-break">
        {role.permissions || "No permissions"}
    </span>
</td>
                                                <td className="text-end pe-4">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleDeleteClick(role)}
                                                        disabled={isDefault || loading}
                                                        title={
                                                            isDefault
                                                                ? "Default roles cannot be deleted"
                                                                : "Delete Role"
                                                        }
                                                    >
                                                        <i className="bi bi-trash me-1"></i>
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>
                                        );
                                    })
                                )}

                            </tbody>

                        </table>

                    </div>
                </div>
            </div>


            {/* Add Role Modal */}
            {showAddModal && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">

                        <div className={`modal-content ${
                            darkmode ? "bg-dark text-light" : ""
                        }`}>

                            <form onSubmit={handleSaveRole}>

                                <div className="modal-header">

                                    <h5 className="modal-title fw-semibold">
                                        <i className="bi bi-plus-circle me-2"></i>
                                        Add New Role
                                    </h5>

                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => {
                                            setShowAddModal(false);
                                            setRoleName("");
                                        }}
                                        disabled={saving}
                                    ></button>

                                </div>

                               <div className="modal-body">

    <div className="mb-3">
        <label className="form-label fw-semibold">
            Role Name
        </label>

        <input
            type="text"
            className={`form-control ${
                darkmode ? "bg-dark text-light border-secondary" : ""
            }`}
            placeholder="Enter role name"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            maxLength={50}
            autoFocus
            required
            disabled={saving}
        />

        <small className="text-muted">
            Example: HR, SUPPORT, DEVELOPER
        </small>
    </div>

    <div>
        <label className="form-label fw-semibold">
            Permissions
        </label>

        <textarea
            className={`form-control ${
                darkmode ? "bg-dark text-light border-secondary" : ""
            }`}
            placeholder="Enter permissions separated by commas"
            value={permissions}
            onChange={(e) => setPermissions(e.target.value)}
            rows={4}
            required
            disabled={saving}
        />

        <small className="text-muted">
            Example: USER_READ, USER_UPDATE, PROFILE_READ
        </small>
    </div>

</div>

                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            setShowAddModal(false);
                                            setRoleName("");
                                            setPermissions("");
                                        }}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                      disabled={saving || !roleName.trim() || !permissions.trim()}
                                    >
                                        {saving ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-check-circle me-2"></i>
                                                Save Role
                                            </>
                                        )}
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            )}


            {/* Reusable Confirmation / Message Modal */}
            <Modal
                show={modal.show}
                title={modal.title}
                message={modal.message}
                type={modal.action ? "confirm" : "success"}
                darkmode={darkmode}
                confirmText="Delete"
                cancelText="Cancel"
                onClose={closeModal}
                onConfirm={
                    modal.action === "DELETE_ROLE"
                        ? handleConfirmDelete
                        : null
                }
                onOk={closeModal}
            />

        </div>
    );
}

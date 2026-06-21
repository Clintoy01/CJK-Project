import { useState, useEffect, useCallback } from "react";
import { Pencil, Trash2, UserPlus, Shield, Plus, AlertCircle, Loader2 } from "lucide-react";
import "../../styles/Employee.css";

const API = "http://localhost:5000/api";

export default function Employee() {
  const [employees, setEmployees]     = useState([]);
  const [roles, setRoles]             = useState([]);
  const [activeTab, setActiveTab]     = useState("employees");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);
  const [submitting, setSubmitting]   = useState(false);

  const defaultEmpForm = {
    firstName: "", lastName: "", dateOfBirth: "", Address: "",
    email: "", phoneNumber: "", username: "", password: "", role_id: "",
  };
  const defaultRoleForm = { roleName: "", roleDesc: "" };

  const [empForm, setEmpForm]   = useState(defaultEmpForm);
  const [roleForm, setRoleForm] = useState(defaultRoleForm);

  // ── Fetch ──────────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [empRes, roleRes] = await Promise.all([
        fetch(`${API}/employees`),
        fetch(`${API}/roles`),
      ]);

      if (!empRes.ok)  throw new Error(`Employees: ${empRes.status} ${empRes.statusText}`);
      if (!roleRes.ok) throw new Error(`Roles: ${roleRes.status} ${roleRes.statusText}`);

      const [empData, roleData] = await Promise.all([empRes.json(), roleRes.json()]);
      setEmployees(Array.isArray(empData) ? empData : []);
      setRoles(Array.isArray(roleData) ? roleData : []);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError(err.message || "Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // ── Open Modal ─────────────────────────────────────────────────────────
  const openModal = (item = null) => {
    setEditingItem(item);
    if (activeTab === "employees") {
      if (item) {
        // Destructure out nested/computed fields that shouldn't be sent back
        const { role, id, created_at, ...safeItem } = item;
        setEmpForm({
          ...defaultEmpForm,
          ...safeItem,
          dateOfBirth: item.dateOfBirth
            ? new Date(item.dateOfBirth).toISOString().split("T")[0]
            : "",
          role_id: item.role_id ?? "",
          password: "", // never pre-fill password
        });
      } else {
        setEmpForm(defaultEmpForm);
      }
    } else {
      if (item) {
        const { role_id, created_at, ...safeRole } = item;
        setRoleForm({ roleName: safeRole.roleName || "", roleDesc: safeRole.roleDesc || "" });
      } else {
        setRoleForm(defaultRoleForm);
      }
    }
    setIsModalOpen(true);
  };

  // ── Delete ─────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;
    try {
      const res = await fetch(
        `${API}/${activeTab === "employees" ? "employees" : "roles"}/${id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert(`Delete failed: ${err.message}`);
    }
  };

  // ── Submit ─────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const isEmployees = activeTab === "employees";
    const baseUrl     = `${API}/${isEmployees ? "employees" : "roles"}`;
    const isEdit      = !!editingItem;
    const url         = isEdit
      ? `${baseUrl}/${isEmployees ? editingItem.id : editingItem.role_id}`
      : baseUrl;
    const method = isEdit ? "PUT" : "POST";

    // Build body — for employee edit, omit empty password so backend keeps existing
    let body;
    if (isEmployees) {
      body = { ...empForm };
      if (isEdit && !body.password) delete body.password;
    } else {
      body = { ...roleForm };
    }

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      console.error("Submit failed:", err);
      alert(`Save failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const getInitials = (first, last) =>
    ((first?.[0] ?? "") + (last?.[0] ?? "")).toUpperCase();

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <div className="emp-page">

      {/* ── Header ── */}
      <div className="emp-header">
        <div>
          <div className="emp-title">User Management</div>
          <div className="emp-subtitle">Manage employees and their access roles</div>
        </div>
        <button className="emp-add-btn" onClick={() => openModal()}>
          {activeTab === "employees" ? <UserPlus size={16} /> : <Plus size={16} />}
          Add {activeTab === "employees" ? "Employee" : "Role"}
        </button>
      </div>

      {/* ── Tabs ── */}
      <div className="emp-tabs">
        <button
          className={`emp-tab ${activeTab === "employees" ? "active" : ""}`}
          onClick={() => setActiveTab("employees")}
        >
          <UserPlus size={15} /> Employees
        </button>
        <button
          className={`emp-tab ${activeTab === "roles" ? "active" : ""}`}
          onClick={() => setActiveTab("roles")}
        >
          <Shield size={15} /> User Roles
        </button>
      </div>

      {/* ── Error Banner ── */}
      {error && (
        <div className="emp-error-banner">
          <AlertCircle size={16} />
          <span>{error}</span>
          <button onClick={fetchData}>Retry</button>
        </div>
      )}

      {/* ── Table Card ── */}
      <div className="emp-table-card">
        <div className="emp-table-header">
          <span className="emp-table-title">
            {activeTab === "employees" ? "All Employees" : "All Roles"}
          </span>
          <span className="emp-count-badge">
            {activeTab === "employees" ? employees.length : roles.length} total
          </span>
        </div>

        <div className="emp-table-wrap">
          {loading ? (
            <div className="emp-loading">
              <Loader2 size={28} className="emp-spinner" />
              <span>Loading data…</span>
            </div>
          ) : (
            <table className="emp-table">
              <thead>
                <tr>
                  {activeTab === "employees" ? (
                    <>
                      <th>Employee</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Role</th>
                      <th>Phone</th>
                      <th className="col-actions">Actions</th>
                    </>
                  ) : (
                    <>
                      <th>ID</th>
                      <th>Role Name</th>
                      <th>Description</th>
                      <th className="col-actions">Actions</th>
                    </>
                  )}
                </tr>
              </thead>

              <tbody>
                {activeTab === "employees" ? (
                  employees.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="emp-empty">
                        No employees found. Click "Add Employee" to get started.
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>
                          <div className="emp-cell">
                            <div className="emp-avatar">
                              {getInitials(emp.firstName, emp.lastName)}
                            </div>
                            <div className="emp-name-block">
                              <span className="emp-full-name">
                                {emp.firstName} {emp.lastName}
                              </span>
                              <span className="emp-username">@{emp.username}</span>
                            </div>
                          </div>
                        </td>
                        <td>{emp.email}</td>
                        <td>
                          <span className="emp-address" title={emp.Address}>
                            {emp.Address || <span style={{ color: "var(--text-muted)" }}>—</span>}
                          </span>
                        </td>
                        <td>
                          <span className="role-badge">
                            {emp.role?.roleName || "Unknown"}
                          </span>
                        </td>
                        <td>{emp.phoneNumber}</td>
                        <td>
                          <div className="action-cell">
                            <button className="action-btn edit" onClick={() => openModal(emp)} title="Edit">
                              <Pencil size={14} />
                            </button>
                            <button className="action-btn del" onClick={() => handleDelete(emp.id)} title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )
                ) : (
                  roles.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="emp-empty">
                        No roles found. Click "Add Role" to get started.
                      </td>
                    </tr>
                  ) : (
                    roles.map((role) => (
                      <tr key={role.role_id}>
                        <td style={{ color: "var(--accent-1)", fontFamily: "Rajdhani, sans-serif", fontWeight: 700 }}>
                          #{role.role_id}
                        </td>
                        <td>
                          <span className="role-badge role-badge-blue">{role.roleName}</span>
                        </td>
                        <td>{role.roleDesc}</td>
                        <td>
                          <div className="action-cell">
                            <button className="action-btn edit" onClick={() => openModal(role)} title="Edit">
                              <Pencil size={14} />
                            </button>
                            <button className="action-btn del" onClick={() => handleDelete(role.role_id)} title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ── Modal ── */}
      {isModalOpen && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <div className="modal-card">
            <div className="modal-head">
              <span className="modal-title">
                {editingItem ? "Edit" : "Create"}{" "}
                {activeTab === "employees" ? "Employee" : "Role"}
              </span>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {activeTab === "employees" ? (
                  <div className="modal-grid">
                    <div className="form-field">
                      <label className="form-label">First Name</label>
                      <input required type="text" className="form-input" placeholder="Juan"
                        value={empForm.firstName}
                        onChange={(e) => setEmpForm({ ...empForm, firstName: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Last Name</label>
                      <input required type="text" className="form-input" placeholder="Dela Cruz"
                        value={empForm.lastName}
                        onChange={(e) => setEmpForm({ ...empForm, lastName: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Username</label>
                      <input required type="text" className="form-input" placeholder="juandelacruz"
                        value={empForm.username}
                        onChange={(e) => setEmpForm({ ...empForm, username: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">
                        Password{" "}
                        {editingItem && (
                          <span style={{ color: "var(--text-muted)", textTransform: "none", fontWeight: 400 }}>
                            (blank = keep current)
                          </span>
                        )}
                      </label>
                      <input
                        type="password"
                        required={!editingItem}
                        className="form-input"
                        placeholder="••••••••"
                        value={empForm.password}
                        onChange={(e) => setEmpForm({ ...empForm, password: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Email</label>
                      <input required type="email" className="form-input" placeholder="juan@email.com"
                        value={empForm.email}
                        onChange={(e) => setEmpForm({ ...empForm, email: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Phone Number</label>
                      <input required type="text" className="form-input" placeholder="09XX XXX XXXX"
                        value={empForm.phoneNumber}
                        onChange={(e) => setEmpForm({ ...empForm, phoneNumber: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Date of Birth</label>
                      <input required type="date" className="form-input"
                        value={empForm.dateOfBirth}
                        onChange={(e) => setEmpForm({ ...empForm, dateOfBirth: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Role</label>
                      <select required className="form-select"
                        value={empForm.role_id}
                        onChange={(e) => setEmpForm({ ...empForm, role_id: e.target.value })}>
                        <option value="">Select a role...</option>
                        {roles.map((r) => (
                          <option key={r.role_id} value={r.role_id}>{r.roleName}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-field full-col">
                      <label className="form-label">Address</label>
                      <textarea className="form-textarea" placeholder="Street, City, Province"
                        value={empForm.Address || ""}
                        onChange={(e) => setEmpForm({ ...empForm, Address: e.target.value })} />
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div className="form-field">
                      <label className="form-label">Role Name</label>
                      <input required type="text" className="form-input" placeholder="e.g. Manager"
                        value={roleForm.roleName}
                        onChange={(e) => setRoleForm({ ...roleForm, roleName: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Description</label>
                      <textarea className="form-textarea" placeholder="Describe this role..."
                        value={roleForm.roleDesc || ""}
                        onChange={(e) => setRoleForm({ ...roleForm, roleDesc: e.target.value })} />
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-save" disabled={submitting}>
                  {submitting ? <Loader2 size={14} className="emp-spinner" /> : null}
                  {submitting ? "Saving…" : "Save Changes ◆"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";
import { Pencil, Trash2, Plus, BookOpen } from "lucide-react";
import "../../styles/Employee.css"; 

export default function Subject() {
  const [subjects, setSubjects]       = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    subjectCode: "",
    subjectName: "",
    description: "",
    units: "3",
  });

  useEffect(() => { fetchSubjects(); }, []);

  const fetchSubjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/subjects");
      if (!res.ok) {
        console.error("Failed to fetch subjects:", res.status, res.statusText);
        setSubjects([]);
        return;
      }
      const data = await res.json();
      setSubjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch subjects", err);
      setSubjects([]);
    }
  };

  const openModal = (item = null) => {
    setEditingItem(item);
    setForm(item ? {
      subjectCode: item.subjectCode,
      subjectName: item.subjectName,
      description: item.description || "",
      units:       String(item.units),
    } : { subjectCode: "", subjectName: "", description: "", units: "3" });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) return;
    try {
      await fetch(`http://localhost:5000/api/subjects/${id}`, { method: "DELETE" });
      fetchSubjects();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url    = editingItem
      ? `http://localhost:5000/api/subjects/${editingItem.id}`
      : "http://localhost:5000/api/subjects";
    const method = editingItem ? "PUT" : "POST";
    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setIsModalOpen(false);
      fetchSubjects();
    } catch (err) {
      console.error("Submit failed", err);
    }
  };

  return (
    <div className="emp-page">

      {/* ── Header ── */}
      <div className="emp-header">
        <div>
          <div className="emp-title">Subject Management</div>
          <div className="emp-subtitle">Manage academic subjects and their details</div>
        </div>
        <button className="emp-add-btn" onClick={() => openModal()}>
          <Plus size={16} /> Add Subject
        </button>
      </div>

      {/* ── Table Card ── */}
      <div className="emp-table-card">
        <div className="emp-table-header">
          <span className="emp-table-title">All Subjects</span>
          <span className="emp-count-badge">{subjects.length} total</span>
        </div>

        <div className="emp-table-wrap">
          <table className="emp-table">
            <thead>
              <tr>
                <th>Subject Code</th>
                <th>Subject Name</th>
                <th>Description</th>
                <th>Units</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="emp-empty">
                    No subjects found. Click "Add Subject" to get started.
                  </td>
                </tr>
              ) : (
                subjects.map((subject) => (
                  <tr key={subject.id}>
                    {/* Subject Code */}
                    <td>
                      <span style={{
                        fontFamily: "Rajdhani, sans-serif",
                        fontWeight: 700,
                        color: "var(--accent-1)",
                        fontSize: "13px",
                        letterSpacing: "0.5px",
                      }}>
                        {subject.subjectCode}
                      </span>
                    </td>

                    {/* Subject Name */}
                    <td>
                      <div className="emp-cell">
                        <div style={{
                          width: "34px", height: "34px",
                          borderRadius: "10px",
                          background: "linear-gradient(135deg, var(--accent-3), var(--accent-4))",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0,
                        }}>
                          <BookOpen size={15} color="#fff" />
                        </div>
                        <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "13px" }}>
                          {subject.subjectName}
                        </span>
                      </div>
                    </td>

                    {/* Description */}
                    <td>
                      <span className="emp-address" title={subject.description}>
                        {subject.description || <span style={{ color: "var(--text-muted)" }}>—</span>}
                      </span>
                    </td>

                    {/* Units */}
                    <td>
                      <span className="role-badge role-badge-blue">
                        {subject.units} {subject.units === 1 ? "unit" : "units"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="action-cell">
                        <button className="action-btn edit" onClick={() => openModal(subject)} title="Edit">
                          <Pencil size={14} />
                        </button>
                        <button className="action-btn del" onClick={() => handleDelete(subject.id)} title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
                {editingItem ? "Edit" : "Create"} Subject
              </span>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="modal-grid">
                  <div className="form-field">
                    <label className="form-label">Subject Code</label>
                    <input
                      required type="text" className="form-input"
                      placeholder="e.g. CS101"
                      value={form.subjectCode}
                      onChange={(e) => setForm({ ...form, subjectCode: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Units</label>
                    <input
                      required type="number" className="form-input"
                      min="1" max="6" placeholder="3"
                      value={form.units}
                      onChange={(e) => setForm({ ...form, units: e.target.value })}
                    />
                  </div>
                  <div className="form-field full-col">
                    <label className="form-label">Subject Name</label>
                    <input
                      required type="text" className="form-input"
                      placeholder="e.g. Introduction to Computer Science"
                      value={form.subjectName}
                      onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                    />
                  </div>
                  <div className="form-field full-col">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Brief description of this subject..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Save Changes ◆
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

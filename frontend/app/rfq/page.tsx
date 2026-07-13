"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

type Employee = {
  employee_id: string;
  name: string;
};

type RFQForm = {
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  projectTitle: string;
  productCategory: string;
  deadline: string;
  priority: string;
  deliveryLocation: string;
  assignedPerson: string;
  specifications: string;
  additionalNotes: string;
};

export default function RFQPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [form, setForm] = useState<RFQForm>({
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    projectTitle: "",
    productCategory: "",
    deadline: "",
    priority: "",
    deliveryLocation: "",
    assignedPerson: "",
    specifications: "",
    additionalNotes: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get<Employee[]>(`${API}/employees/`);
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch employees");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setForm({
      companyName: "",
      contactPerson: "",
      phone: "",
      email: "",
      projectTitle: "",
      productCategory: "",
      deadline: "",
      priority: "",
      deliveryLocation: "",
      assignedPerson: "",
      specifications: "",
      additionalNotes: "",
    });
  };

  const submitRFQ = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
if (
  !form.companyName ||
  !form.contactPerson ||
  !form.phone ||
  !form.email ||
  !form.projectTitle ||
  !form.productCategory ||
  !form.deadline ||
  !form.priority ||
  !form.deliveryLocation ||
  !form.assignedPerson ||
  !form.specifications
) {
  alert("Please fill all required fields");
  return;
}

if (!/^\d{10}$/.test(form.phone)) {
  alert("Phone number must contain exactly 10 digits");
  return;
}

    alert("RFQ submitted successfully!");
    console.log("RFQ Data:", form);
    clearForm();
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Request for Quotation</h1>
          <p style={styles.subtitle}>
            Submit your project requirements and quotation details.
          </p>
        </div>

        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </header>

      <main style={styles.container}>
        <section style={styles.infoCard}>
          <h2 style={styles.infoTitle}>RFQ Process</h2>
          <p style={styles.infoText}>
            Fill in company details, project requirements, timeline, assigned
            person, and technical specifications.
          </p>

          <div style={styles.steps}>
            <div style={styles.step}>1. Company Details</div>
            <div style={styles.step}>2. Project Information</div>
            <div style={styles.step}>3. Assign Employee</div>
            <div style={styles.step}>4. Submit RFQ</div>
          </div>
        </section>

        <form onSubmit={submitRFQ} style={styles.formCard}>
          <h2 style={styles.sectionTitle}>Company Information</h2>

          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>Company Name *</label>
              <input
                style={styles.input}
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Contact Person *</label>
              <input
                style={styles.input}
                name="contactPerson"
                value={form.contactPerson}
                onChange={handleChange}
                placeholder="Enter contact person"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Phone Number *</label>
              <input
  style={styles.input}
  name="phone"
  value={form.phone}
  maxLength={10}
  onChange={(e) =>
    setForm({
      ...form,
      phone: e.target.value.replace(/\D/g, ""),
    })
  }
  placeholder="Enter 10 digit phone number"
/>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Email *</label>
              <input
                style={styles.input}
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
              />
            </div>
          </div>

          <h2 style={styles.sectionTitle}>Project Information</h2>

          <div style={styles.grid}>
            <div style={styles.field}>
              <label style={styles.label}>Project Title *</label>
              <input
                style={styles.input}
                name="projectTitle"
                value={form.projectTitle}
                onChange={handleChange}
                placeholder="Enter project title"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Product Category *</label>
              <select
                style={styles.input}
                name="productCategory"
                value={form.productCategory}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="Website Development">Website Development</option>
                <option value="Mobile App Development">
                  Mobile App Development
                </option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Expected Deadline *</label>
              <input
                style={styles.input}
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Priority *</label>
              <select
                style={styles.input}
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="">Select priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Delivery Location *</label>
              <input
                style={styles.input}
                name="deliveryLocation"
                value={form.deliveryLocation}
                onChange={handleChange}
                placeholder="City / State / Country"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Assigned Person *</label>
              <select
                style={styles.input}
                name="assignedPerson"
                value={form.assignedPerson}
                onChange={handleChange}
              >
                <option value="">Select employee</option>

                {employees.map((emp) => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.name} - {emp.employee_id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Technical Specifications *</label>
            <textarea
              style={styles.textarea}
              name="specifications"
              value={form.specifications}
              onChange={handleChange}
              placeholder="Describe requirements, features, design expectations, technologies, integrations, etc."
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Additional Notes</label>
            <textarea
              style={styles.textarea}
              name="additionalNotes"
              value={form.additionalNotes}
              onChange={handleChange}
              placeholder="Any extra information..."
            />
          </div>
                
          <div style={styles.actions}>
            <button type="submit" style={styles.submitBtn}>
              Submit RFQ
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f4f7fb",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "28px 34px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
    marginBottom: "30px",
  },
  title: {
    margin: 0,
    fontSize: "34px",
    color: "#111827",
  },
  subtitle: {
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "15px",
  },
  logoutBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "11px 22px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "600",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "28px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  infoCard: {
    background: "#06142e",
    color: "white",
    padding: "28px",
    borderRadius: "18px",
    height: "fit-content",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
  },
  infoTitle: {
    margin: "0 0 14px",
    fontSize: "24px",
  },
  infoText: {
    color: "#cbd5e1",
    lineHeight: "1.6",
    fontSize: "14px",
  },
  steps: {
    marginTop: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  step: {
    background: "rgba(255,255,255,0.1)",
    padding: "13px",
    borderRadius: "10px",
    fontSize: "14px",
  },
  formCard: {
    background: "#ffffff",
    padding: "34px",
    borderRadius: "18px",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
  },
  sectionTitle: {
    fontSize: "22px",
    margin: "0 0 20px",
    color: "#111827",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "18px",
    marginBottom: "28px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "18px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    height: "44px",
    padding: "0 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    fontSize: "14px",
    outline: "none",
    width: "100%",
    background: "white",
  },
  textarea: {
    minHeight: "120px",
    padding: "14px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    fontSize: "14px",
    resize: "vertical",
    outline: "none",
    width: "100%",
    fontFamily: "Arial, sans-serif",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "14px",
    marginTop: "20px",
  },
  submitBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 26px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "600",
  },
};
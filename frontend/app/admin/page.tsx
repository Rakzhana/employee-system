"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const API = "http://127.0.0.1:8000/api";
const rowsPerPage = 5;

type Employee = {
  employee_id: string;
  name: string;
  mobile: string;
  salary: string | number;
  email: string;
  department: string;
  created_date?: string;
};

type Draft = {
  id: number;
  name?: string;
  mobile?: string;
  salary?: string | number;
  email?: string;
  department?: string;
  created_date?: string;
};

type Credential = {
  id: number;
  employee_id: string;
  name: string;
  password: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [active, setActive] = useState("employees");

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    salary: "",
    email: "",
    department: "",
  });

  const [credentialForm, setCredentialForm] = useState({
    employee_id: "",
    name: "",
    password: "",
  });

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [credentials, setCredentials] = useState<Credential[]>([]);

  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(null);
  const [editingDraftId, setEditingDraftId] = useState<number | null>(null);
  const [editingCredentialId, setEditingCredentialId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [employeePage, setEmployeePage] = useState(1);
  const [draftPage, setDraftPage] = useState(1);
  const [credentialPage, setCredentialPage] = useState(1);

  const [todayCount, setTodayCount] = useState(0);
  const [nextEmployeeId, setNextEmployeeId] = useState("");

  const currentEmployees = employees.slice(
    (employeePage - 1) * rowsPerPage,
    employeePage * rowsPerPage
  );

  const currentDrafts = drafts.slice(
    (draftPage - 1) * rowsPerPage,
    draftPage * rowsPerPage
  );

  const currentCredentials = credentials.slice(
    (credentialPage - 1) * rowsPerPage,
    credentialPage * rowsPerPage
  );

  const totalEmployeePages = Math.ceil(employees.length / rowsPerPage);
  const totalDraftPages = Math.ceil(drafts.length / rowsPerPage);
  const totalCredentialPages = Math.ceil(credentials.length / rowsPerPage);

  const getErrorMessage = (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return JSON.stringify(error.response?.data || error.message);
    }
    return "Something went wrong";
  };

  const resetForm = () => {
    setForm({
      name: "",
      mobile: "",
      salary: "",
      email: "",
      department: "",
    });

    setEditingEmployeeId(null);
    setEditingDraftId(null);
  };

  const resetCredentialForm = () => {
    setCredentialForm({
      employee_id: "",
      name: "",
      password: "",
    });

    setEditingCredentialId(null);
  };

  const fetchTodayStats = async () => {
    const today = new Date().toISOString().split("T")[0];
    const todayCompact = today.replaceAll("-", "");

    try {
      const res = await axios.get<Employee[]>(`${API}/employees/`, {
        params: { date: today },
      });

      const todayEmployees = res.data;
      setTodayCount(todayEmployees.length);

      let nextNumber = 1;

      if (todayEmployees.length > 0) {
        const lastId = todayEmployees
          .map((emp) => emp.employee_id)
          .filter(Boolean)
          .sort()
          .pop();

        if (lastId) {
          nextNumber = Number(lastId.slice(-3)) + 1;
        }
      }

      setNextEmployeeId(
        `EMP${todayCompact}${String(nextNumber).padStart(3, "0")}`
      );
    } catch (error) {
      console.log(error);
    }
  };

  const fetchData = async () => {
    try {
      const [empRes, draftRes, credRes] = await Promise.all([
        axios.get<Employee[]>(`${API}/employees/`),
        axios.get<Draft[]>(`${API}/drafts/`, {
          params: { search, date: selectedDate },
        }),
        axios.get<Credential[]>(`${API}/credentials/`),
      ]);

      setEmployees(empRes.data);
      setDrafts(draftRes.data);
      setCredentials(credRes.data);

      setEmployeePage(1);
      setDraftPage(1);
      setCredentialPage(1);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") || sessionStorage.getItem("isLoggedIn");

    const userType =
      localStorage.getItem("userType") || sessionStorage.getItem("userType");

    if (isLoggedIn !== "true" || userType !== "admin") {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    fetchData();
    fetchTodayStats();
  }, [search, selectedDate]);

  const validateEmployee = () => {
    if (
      !form.name ||
      !form.mobile ||
      !form.salary ||
      !form.email ||
      !form.department
    ) {
      alert("All fields are required");
      return false;
    }

    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      alert("Name should contain only alphabets");
      return false;
    }

    if (!/^\d{10}$/.test(form.mobile)) {
      alert("Mobile must be exactly 10 digits");
      return false;
    }

    if (form.salary.length >= 8) {
      alert("Salary must be less than 8 digits");
      return false;
    }

    if (form.email.length > 32 || !form.email.endsWith("@gmail.com")) {
      alert("Email must end with @gmail.com");
      return false;
    }

    if (!/^[A-Za-z\s]+$/.test(form.department)) {
      alert("Department should contain only alphabets");
      return false;
    }

    return true;
  };

  const validateDraft = () => {
    if (form.name && !/^[A-Za-z\s]+$/.test(form.name)) {
      alert("Invalid Name");
      return false;
    }

    if (form.mobile && !/^\d{10}$/.test(form.mobile)) {
      alert("Invalid Mobile");
      return false;
    }

    if (form.salary && form.salary.length >= 8) {
      alert("Invalid Salary");
      return false;
    }

    if (
      form.email &&
      (form.email.length > 32 || !form.email.endsWith("@gmail.com"))
    ) {
      alert("Invalid Email");
      return false;
    }

    if (form.department && !/^[A-Za-z\s]+$/.test(form.department)) {
      alert("Invalid Department");
      return false;
    }

    return true;
  };

  const validateCredential = () => {
    if (
      !credentialForm.employee_id ||
      !credentialForm.name ||
      !credentialForm.password
    ) {
      alert("Please select employee and enter password");
      return false;
    }

    const exists = credentials.some(
      (cred) =>
        cred.employee_id === credentialForm.employee_id &&
        cred.id !== editingCredentialId
    );

    if (exists) {
      alert("Credentials already exist for this employee");
      return false;
    }

    return true;
  };

  const createEmployee = async () => {
    if (!validateEmployee()) return;

    try {
      if (editingEmployeeId) {
        await axios.put(`${API}/employees/${editingEmployeeId}/`, form);
        alert("Employee updated successfully");
      } else {
        await axios.post(`${API}/employees/`, form);
        alert("Employee created successfully");
      }

      resetForm();
      await fetchData();
      await fetchTodayStats();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  const saveDraft = async () => {
    if (!validateDraft()) return;

    try {
      if (editingDraftId) {
        await axios.put(`${API}/drafts/${editingDraftId}/`, form);
        alert("Draft updated successfully");
      } else {
        await axios.post(`${API}/drafts/`, form);
        alert("Draft saved successfully");
      }

      resetForm();
      await fetchData();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  const createCredential = async () => {
    if (!validateCredential()) return;

    try {
      if (editingCredentialId) {
        await axios.put(
          `${API}/credentials/${editingCredentialId}/`,
          credentialForm
        );
        alert("Credential updated successfully");
      } else {
        await axios.post(`${API}/credentials/`, credentialForm);
        alert("Credential created successfully");
      }

      resetCredentialForm();
      await fetchData();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  const editEmployee = (emp: Employee) => {
    setEditingEmployeeId(emp.employee_id);
    setEditingDraftId(null);

    setForm({
      name: emp.name,
      mobile: emp.mobile,
      salary: String(emp.salary),
      email: emp.email,
      department: emp.department,
    });

    setActive("employees");
  };

  const editDraft = (draft: Draft) => {
    setEditingDraftId(draft.id);
    setEditingEmployeeId(null);

    setForm({
      name: draft.name || "",
      mobile: draft.mobile || "",
      salary: draft.salary ? String(draft.salary) : "",
      email: draft.email || "",
      department: draft.department || "",
    });

    setActive("employees");
  };

  const editCredential = (credential: Credential) => {
    setEditingCredentialId(credential.id);

    setCredentialForm({
      employee_id: credential.employee_id || "",
      name: credential.name || "",
      password: credential.password || "",
    });

    setActive("credentials");
  };

  const deleteEmployee = async (id: string) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    try {
      await axios.delete(`${API}/employees/${id}/`);
      alert("Employee deleted");
      await fetchData();
      await fetchTodayStats();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  const deleteDraft = async (id: number) => {
    if (!confirm("Are you sure you want to delete this draft?")) return;

    try {
      await axios.delete(`${API}/drafts/${id}/`);
      alert("Draft deleted");
      await fetchData();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  const deleteCredential = async (id: number) => {
    if (!confirm("Are you sure you want to delete this credential?")) return;

    try {
      await axios.delete(`${API}/credentials/${id}/`);
      alert("Credential deleted");
      await fetchData();
    } catch (error) {
      alert(getErrorMessage(error));
    }
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <button onClick={() => setActive("employees")}>Employees</button>
        <button onClick={() => setActive("drafts")}>Drafts</button>
        <button onClick={() => setActive("credentials")}>Credentials</button>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            sessionStorage.clear();
            router.push("/login");
          }}
        >
          Logout
        </button>
      </aside>

      <main className="content">
        {active === "employees" && (
          <div>
            <h1>Employees Section</h1>

            <div className="stats-container">
              <div className="stats-card">
                <h3>Next Employee ID</h3>
                <p>{nextEmployeeId}</p>
              </div>

              <div className="stats-card">
                <h3>Employees Registered Today</h3>
                <p>{todayCount}</p>
              </div>
            </div>

            <div className="card">
              <h2>
                {editingEmployeeId
                  ? "Update Employee"
                  : editingDraftId
                  ? "Update Draft"
                  : "Create Employee"}
              </h2>

              <input
                type="text"
                placeholder="Name"
                maxLength={25}
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value.replace(/[^A-Za-z\s]/g, ""),
                  })
                }
              />

              <input
                type="text"
                placeholder="Mobile"
                maxLength={10}
                value={form.mobile}
                onChange={(e) =>
                  setForm({
                    ...form,
                    mobile: e.target.value.replace(/\D/g, ""),
                  })
                }
              />

              <input
                type="text"
                placeholder="Salary"
                maxLength={7}
                value={form.salary}
                onChange={(e) =>
                  setForm({
                    ...form,
                    salary: e.target.value.replace(/\D/g, ""),
                  })
                }
              />

              <input
                type="email"
                placeholder="Email"
                maxLength={32}
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Department"
                maxLength={14}
                value={form.department}
                onChange={(e) =>
                  setForm({
                    ...form,
                    department: e.target.value.replace(/[^A-Za-z\s]/g, ""),
                  })
                }
              />

              <div style={{ marginTop: "15px" }}>
                {!editingDraftId && (
                  <button onClick={createEmployee}>
                    {editingEmployeeId ? "Update Employee" : "Create Employee"}
                  </button>
                )}

                {!editingEmployeeId && (
                  <button style={{ marginLeft: "10px" }} onClick={saveDraft}>
                    {editingDraftId ? "Update Draft" : "Save Draft"}
                  </button>
                )}

                {(editingEmployeeId || editingDraftId) && (
                  <button style={{ marginLeft: "10px" }} onClick={resetForm}>
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <div className="filters">
              <input
                type="text"
                placeholder="Search employee by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>Salary</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: "center" }}>
                        No Employee Records Found
                      </td>
                    </tr>
                  ) : (
                    currentEmployees.map((emp) => (
                      <tr key={emp.employee_id}>
                        <td>{emp.employee_id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.mobile}</td>
                        <td>{emp.salary}</td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{emp.created_date}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => editEmployee(emp)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteEmployee(emp.employee_id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <button
                  disabled={employeePage === 1}
                  onClick={() => setEmployeePage(employeePage - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {employeePage} of {totalEmployeePages || 1}
                </span>

                <button
                  disabled={
                    employeePage === totalEmployeePages ||
                    totalEmployeePages === 0
                  }
                  onClick={() => setEmployeePage(employeePage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {active === "drafts" && (
          <div>
            <h1>Drafts Section</h1>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>Salary</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentDrafts.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: "center" }}>
                        No Draft Records Found
                      </td>
                    </tr>
                  ) : (
                    currentDrafts.map((draft) => (
                      <tr key={draft.id}>
                        <td>{draft.name}</td>
                        <td>{draft.mobile}</td>
                        <td>{draft.salary}</td>
                        <td>{draft.email}</td>
                        <td>{draft.department}</td>
                        <td>{draft.created_date}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => editDraft(draft)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteDraft(draft.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <button
                  disabled={draftPage === 1}
                  onClick={() => setDraftPage(draftPage - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {draftPage} of {totalDraftPages || 1}
                </span>

                <button
                  disabled={
                    draftPage === totalDraftPages || totalDraftPages === 0
                  }
                  onClick={() => setDraftPage(draftPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {active === "credentials" && (
          <div>
            <h1>Credentials Section</h1>

            <div className="card">
              <h2>
                {editingCredentialId
                  ? "Update Credentials"
                  : "Create Credentials"}
              </h2>

              <select
                value={credentialForm.employee_id}
                disabled={!!editingCredentialId}
                onChange={(e) => {
                  const selectedEmployee = employees.find(
                    (emp) => emp.employee_id === e.target.value
                  );

                  if (!selectedEmployee) {
                    resetCredentialForm();
                    return;
                  }

                  const alreadyExists = credentials.some(
                    (cred) =>
                      cred.employee_id === selectedEmployee.employee_id ||
                      cred.name.toLowerCase() ===
                        selectedEmployee.name.toLowerCase()
                  );

                  if (alreadyExists && !editingCredentialId) {
                    alert("Credentials already exist for this employee");
                    resetCredentialForm();
                    return;
                  }

                  setCredentialForm({
                    employee_id: selectedEmployee.employee_id,
                    name: selectedEmployee.name,
                    password: "",
                  });
                }}
              >
                <option value="">Select Employee</option>

                {employees.map((emp) => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.name} - {emp.employee_id}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Employee Name"
                value={credentialForm.name}
                readOnly
              />

              <input
                type="password"
                placeholder="Enter Password"
                value={credentialForm.password}
                onChange={(e) =>
                  setCredentialForm({
                    ...credentialForm,
                    password: e.target.value,
                  })
                }
              />

              <button onClick={createCredential}>
                {editingCredentialId
                  ? "Update Credentials"
                  : "Create Credentials"}
              </button>

              {editingCredentialId && (
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={resetCredentialForm}
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Password</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentCredentials.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center" }}>
                        No Credentials Found
                      </td>
                    </tr>
                  ) : (
                    currentCredentials.map((credential) => (
                      <tr key={credential.id}>
                        <td>{credential.id}</td>
                        <td>{credential.employee_id || "Not assigned"}</td>
                        <td>{credential.name}</td>
                        <td>{credential.password}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => editCredential(credential)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteCredential(credential.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <button
                  disabled={credentialPage === 1}
                  onClick={() => setCredentialPage(credentialPage - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {credentialPage} of {totalCredentialPages || 1}
                </span>

                <button
                  disabled={
                    credentialPage === totalCredentialPages ||
                    totalCredentialPages === 0
                  }
                  onClick={() => setCredentialPage(credentialPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
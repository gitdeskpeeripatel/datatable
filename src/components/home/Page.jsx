import React from 'react';
import "./Page.css"; // <-- NEW CSS FILE

function Page({ employee, handleChange, handleSubmit, editId, error }) {
  return (
    <div className="emp-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <form onSubmit={handleSubmit} className="emp-card glass">

              <h2 className="emp-title">
                {editId ? "Edit Employee" : "Add Employee"}
              </h2>

              {["employee", "email", "department", "salary"].map((field, idx) => (
                <div className="mb-3" key={idx}>
                  <label className="emp-label">
                    {field === "ename"
                      ? "Employee Name"
                      : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>

                  <input
                    type={
                      field === "salary"
                        ? "number"
                        : field === "email"
                        ? "email"
                        : "text"
                    }
                    name={field}
                    value={employee[field] || ""}
                    onChange={handleChange}
                    className="form-control emp-input"
                    placeholder={`Enter ${field}`}
                  />

                  {error?.[field] && (
                    <span className="error-text">{error[field]}</span>
                  )}
                </div>
              ))}

              <button type="submit" className="emp-btn w-100">
                {editId ? "Update" : "Submit"}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

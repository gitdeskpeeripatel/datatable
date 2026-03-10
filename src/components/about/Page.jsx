import React, { useState } from "react";
import "./Page.css"; // <-- NEW CSS FILE

function Page({
  list,
  handleDelete,
  handleEdit,
  totalPage,
  currentPage,
  setCurrentPage,
  handleSort,
}) {
  const [openDropdown, setOpenDropdown] = useState(false);

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < totalPage && setCurrentPage(currentPage + 1);

  return (
    <div className="list-container">
      <div className="container">
        {/* Header section */}
        <div className="row justify-content-center">
          <div className="col-12 d-flex justify-content-between align-items-center mb-4">
            <h2 className="list-title">Employees List</h2>

            {/* Sort Dropdown */}
            <div className="sort-wrapper">
              <button
                className="sort-btn"
                onClick={() => setOpenDropdown(!openDropdown)}
              >
                Sort ▾
              </button>

              {openDropdown && (
                <div className="sort-dropdown glass">
                  <p onClick={() => { handleSort("asc"); setOpenDropdown(false); }}>
                    A → Z (Asc)
                  </p>
                  <p onClick={() => { handleSort("desc"); setOpenDropdown(false); }}>
                    Z → A (Desc)
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Table Section */}
          <div className="col-12">
            <table className="table list-table glass">
              <thead>
                <tr>
                  {["Sr. No", "Name", "Email", "Department", "Salary", "Action"].map(
                    (h, i) => (
                      <th key={i}>{h}</th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {list.length ? (
                  list.map((value, index) => {
                    const { ename, email, department, salary, id } = value;

                    return (
                      <tr key={id}>
                        <td>{(currentPage - 1) * 5 + (index + 1)}</td>
                        <td>{ename}</td>
                        <td>{email}</td>
                        <td>{department}</td>
                        <td>{salary}</td>
                        <td>
                          <button className="btn-del" onClick={() => handleDelete(id)}>
                            Delete
                          </button>
                          <button className="btn-edit" onClick={() => handleEdit(id)}>
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="no-data">
                      No Data Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="pagination">
              <button disabled={currentPage === 1} onClick={handlePrev}>
                Prev
              </button>

              {[...Array(totalPage)].map((_, i) => (
                <button
                  key={i}
                  className={currentPage === i + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button disabled={currentPage === totalPage} onClick={handleNext}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

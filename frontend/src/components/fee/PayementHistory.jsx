import { useEffect, useMemo, useState } from "react";
import "./fee.css";
import axios from "axios";
import { toast } from "react-toastify";

const PaymentHistory = () => {
  const [paymentList, setPaymentList] = useState([]);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    const getPaymentList = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/fee/paymentHistory/`,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );

        setPaymentList([...(res.data?.paymentHistory || [])].reverse());
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong");
      }
    };

    getPaymentList();
  }, []);

  const filteredList = useMemo(() => {
    let data = paymentList;

    if (search.trim() !== "") {
      const q = search.trim().toLowerCase();
      data = data.filter(
        (p) =>
          (p.paidBy || "").toLowerCase().includes(q) ||
          (p.phone || "").toLowerCase().includes(q) ||
          (p.remarks || "").toLowerCase().includes(q)
      );
    }

    if (fromDate) {
      const start = new Date(fromDate);
      start.setHours(0, 0, 0, 0);
      data = data.filter((p) => new Date(p.createdAt) >= start);
    }

    if (toDate) {
      const end = new Date(toDate);
      end.setHours(23, 59, 59, 999);
      data = data.filter((p) => new Date(p.createdAt) <= end);
    }

    return data;
  }, [search, fromDate, toDate, paymentList]);

  const resetFilters = () => {
    setSearch("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(filteredList.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const indexLast = safePage * rowsPerPage;
  const indexFirst = indexLast - rowsPerPage;
  const currentRows = filteredList.slice(indexFirst, indexLast);

  return (
    <div className="payment-container bg-white rounded-2xl border border-indigo-100 shadow-sm">
      <h2 className="title">Payment History</h2>

      <div className="filters-section">
        <input
          type="text"
          placeholder="Search student, phone, or note..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="filter-input"
          style={{ textTransform: "none", minWidth: "220px" }}
        />

        <input
          type="date"
          className="filter-input"
          value={fromDate}
          onChange={(e) => {
            setFromDate(e.target.value);
            setPage(1);
          }}
        />

        <input
          type="date"
          className="filter-input"
          value={toDate}
          onChange={(e) => {
            setToDate(e.target.value);
            setPage(1);
          }}
        />

        <button type="button" className="reset-btn" onClick={resetFilters}>
          Reset
        </button>
      </div>

      <div className="table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Note</th>
            </tr>
          </thead>

          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((p, index) => (
                <tr key={p._id || index}>
                  <td>{indexFirst + index + 1}</td>
                  <td>{p.paidBy}</td>
                  <td>₹ {Number(p.amount || 0).toLocaleString("en-IN")}</td>
                  <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td>{p.remarks || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No payment records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredList.length > 0 && (
        <div className="pagination">
          <button
            type="button"
            className="page-btn"
            disabled={safePage === 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            Prev
          </button>

          <span className="page-info">
            Page {safePage} of {totalPages}
          </span>

          <button
            type="button"
            className="page-btn"
            disabled={safePage === totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;

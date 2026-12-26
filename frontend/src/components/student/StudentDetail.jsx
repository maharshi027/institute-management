import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  IndianRupee,
  Receipt,
  AlertCircle,
} from "lucide-react";

const StudentDetail = () => {
  const params = useParams();
  const [student, setStudent] = useState(null);
  const [feePayment, setFeePayment] = useState([]);
  const [batch, setBatch] = useState(null);
  const [feeSummary, setFeeSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const getStudentDetails = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/student/student-details/${params.id}`,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        setBatch(res.data.batchDetails || null);
        setFeePayment(Array.isArray(res.data.feeDetails) ? res.data.feeDetails : []);
        setStudent(res.data.studentDetails || null);
        setFeeSummary(res.data.feeSummary || null);
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getStudentDetails();
  }, [params.id]);

  const deleteStudent = async (studentId) => {
    if (!window.confirm("Are you sure want to delete this student?")) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_REACT_BACKEND_URL}/student/${studentId}`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      toast.success("Student deleted successfully!");
      if (batch?._id) {
        navigate(`/dashboard/batch-details/${batch._id}`);
      } else {
        navigate("/dashboard/students");
      }
    } catch (err) {
      toast.error("Error deleting student!");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-indigo-100 p-10 text-center text-muted-foreground">
        Loading student details...
      </div>
    );
  }

  if (!student) {
    return (
      <div className="bg-white rounded-2xl border border-indigo-100 p-10 text-center">
        <p className="text-muted-foreground mb-4">Student not found.</p>
        <button
          type="button"
          onClick={() => navigate("/dashboard/students")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
        >
          <ArrowLeft size={15} /> Back to Students
        </button>
      </div>
    );
  }

  // Compute fee breakdown (prefer backend summary, fall back cleanly)
  const totalBatchFee = Number(feeSummary?.totalBatchFee ?? batch?.price ?? 0);
  const totalPaid = Number(
    feeSummary?.totalPaid ??
      feePayment.reduce((sum, fee) => sum + Number(fee.amount || 0), 0)
  );
  const pendingFee = Number(
    feeSummary?.pendingFee ?? Math.max(0, totalBatchFee - totalPaid)
  );
  const extraPaid = totalPaid > totalBatchFee && totalBatchFee > 0 ? totalPaid - totalBatchFee : 0;
  const paymentStatus =
    feeSummary?.paymentStatus ||
    (totalBatchFee > 0 && pendingFee === 0
      ? "Paid"
      : totalPaid > 0
        ? "Partial"
        : "Unpaid");
  const progressPct =
    totalBatchFee > 0 ? Math.min(100, Math.round((totalPaid / totalBatchFee) * 100)) : 0;

  const statusMeta = {
    Paid: {
      badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
      icon: CheckCircle2,
      label: "Fully Paid",
    },
    Partial: {
      badge: "bg-amber-100 text-amber-800 border-amber-200",
      icon: Clock,
      label: "Partial Payment",
    },
    Unpaid: {
      badge: "bg-rose-100 text-rose-700 border-rose-200",
      icon: AlertCircle,
      label: "Not Paid (Full Bakaya)",
    },
  }[paymentStatus];
  const StatusIcon = statusMeta.icon;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${statusMeta.badge}`}
        >
          <StatusIcon size={14} />
          {statusMeta.label}
        </span>
      </div>

      {/* Student Profile Card */}
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 flex flex-wrap items-center gap-6">
        <img
          src={student.avatarUrl}
          alt={student.studentName}
          className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl object-contain bg-slate-50 border-2 border-indigo-100 p-1 shadow-sm shrink-0"
        />

        <div className="flex-1 min-w-[220px] space-y-1.5 text-sm text-slate-700">
          <h1 className="text-2xl font-extrabold text-indigo-700">
            {student.studentName}
          </h1>
          <p>
            <strong className="text-foreground">Phone:</strong> {student.phone}
          </p>
          <p>
            <strong className="text-foreground">Date of Birth:</strong>{" "}
            {student.dob || "Not Provided"}
          </p>
          <p>
            <strong className="text-foreground">Address:</strong>{" "}
            {student.address || "Not Provided"}
          </p>
          <p>
            <strong className="text-foreground">Batch:</strong>{" "}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs">
              {batch?.batchName || "Not Assigned"}
            </span>
          </p>
        </div>

        <div className="flex flex-row sm:flex-col gap-2.5 w-full sm:w-auto">
          {pendingFee > 0 && (
            <button
              type="button"
              onClick={() =>
                navigate("/dashboard/collect-fee", {
                  state: {
                    prefill: {
                      phone: student.phone,
                      studentName: student.studentName,
                      batchId: student.batchId,
                      batchName: batch?.batchName || "",
                      batchPrice: totalBatchFee,
                      pendingFee,
                      avatarUrl: student.avatarUrl,
                    },
                  },
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <Receipt size={16} /> Collect Fee
            </button>
          )}
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
            onClick={() =>
              navigate(`/dashboard/update-student/${student._id}`, {
                state: { studentData: student },
              })
            }
          >
            <FaEdit /> Edit
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm transition-colors"
            onClick={() => deleteStudent(student._id)}
          >
            <RiDeleteBin5Fill /> Delete
          </button>
        </div>
      </div>

      {/* Fee & Bakaya Summary Cards */}
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2">
            <IndianRupee size={19} className="text-indigo-600" />
            Fee Summary (Paid &amp; Bakaya)
          </h2>
          {totalBatchFee > 0 && (
            <span className="text-xs font-semibold text-muted-foreground">
              {progressPct}% paid
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl p-4 bg-indigo-50/80 border border-indigo-100">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Total Batch Fee
            </p>
            <p className="text-2xl font-black text-indigo-950 mt-1">
              ₹ {totalBatchFee.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-indigo-700/80 mt-0.5 truncate">
              {batch?.batchName || "Batch fee"}
            </p>
          </div>

          <div className="rounded-2xl p-4 bg-emerald-50/80 border border-emerald-200">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Total Paid Fee
            </p>
            <p className="text-2xl font-black text-emerald-900 mt-1">
              ₹ {totalPaid.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-emerald-700/80 mt-0.5">
              {feePayment.length}{" "}
              {feePayment.length === 1 ? "payment" : "payments"} recorded
            </p>
          </div>

          <div
            className={`rounded-2xl p-4 border ${
              pendingFee === 0 && totalBatchFee > 0
                ? "bg-emerald-50 border-emerald-200"
                : totalPaid > 0
                  ? "bg-amber-50 border-amber-200"
                  : "bg-rose-50 border-rose-200"
            }`}
          >
            <p
              className={`text-xs font-bold uppercase tracking-wider ${
                pendingFee === 0 && totalBatchFee > 0
                  ? "text-emerald-700"
                  : totalPaid > 0
                    ? "text-amber-700"
                    : "text-rose-700"
              }`}
            >
              Left / Bakaya Fee
            </p>
            <p
              className={`text-2xl font-black mt-1 ${
                pendingFee === 0 && totalBatchFee > 0
                  ? "text-emerald-800"
                  : totalPaid > 0
                    ? "text-amber-900"
                    : "text-rose-800"
              }`}
            >
              ₹ {pendingFee.toLocaleString("en-IN")}
            </p>
            <p
              className={`text-xs mt-0.5 font-medium ${
                pendingFee === 0 && totalBatchFee > 0
                  ? "text-emerald-700"
                  : totalPaid > 0
                    ? "text-amber-700"
                    : "text-rose-700"
              }`}
            >
              {pendingFee === 0 && totalBatchFee > 0
                ? extraPaid > 0
                  ? `No dues (₹ ${extraPaid.toLocaleString("en-IN")} extra paid)`
                  : "All fees cleared"
                : totalPaid > 0
                  ? "Remaining balance due"
                  : "Full fee pending"}
            </p>
          </div>
        </div>

        {totalBatchFee > 0 && (
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                pendingFee === 0 ? "bg-emerald-500" : "bg-gradient-to-r from-violet-600 to-indigo-600"
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Payment History Table */}
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 overflow-x-auto">
        <h2 className="text-lg font-extrabold text-foreground mb-4">
          Payment History
        </h2>
        {feePayment.length > 0 ? (
          <table className="w-full text-sm min-w-[520px]">
            <thead>
              <tr className="bg-indigo-600 text-white text-xs uppercase tracking-wider">
                <th className="py-3 px-4 text-left rounded-tl-xl">S.No</th>
                <th className="py-3 px-4 text-left">Paid By</th>
                <th className="py-3 px-4 text-left">Paid Amount</th>
                <th className="py-3 px-4 text-left">Payment Date</th>
                <th className="py-3 px-4 text-left rounded-tr-xl">Remarks</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {feePayment.map((fee, index) => (
                <tr key={fee._id} className="hover:bg-indigo-50/40 transition-colors">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4 font-medium text-foreground">
                    {fee.paidBy}
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-700">
                    ₹ {Number(fee.amount || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(fee.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {fee.remarks || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="rounded-xl border border-dashed border-rose-200 bg-rose-50/60 p-6 text-center text-sm text-rose-700 font-medium">
            No payments recorded yet — full fee of ₹{" "}
            {totalBatchFee.toLocaleString("en-IN")} is bakaya (pending).
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDetail;

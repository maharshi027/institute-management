import { useEffect, useRef, useState } from "react";
import "./fee.css";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { TailSpin } from "react-loading-icons";
import { AlertCircle, CheckCircle2, Loader2, Search } from "lucide-react";

const CollectFee = () => {
  const location = useLocation();
  const prefill = location.state?.prefill || null;

  const [fullName, setFullName] = useState(prefill?.studentName || "");
  const [phone, setPhone] = useState(prefill?.phone || "");
  const [amount, setAmount] = useState(
    prefill?.pendingFee > 0 ? String(prefill.pendingFee) : ""
  );
  const [remarks, setRemarks] = useState("");
  const [batchId, setBatchId] = useState(prefill?.batchId || "");
  const [batchList, setBatchList] = useState([]);
  const [matchedStudents, setMatchedStudents] = useState(
    prefill?.batchId
      ? [
          {
            _id: "prefill",
            studentName: prefill.studentName,
            phone: prefill.phone,
            batchId: prefill.batchId,
            batchName: prefill.batchName,
            batchPrice: prefill.batchPrice,
            avatarUrl: prefill.avatarUrl,
          },
        ]
      : []
  );
  const [lookupStatus, setLookupStatus] = useState(
    prefill?.batchId ? "found" : "idle"
  ); // idle | loading | found | multiple | not_found | error
  const [loading, setLoading] = useState(false);

  const lookupReqRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    const getBatches = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/batch/batch-details`,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        setBatchList(Array.isArray(res.data.batches) ? res.data.batches : []);
      } catch (err) {
        console.error(err);
        toast.error("Could not load batches");
      }
    };

    getBatches();
  }, []);

  const lookupByPhone = async (cleanedPhone) => {
    const reqId = ++lookupReqRef.current;
    setLookupStatus("loading");

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_REACT_BACKEND_URL}/student/by-phone/${cleanedPhone}`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      if (lookupReqRef.current !== reqId) return;

      const matches = Array.isArray(res.data?.students)
        ? res.data.students
        : [];
      setMatchedStudents(matches);

      if (matches.length === 1) {
        const student = matches[0];
        setLookupStatus("found");
        setBatchId(student.batchId);
        setFullName(student.studentName);
      } else if (matches.length > 1) {
        setLookupStatus("multiple");
        setBatchId("");
      } else {
        setLookupStatus("not_found");
        setBatchId("");
      }
    } catch (err) {
      if (lookupReqRef.current !== reqId) return;
      console.error("Student lookup failed:", err);
      setMatchedStudents([]);
      setLookupStatus("error");
    }
  };

  const handlePhoneChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(cleaned);

    if (cleaned.length < 10) {
      lookupReqRef.current += 1;
      if (matchedStudents.length > 0) {
        setBatchId("");
      }
      setMatchedStudents([]);
      setLookupStatus("idle");
      return;
    }

    lookupByPhone(cleaned);
  };

  const selectMatchedEnrollment = (student) => {
    setBatchId(student.batchId);
    setFullName(student.studentName);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        `${import.meta.env.VITE_REACT_BACKEND_URL}/fee/collect-fee`,
        {
          paidBy: fullName,
          phone,
          batchId,
          amount,
          remarks,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      toast.success("Fee collected successfully!");

      setFullName("");
      setPhone("");
      setBatchId("");
      setAmount("");
      setRemarks("");
      setMatchedStudents([]);
      setLookupStatus("idle");

      setLoading(false);
      navigate("/dashboard/payment-history");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Something went wrong...");
      setLoading(false);
    }
  };

  const matchedBatchIds = new Set(matchedStudents.map((s) => String(s.batchId)));
  const selectedMatch = matchedStudents.find(
    (s) => String(s.batchId) === String(batchId)
  );
  const availableBatches =
    matchedStudents.length > 0
      ? matchedStudents.map((s) => ({
          _id: s.batchId,
          batchName: s.batchName,
          price: s.batchPrice,
        }))
      : batchList;

  const isBatchLocked = lookupStatus === "found";
  const hasMismatchWarning =
    matchedStudents.length > 0 && batchId && !matchedBatchIds.has(String(batchId));

  return (
    <div className="fee-container">
      <h2 className="fee-heading">Collect Fee</h2>

      <form className="fee-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            Phone No. <span className="red-star">*</span>
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              value={phone}
              onChange={handlePhoneChange}
              maxLength={10}
              pattern="\d{10}"
              required
              placeholder="Enter 10-digit student phone"
              style={{ width: "100%", paddingRight: "38px" }}
            />
            <span
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6366f1",
                display: "flex",
              }}
            >
              {lookupStatus === "loading" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Search size={16} />
              )}
            </span>
          </div>

          {lookupStatus === "found" && matchedStudents[0] && (
            <div className="mt-2.5 flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
              {matchedStudents[0].avatarUrl && (
                <img
                  src={matchedStudents[0].avatarUrl}
                  alt={matchedStudents[0].studentName}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-300 shrink-0"
                />
              )}
              <div className="min-w-0 flex-1 text-xs leading-snug">
                <div className="font-bold flex items-center gap-1 text-emerald-800">
                  <CheckCircle2 size={14} />
                  {matchedStudents[0].studentName}
                </div>
                <div className="text-emerald-700 truncate">
                  Enrolled in <strong>{matchedStudents[0].batchName}</strong>
                  {matchedStudents[0].batchPrice != null
                    ? ` (₹ ${matchedStudents[0].batchPrice})`
                    : ""}
                </div>
              </div>
            </div>
          )}

          {lookupStatus === "multiple" && (
            <div className="mt-2.5 p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2">
              <div className="text-xs font-semibold text-indigo-800">
                Multiple enrollments found — choose the batch to pay for:
              </div>
              <div className="flex flex-col gap-1.5">
                {matchedStudents.map((student) => {
                  const active = String(batchId) === String(student.batchId);
                  return (
                    <button
                      type="button"
                      key={student._id}
                      onClick={() => selectMatchedEnrollment(student)}
                      className={`flex items-center gap-2.5 p-2 rounded-lg border text-left text-xs transition-all ${
                        active
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                          : "bg-white text-slate-700 border-indigo-200 hover:bg-indigo-50"
                      }`}
                    >
                      {student.avatarUrl && (
                        <img
                          src={student.avatarUrl}
                          alt={student.studentName}
                          className="w-7 h-7 rounded-full object-cover shrink-0"
                        />
                      )}
                      <span className="truncate flex-1">
                        <strong>{student.studentName}</strong> —{" "}
                        {student.batchName}
                        {student.batchPrice != null
                          ? ` (₹ ${student.batchPrice})`
                          : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {lookupStatus === "not_found" && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg">
              <AlertCircle size={14} className="shrink-0" />
              No student found with this mobile number. Please check or select a
              batch manually.
            </div>
          )}

          {lookupStatus === "error" && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
              <AlertCircle size={14} className="shrink-0" />
              Could not verify student batch automatically. You can still select
              a batch manually.
            </div>
          )}
        </div>

        <div className="form-group">
          <label>
            Paid By <span className="red-star">*</span>
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            placeholder="Full Name..."
          />
        </div>

        <div className="form-group">
          <label>
            Amount (₹) <span className="red-star">*</span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            min="1"
            placeholder={
              selectedMatch?.batchPrice != null
                ? `Batch fee: ₹ ${selectedMatch.batchPrice}`
                : "Enter amount"
            }
          />
        </div>

        <div className="form-group">
          <label>
            Select Batch <span className="red-star">*</span>
            {isBatchLocked && (
              <span className="ml-2 text-[11px] font-semibold text-emerald-600">
                (Auto-selected from phone)
              </span>
            )}
          </label>
          <select
            className="batch-select"
            value={batchId}
            onChange={(e) => {
              const nextBatchId = e.target.value;
              setBatchId(nextBatchId);
              const matched = matchedStudents.find(
                (s) => String(s.batchId) === String(nextBatchId)
              );
              if (matched) {
                setFullName(matched.studentName);
              }
            }}
            required
            disabled={isBatchLocked}
            style={
              isBatchLocked
                ? {
                    backgroundColor: "#ecfdf5",
                    borderColor: "#6ee7b7",
                    color: "#065f46",
                    fontWeight: 600,
                    cursor: "not-allowed",
                  }
                : undefined
            }
          >
            <option value="">-- Select Batch --</option>
            {availableBatches.map((batch) => (
              <option key={batch._id} value={batch._id}>
                {batch.batchName}
                {batch.price != null ? ` (₹ ${batch.price})` : ""}
              </option>
            ))}
          </select>

          {hasMismatchWarning && (
            <div className="mt-1.5 text-xs text-rose-600 font-medium">
              Warning: This batch does not match the student&apos;s enrolled batch.
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Remarks</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Optional remarks"
          ></textarea>
        </div>

        <button type="submit" className="student-btn" disabled={loading}>
          {loading && <TailSpin className="loading" />} Submit
        </button>
      </form>
    </div>
  );
};

export default CollectFee;

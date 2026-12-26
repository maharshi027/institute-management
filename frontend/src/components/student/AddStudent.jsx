import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./student.css";
import { Circles } from "react-loading-icons";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { UserSquare2, X } from "lucide-react";

export default function AddStudent() {
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [batchId, setBatchId] = useState("");
  const [address, setAddress] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");

  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearAvatar = () => {
    setAvatar(null);
    setAvatarUrl(location.state ? location.state.studentData.avatarUrl : "");
    if (fileRef.current) fileRef.current.value = "";
  };

  const navigate = useNavigate();

  const [batchList, setBatchList] = useState([]);
  useEffect(() => {
    if (location.state) {
      const student = location.state.studentData;
      setStudentName(student.studentName);
      setPhone(student.phone);
      setDob(student.dob);
      setAddress(student.address);
      setBatchId(student.batchId);
      setAvatarUrl(student.avatarUrl);
    } else {
      setStudentName("");
      setPhone("");
      setDob("");
      setAddress("");
      setBatchId("");
      setAvatarUrl("");
      setAvatar(null);
    }
    getBatches();
  }, [location]);

  const getBatches = async () => {
    await axios
      .get(`${import.meta.env.VITE_REACT_BACKEND_URL}/batch/batch-details`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      })
      .then((res) => {
        setBatchList(res.data.batches);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Something went wrong");
      });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("studentName", studentName);
    formData.append("phone", phone);
    formData.append("dob", dob);
    formData.append("address", address);
    formData.append("batchId", batchId);
    formData.append("userId", localStorage.getItem("userId"));
    if (avatar) {
      formData.append("avatar", avatar);
    }
    if (location.state) {
      try {
        await axios.put(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/student/${location.state.studentData._id}`,
          formData,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        toast.success("Student details updated!");
        setLoading(false);
        navigate(
          `/dashboard/student-details/${location.state.studentData._id}`
        );
      } catch (error) {
        setLoading(false);
        const errMsg =
          error.response?.data?.error ||
          error.response?.data?.msg ||
          "Something went wrong...";
        toast.error(errMsg);
      }
    } else {
      try {
        await axios.post(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/student/add-student`,
          formData,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        toast.success("Student added successfully!");
        setLoading(false);
        setAddress("");
        setDob("");
        setPhone("");
        setStudentName("");
        setAvatar(null);
        setAvatarUrl("");
        setBatchId("");
        if (fileRef.current) fileRef.current.value = "";
      } catch (error) {
        setLoading(false);
        const errMsg =
          error.response?.data?.error ||
          error.response?.data?.msg ||
          "Something went wrong...";
        toast.error(errMsg);
      }
    }
  };

  return (
    <div className="student-container">
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onSubmit={submitHandler}
        className="student-form"
      >
        <div className="form-header-bar">
          <h1>{location.state ? "Update Student" : "Add New Student"}</h1>
          <p className="form-subtitle">
            Enter student details, assign a batch, and attach a passport-size
            photo.
          </p>
        </div>

        <div className="form-split-grid">
          <div className="form-fields-col">
            <div className="form-row-2">
              <div className="field-group">
                <label>Student Name</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Full name"
                  required
                />
              </div>

              <div className="field-group">
                <label>Phone</label>
                <input
                  type="text"
                  value={phone}
                  maxLength={10}
                  placeholder="10-digit number"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setPhone(value);
                  }}
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label>Date of Birth (DD-MM-YYYY)</label>
                <input
                  type="text"
                  value={dob}
                  placeholder="DD-MM-YYYY"
                  onChange={(e) => {
                    let v = e.target.value.replace(/[^\d]/g, "");
                    if (v.length > 2) v = v.slice(0, 2) + "-" + v.slice(2);
                    if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5, 9);
                    setDob(v);
                  }}
                  required
                />
              </div>

              <div className="field-group">
                <label>Select Batch</label>
                <select
                  className="batch-select"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                  required
                  disabled={location.state ? true : false}
                >
                  <option value="">-- Select Batch --</option>
                  {batchList.map((batch) => (
                    <option key={batch._id} value={batch._id}>
                      {batch.batchName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-group field-grow">
              <label>Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Complete residential address"
                required
              ></textarea>
            </div>
          </div>

          <div className="form-media-col passport-col">
            <label>Student Photo (Passport Size)</label>
            <input
              type="file"
              accept="image/*"
              ref={fileRef}
              onChange={handleAvatar}
              required={!location.state}
            />
            <div className="passport-preview-box">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Student passport preview"
                  className="preview-img"
                />
              ) : (
                <div className="media-placeholder-inner">
                  <UserSquare2 size={34} />
                  <span>Passport Photo</span>
                  <small>3 : 4 Preview</small>
                </div>
              )}
            </div>
            {avatar && (
              <button
                type="button"
                onClick={clearAvatar}
                className="clear-media-btn"
              >
                <X size={14} /> Remove photo
              </button>
            )}
          </div>
        </div>

        <div className="form-footer-bar">
          <button type="submit" className="student-btn" disabled={loading}>
            {loading && <Circles className="loading" />}
            {location.state ? "Update Student" : "Add Student"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

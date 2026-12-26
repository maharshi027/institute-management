import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./batch.css";
import { Circles } from "react-loading-icons";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { ImagePlus, X } from "lucide-react";

export default function AddBatch() {
  const [batchName, setBatchName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [startingDate, setStartingDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.state) {
      const batch = location.state.batchData;
      setBatchName(batch.batchName);
      setDescription(batch.description);
      setPrice(batch.price);
      setStartingDate(batch.startingDate);
      setEndDate(batch.endDate);
      setThumbnailUrl(batch.thumbnailUrl);
    } else {
      setBatchName("");
      setDescription("");
      setPrice("");
      setStartingDate("");
      setEndDate("");
      setThumbnailUrl("");
      setThumbnail(null);
    }
  }, [location]);

  const fileRef = useRef(null);
  const navigate = useNavigate();

  const handleThumbnail = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setThumbnail(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setThumbnailUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearThumbnail = () => {
    setThumbnail(null);
    setThumbnailUrl(location.state ? location.state.batchData.thumbnailUrl : "");
    if (fileRef.current) fileRef.current.value = "";
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("batchName", batchName);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("startingDate", startingDate);
    formData.append("endDate", endDate);
    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    if (location.state) {
      try {
        await axios.put(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/batch/${location.state.batchData._id}`,
          formData,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        toast.success("Batch updated successfully!");
        setLoading(false);
        navigate(`/dashboard/batch-details/${location.state.batchData._id}`);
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
          `${import.meta.env.VITE_REACT_BACKEND_URL}/batch/add-batches`,
          formData,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
              "Content-Type": "multipart/form-data",
            },
          }
        );

        toast.success("New Batch added successfully!");
        setLoading(false);
        navigate("/dashboard/batches");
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

  const validateEndDate = (value) => {
    if (value.length !== 10) return value;

    const [dayStr, monthStr, yearStr] = value.split("-");
    const day = parseInt(dayStr, 10);
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    if (month < 1 || month > 12) return "";

    const daysInMonth = new Date(year, month, 0).getDate();

    if (day < 1 || day > daysInMonth) return "";

    return value;
  };

  const validateStartingDate = (value) => {
    if (value.length !== 10) return value;

    const [dayStr, monthStr, yearStr] = value.split("-");
    const day = parseInt(dayStr, 10);
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    const currentYear = new Date().getFullYear();

    if (year < currentYear) return "";

    if (month < 1 || month > 12) return "";

    const daysInMonth = new Date(year, month, 0).getDate();

    if (day < 1 || day > daysInMonth) return "";

    return value;
  };

  return (
    <div className="add-batch-container">
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onSubmit={submitHandler}
        className="batch-form"
      >
        <div className="form-header-bar">
          <h1>{location.state ? "Edit Batch" : "Add New Batch"}</h1>
          <p className="form-subtitle">
            Fill in batch schedule, fee structure, and upload a cover image.
          </p>
        </div>

        <div className="form-split-grid">
          <div className="form-fields-col">
            <div className="form-row-2">
              <div className="field-group">
                <label>Batch Name</label>
                <input
                  type="text"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                  placeholder="e.g. Class 12 Chemistry"
                  required
                />
              </div>

              <div className="field-group">
                <label>Price (₹)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 1200"
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label>Starting Date (DD-MM-YYYY)</label>
                <input
                  type="text"
                  placeholder="DD-MM-YYYY"
                  value={startingDate}
                  onChange={(e) => {
                    let v = e.target.value.replace(/[^\d]/g, "");

                    if (v.length > 2) v = v.slice(0, 2) + "-" + v.slice(2);
                    if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5, 9);

                    if (v.length === 10) {
                      v = validateStartingDate(v);
                    }

                    setStartingDate(v);
                  }}
                  required
                />
              </div>

              <div className="field-group">
                <label>End Date (DD-MM-YYYY)</label>
                <input
                  type="text"
                  placeholder="DD-MM-YYYY"
                  value={endDate}
                  onChange={(e) => {
                    let v = e.target.value.replace(/[^\d]/g, "");

                    if (v.length > 2) v = v.slice(0, 2) + "-" + v.slice(2);
                    if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5, 9);

                    if (v.length === 10) {
                      v = validateEndDate(v);
                    }

                    setEndDate(v);
                  }}
                  required
                />
              </div>
            </div>

            <div className="field-group field-grow">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short overview of batch timings, chapters, and goals"
                required
              />
            </div>
          </div>

          <div className="form-media-col">
            <label>Upload Thumbnail</label>
            <input
              type="file"
              accept="image/*"
              ref={fileRef}
              onChange={handleThumbnail}
              required={!location.state}
            />
            <div className="batch-preview-box">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt="Batch thumbnail preview"
                  className="thumbnail-preview"
                />
              ) : (
                <div className="media-placeholder-inner">
                  <ImagePlus size={28} />
                  <span>Thumbnail Preview</span>
                </div>
              )}
            </div>
            {thumbnail && (
              <button
                type="button"
                onClick={clearThumbnail}
                className="clear-media-btn"
              >
                <X size={14} /> Remove selected image
              </button>
            )}
          </div>
        </div>

        <div className="form-footer-bar">
          <button type="submit" className="batch-btn" disabled={loading}>
            {loading && <Circles className="loading" />}
            {location.state ? "Update Batch" : "Create Batch"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

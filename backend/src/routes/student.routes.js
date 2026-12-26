import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";
import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { Student } from "../models/student.model.js";
import { upload } from "../middleware/multer.middleware.js";
import { Fee } from "../models/fee.model.js";
import { Batch } from "../models/batch.model.js";

const router = Router();

// ------------------------- add new student -----------------

router.post(
  "/add-student",
  verifyJWT,
  upload.single("avatar"),
  async (req, res) => {
    const { studentName, phone, dob, address, studentId, batchId } = req.body;
    const avatar = req.file?.path;
    if (!avatar) {
      return res.status(400).json({ msg: "avatar is required" });
    }
    try {
      const uploaded = await uploadToCloudinary(avatar);

      const newStudent = new Student({
        studentName,
        phone,
        dob,
        batchId,
        address,
        studentId,
        avatarUrl: uploaded.url,
        avatarId: uploaded.imageId,
        userId: req.user.userId,
      });

      const studentSaved = await newStudent.save();

      return res.status(201).json({
        msg: "new student added successfully",
        student: studentSaved,
      });
    } catch (error) {
      return res.status(500).json({
        msg: "Server error",
        error: error.message,
      });
    }
  }
);

// ------------------------ Get all the students ----------------------------------

router.get("/all-students", verifyJWT, async (req, res) => {
  const userId = req.user.userId;

  try {
    const getAllStudents = await Student.find({ userId }).select(
      "_id userId studentName phone dob address studentId batchId avatarUrl avatarId"
    );

    return res.status(200).json({
      studentList: getAllStudents,
    });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

// ----------------------- find student(s) & enrolled batch(es) by phone ----------------

router.get("/by-phone/:phone", verifyJWT, async (req, res) => {
  const userId = req.user.userId;
  const phone = String(req.params.phone || "").replace(/\D/g, "");

  if (phone.length !== 10) {
    return res.status(400).json({
      error: "Please provide a valid 10-digit phone number",
      students: [],
    });
  }

  try {
    const matchedStudents = await Student.find({ userId, phone }).select(
      "_id studentName phone batchId avatarUrl"
    );

    if (!matchedStudents.length) {
      return res.status(200).json({ students: [] });
    }

    const batchIds = [...new Set(matchedStudents.map((s) => s.batchId).filter(Boolean))];
    const batches = await Batch.find({ _id: { $in: batchIds }, userId }).select(
      "_id batchName price"
    );
    const batchMap = new Map(batches.map((b) => [b._id.toString(), b]));

    const enriched = matchedStudents.map((s) => {
      const batch = batchMap.get(String(s.batchId));
      return {
        _id: s._id,
        studentName: s.studentName,
        phone: s.phone,
        batchId: s.batchId,
        batchName: batch?.batchName || "Unknown Batch",
        batchPrice: batch?.price ?? null,
        avatarUrl: s.avatarUrl,
      };
    });

    return res.status(200).json({ students: enriched });
  } catch (err) {
    return res.status(500).json({
      error: err.message || "Failed to look up student by phone",
    });
  }
});

// ----------------------- get the student who are in this student ----------------------------

router.get("/student-details/:id", verifyJWT, async (req, res) => {
  const userId = req.user.userId;
  try {
    const result = await Student.findOne({ _id: req.params.id, userId: userId }).select(
      "_id userId studentName phone dob address batchId avatarUrl avatarId"
    );

    if (!result) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Fetch fee records
    const fees = await Fee.find({
      userId: userId,
      batchId: result.batchId,
      phone: result.phone,
    });
    const batch = await Batch.findById(result.batchId);
    const totalBatchFee = Number(batch?.price || 0);
    const totalPaid = fees.reduce((sum, fee) => sum + Number(fee.amount || 0), 0);
    const pendingFee = Math.max(0, totalBatchFee - totalPaid);
    const paymentStatus =
      totalBatchFee > 0 && pendingFee === 0
        ? "Paid"
        : totalPaid > 0
          ? "Partial"
          : "Unpaid";

    return res.status(200).json({
      studentDetails: result,
      feeDetails: fees,
      batchDetails: batch,
      feeSummary: {
        totalBatchFee,
        totalPaid,
        pendingFee,
        paymentStatus,
      },
    });
  } catch (err) {
    return res.status(500).json({
      error: err.message || err,
    });
  }
});

// ++++++++++++++++++++++++++++++++++++ delete student +++++++++++++++++++++++++++++++++++++

router.delete("/:id", verifyJWT, async (req, res) => {
  const userId = req.user.userId;
  const stdId = req.params.id;

  try {
    const std = await Student.findOne({ _id: stdId, userId });

    if (!std) {
      return res.status(404).json({ msg: "Student not found" });
    }

    // delete image from cloudinary

    if (std.avatarId) {
      await deleteFromCloudinary(std.avatarId);
    }

    await Student.findByIdAndDelete(stdId);

    return res.status(200).json({
      msg: "Student deleted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
});

// =============================== Update the student details ================================

router.put("/:id", verifyJWT, upload.single("avatar"), async (req, res) => {
  const userId = req.user.userId;

  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ error: "student not found" });
    }

    if (student.userId.toString() !== userId) {
      return res.status(403).json({
        error: "You are not allowed to update this details of the student",
      });
    }

    // ---------- Image update -------------
    let avatarUrl = student.avatarUrl;
    let avatarId = student.avatarId;

    if (req.file) {
      // console.log("New image updating...");

      if (student.avatarId) {
        await deleteFromCloudinary(student.avatarId);
      }

      const uploaded = await uploadToCloudinary(req.file.path);
      avatarUrl = uploaded.url;
      avatarId = uploaded.imageId;
    }

    // ---------- Update the details of the studentj -------------

    const updatedData = {
      studentName: req.body.studentName || student.studentName,
      phone: req.body.phone || student.phone,
      dob: req.body.dob || student.dob,
      address: req.body.address,
      batchId: req.body.batchId,
      avatarUrl: avatarUrl,
      avatarId: avatarId,
    };

    const updatedstudent = await Student.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
      }
    );

    return res.status(200).json({
      msg: "student details updated successfully",
      student: updatedstudent,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
});

// *************************** Latest 5 studdent ************************************

router.get("/latest-student", verifyJWT, async (req, res) => {
  const userId = req.user.userId;

  try {
    const result = await Student.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);
    res.status(200).json({ students: result });
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
});

export default router;

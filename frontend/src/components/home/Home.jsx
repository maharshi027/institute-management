import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import {
  BookOpen,
  Users,
  IndianRupee,
  FolderPlus,
  UserPlus,
  Receipt,
  ArrowRight,
} from "lucide-react";

const readCachedHome = () => {
  try {
    const raw = localStorage.getItem("homeData");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const Home = () => {
  const [summary, setSummary] = useState(() => {
    const data = readCachedHome();
    return {
      totalBatches: data.totalBatch || 0,
      totalStudents: data.totalStudent || 0,
      totalFee: data.totalFee || 0,
      latestStudent: Array.isArray(data.latestStudent) ? data.latestStudent : [],
      latestTransaction: Array.isArray(data.latestTransaction)
        ? data.latestTransaction
        : [],
    };
  });

  useEffect(() => {
    const getHomeDetails = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_REACT_BACKEND_URL}/home`,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );

        setSummary({
          totalBatches: res.data.totalBatch || 0,
          totalStudents: res.data.totalStudent || 0,
          totalFee: res.data.totalFee || 0,
          latestStudent: Array.isArray(res.data.latestStudent)
            ? res.data.latestStudent
            : [],
          latestTransaction: Array.isArray(res.data.latestTransaction)
            ? res.data.latestTransaction
            : [],
        });
        localStorage.setItem("homeData", JSON.stringify(res.data));
      } catch (err) {
        console.error(err);
        toast.error("Could not load dashboard summary");
      }
    };

    getHomeDetails();
  }, []);

  const {
    totalBatches,
    totalStudents,
    totalFee,
    latestStudent,
    latestTransaction,
  } = summary;

  const kpis = [
    {
      label: "Total Batches",
      value: totalBatches.toLocaleString("en-IN"),
      icon: BookOpen,
      gradient: "from-violet-600 to-indigo-600",
      to: "/dashboard/batches",
    },
    {
      label: "Total Students",
      value: totalStudents.toLocaleString("en-IN"),
      icon: Users,
      gradient: "from-emerald-500 to-teal-600",
      to: "/dashboard/students",
    },
    {
      label: "Total Fee Collected",
      value: `₹ ${Number(totalFee || 0).toLocaleString("en-IN")}`,
      icon: IndianRupee,
      gradient: "from-fuchsia-500 to-rose-500",
      to: "/dashboard/payment-history",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting + Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
            Dashboard Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            Live snapshot of your batches, students, and fee collections.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/dashboard/add-batch"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 px-3.5 py-2 rounded-xl transition-colors shadow-sm"
          >
            <FolderPlus size={15} />
            Add Batch
          </Link>
          <Link
            to="/dashboard/add-student"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 px-3.5 py-2 rounded-xl transition-colors shadow-sm"
          >
            <UserPlus size={15} />
            Add Student
          </Link>
          <Link
            to="/dashboard/collect-fee"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:opacity-95 px-3.5 py-2 rounded-xl transition-opacity shadow-sm"
          >
            <Receipt size={15} />
            Collect Fee
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {kpis.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
            >
              <Link
                to={card.to}
                className={`group rounded-2xl p-6 text-white bg-gradient-to-br ${card.gradient} shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-between`}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    {card.label}
                  </p>
                  <p className="text-3xl font-black mt-2">{card.value}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Icon size={24} />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-indigo-50 flex items-center justify-between">
            <h3 className="font-bold text-foreground">Latest Students</h3>
            <Link
              to="/dashboard/students"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            {latestStudent.length > 0 ? (
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-muted-foreground text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-5 text-left font-semibold">Photo</th>
                    <th className="py-3 px-5 text-left font-semibold">Name</th>
                    <th className="py-3 px-5 text-left font-semibold">Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {latestStudent.map((student) => (
                    <tr
                      key={student._id}
                      className="hover:bg-indigo-50/40 transition-colors"
                    >
                      <td className="py-3 px-5">
                        <img
                          src={student.avatarUrl}
                          alt={student.studentName}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-100"
                        />
                      </td>
                      <td className="py-3 px-5 font-medium text-foreground">
                        {student.studentName}
                      </td>
                      <td className="py-3 px-5 text-muted-foreground">
                        {student.phone}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No students added yet.
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-indigo-50 flex items-center justify-between">
            <h3 className="font-bold text-foreground">Latest Transactions</h3>
            <Link
              to="/dashboard/payment-history"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            {latestTransaction.length > 0 ? (
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-muted-foreground text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-5 text-left font-semibold">Student</th>
                    <th className="py-3 px-5 text-left font-semibold">Amount</th>
                    <th className="py-3 px-5 text-left font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {latestTransaction.map((tx) => (
                    <tr
                      key={tx._id}
                      className="hover:bg-indigo-50/40 transition-colors"
                    >
                      <td className="py-3 px-5 font-medium text-foreground">
                        {tx.paidBy}
                      </td>
                      <td className="py-3 px-5 font-bold text-emerald-600">
                        ₹ {Number(tx.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-5 text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No transactions recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

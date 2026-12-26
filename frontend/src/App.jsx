import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";
import Signup from "./components/signup/Signup";
import Login from "./components/login/Login";
import Dashboard from "./components/dashboard/Dashboard";
import Home from "./components/home/Home";
import AddBatch from "./components/batch/AddBatch";
import GetAllBatch from "./components/batch/Batches";
import BatchDetails from "./components/batch/BatchDetails";
import AddStudent from "./components/student/AddStudent";
import GetAllStudent from "./components/student/GetAllStudent";
import StudentDetail from "./components/student/StudentDetail";
import CollectFee from "./components/fee/CollectFee";
import PaymentHistory from "./components/fee/PayementHistory";

const myRouter = createBrowserRouter([
  { path: "/", Component: LandingPage },
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
  {
    path: "/dashboard",
    Component: Dashboard,
    children: [
      { index: true, Component: Home },
      { path: "home", Component: Home },
      { path: "batches", Component: GetAllBatch },
      { path: "add-batch", Component: AddBatch },
      { path: "batch-details/:id", Component: BatchDetails },
      { path: "update-batch/:id", Component: AddBatch },
      { path: "students", Component: GetAllStudent },
      { path: "add-student", Component: AddStudent },
      { path: "student-details/:id", Component: StudentDetail },
      { path: "update-student/:id", Component: AddStudent },
      { path: "collect-fee", Component: CollectFee },
      { path: "payment-history", Component: PaymentHistory },
    ],
  },
  { path: "*", Component: NotFound },
]);

const App = () => (
  <>
    <RouterProvider router={myRouter} />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="colored"
    />
  </>
);

export default App;

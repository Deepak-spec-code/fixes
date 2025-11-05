

// "use client";

// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent } from "@/components/ui/card";
// import { ToastContainer, toast } from "react-toastify";
// import { FaArrowRightLong } from "react-icons/fa6";
// import { Eye, EyeOff } from "lucide-react";
// import Link from "next/link";
// import "react-toastify/dist/ReactToastify.css";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser, resetUserState } from "@/redux/slices/userSlice";
// import Image from "next/image";
// import EyeLogo from "@/public/eyeLogin.png";

// import {
//   forgotPassword,
//   resetForgotPasswordState,
// } from "@/redux/slices/forgetPasswordSlice";

// const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// export default function LoginUser({ ladderId }) {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [decodedLadderId, setDecodedLadderId] = useState(ladderId || null);

//   const [forgotEmail, setForgotEmail] = useState("");
//   const [isForgotOpen, setIsForgotOpen] = useState(false);

//   const router = useRouter();
//   const dispatch = useDispatch();
//   const { loading, error, user, isFreePlanExpired } = useSelector(
//     (state) => state.user
//   );

//   const searchParams = useSearchParams();
//   const from = searchParams.get("from");
//   const encodedFromQuery = searchParams.get("id");

//   const {
//     loading: forgotLoading,
//     success: forgotSuccess,
//     error: forgotError,
//     message: forgotMessage,
//   } = useSelector((state) => state.forgotPassword);

//   useEffect(() => {
//     if (!decodedLadderId && encodedFromQuery) {
//       try {
//         const safeDecodeBase64 = (str) => {
//           const isBase64 = /^[A-Za-z0-9+/=]+$/.test(str);
//           if (!isBase64) return null;
//           return atob(str);
//         };

//         const decoded = safeDecodeBase64(decodeURIComponent(encodedFromQuery));
//         if (decoded) setDecodedLadderId(decoded);
//       } catch (e) {
//         console.error("Invalid encoded ladder ID", e);
//       }
//     }
//   }, [encodedFromQuery, decodedLadderId]);

//   useEffect(() => {
//     if (from === "ladder") {
//       toast.info(
//         "Use the same exact details you used to create your account.",
//         { autoClose: 5000 }
//       );
//     }
//   }, [from]);

//   const handleLogin = async () => {
//     if (!username || !password) {
//       toast.error("Username and Password are required!");
//       return;
//     }

//     const payload = {
//       user_id: username,
//       password,
//       user_type: "user",
//       ladder_id: decodedLadderId,
//     };

//     try {
//       const res = await dispatch(loginUser(payload)).unwrap();
//       const userData = res?.data;

//       if (!userData || !userData.id) {
//         toast.error("Currently Your Account is InActive.");
//         return;
//       }

//       toast.success("Login successful!");

//       if (userData.user_type === "user") {
//         router.push("/user-page-redirect");
//       } else {
//         toast.error("Invalid user type.");
//       }
//     } catch (err) {
//       toast.error("Login failed. Please check your credentials.");
//     }
//   };

//   useEffect(() => {
//     if (error) dispatch(resetUserState());
//   }, [error, dispatch]);

//   // ✅ Eye button handler – now router navigation
//   const handleEyeClick = () => {
//     router.push(`/ladder-view?ladderId=${decodedLadderId}&tab=ladder`);
//   };

//   // ✅ Forgot password handler with slice
//   const handleForgotPassword = () => {
//     if (!forgotEmail) {
//       toast.error("Please enter your email!");
//       return;
//     }
//     dispatch(forgotPassword(forgotEmail));
//   };

//   useEffect(() => {
//     if (forgotSuccess) {
//       toast.success("Reset link sent to your Registered Email!");
//       setIsForgotOpen(false);
//       setForgotEmail("");
//       dispatch(resetForgotPasswordState());
//     }
//     if (forgotError) {
//       toast.error(
//         typeof forgotError === "string"
//           ? forgotError
//           : "Failed to send reset link"
//       );
//       dispatch(resetForgotPasswordState());
//     }
//   }, [forgotSuccess, forgotError, forgotMessage, dispatch]);

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 px-4">
//       <ToastContainer />
//       <Card className="w-full max-w-sm shadow-lg rounded-2xl">
//         <CardContent className="p-6">
//           {/* Heading with Eye Button */}
//           <h2 className="text-2xl font-bold text-center flex flex-col items-center justify-center gap-2 text-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text mb-6">
//             <button
//               type="button"
//               onClick={handleEyeClick}
//               className="hover:bg-blue-200 rounded-full cursor-pointer"
//             >
//               <Image src={EyeLogo} alt="eye icons" height={100} width={100} />
//             </button>
//           </h2>

//           {/* Username */}
//           <div className="mb-4">
//             <Label className="text-blue-600 py-2 font-semibold text-lg">
//               Username/Email
//             </Label>
//             <Input
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder="Enter your email address"
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-4 relative">
//             <Label className="text-blue-600 py-2 font-semibold text-lg">
//               Password
//             </Label>
//             <Input
//               type={showPassword ? "text" : "password"}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               className="pr-10"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-[52px] text-gray-500 hover:text-gray-700"
//             >
//               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </button>
//           </div>

//           {/* Login Btn */}
//           <Button
//             className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90 font-semibold flex items-center justify-center gap-2"
//             onClick={handleLogin}
//             disabled={loading}
//           >
//             {loading ? "Logging in..." : "Login"}
//             {!loading && <FaArrowRightLong />}
//           </Button>

//           {/* Register + Forgot */}
//           <div className="mt-4 text-sm text-center">
//             <p>
//               Don&apos;t have an account?{" "}
//               <Link
//                 href={`/register-user${
//                   decodedLadderId
//                     ? `/${encodeURIComponent(btoa(decodedLadderId))}`
//                     : ""
//                 }`}
//                 className="text-blue-600 underline"
//               >
//                 Register here
//               </Link>
//             </p>
//             <button
//               onClick={() => setIsForgotOpen(true)}
//               className="text-purple-600 underline cursor-pointer py-2"
//             >
//               Forgot Password
//             </button>
//           </div>

//           {isFreePlanExpired && (
//             <p className="mt-4 text-sm text-red-600 text-center">
//               ⚠️ Your free plan has expired. Please upgrade to continue.
//             </p>
//           )}

//           {/* ✅ Forgot Password Dialog */}
// {isForgotOpen && (
//   <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//     <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-sm text-center relative">
//       <h2 className="text-lg font-semibold text-blue-600 mb-2">Forgot Password</h2>
//       <p className="text-gray-600 mb-4 text-sm">
//         Enter your registered email to receive a reset link.
//       </p>

//       <Input
//         type="email"
//         value={forgotEmail}
//         onChange={(e) => setForgotEmail(e.target.value)}
//         placeholder="Enter your email"
//         className="mb-3"
//       />

//       <div className="flex justify-center gap-3">
//         <Button
//           onClick={handleForgotPassword}
//           disabled={forgotLoading}
//           className="bg-blue-500 text-white hover:bg-blue-600"
//         >
//           {forgotLoading ? "Sending..." : "Send Reset Link"}
//         </Button>
//         <Button
//           variant="outline"
//           onClick={() => {
//             setIsForgotOpen(false);
//             setForgotEmail("");
//           }}
//         >
//           Cancel
//         </Button>
//       </div>
//     </div>
//   </div>
// )}

//         </CardContent>
//       </Card>
//     </div>
//   );
// }



















// ===============================New code==============================







"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ToastContainer, toast } from "react-toastify";
import { FaArrowRightLong } from "react-icons/fa6";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import Link from "next/link";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, resetUserState } from "@/redux/slices/userSlice";
import {
  forgotPassword,
  resetForgotPasswordState,
} from "@/redux/slices/forgetPasswordSlice";
import Image from "next/image";
import EyeLogo from "@/public/eyeLogin.png";
import { motion, AnimatePresence } from "framer-motion";

const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

export default function LoginUser({ ladderId }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [decodedLadderId, setDecodedLadderId] = useState(ladderId || null);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error, user, isFreePlanExpired } = useSelector(
    (state) => state.user
  );
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const encodedFromQuery = searchParams.get("id");

  const {
    loading: forgotLoading,
    success: forgotSuccess,
    error: forgotError,
  } = useSelector((state) => state.forgotPassword);

  useEffect(() => {
    if (!decodedLadderId && encodedFromQuery) {
      try {
        const safeDecodeBase64 = (str) => {
          const isBase64 = /^[A-Za-z0-9+/=]+$/.test(str);
          if (!isBase64) return null;
          return atob(str);
        };
        const decoded = safeDecodeBase64(decodeURIComponent(encodedFromQuery));
        if (decoded) setDecodedLadderId(decoded);
      } catch (e) {
        console.error("Invalid encoded ladder ID", e);
      }
    }
  }, [encodedFromQuery, decodedLadderId]);

  useEffect(() => {
    if (from === "ladder") {
      toast.info("Use the same exact details you used to create your account.", {
        autoClose: 5000,
      });
    }
  }, [from]);

  const handleLogin = async () => {
    if (!username || !password) {
      toast.error("Username and Password are required!");
      return;
    }
    const payload = {
      user_id: username,
      password,
      user_type: "user",
      ladder_id: decodedLadderId,
    };
    try {
      const res = await dispatch(loginUser(payload)).unwrap();
      const userData = res?.data;
      if (!userData || !userData.id) {
        toast.error("Currently Your Account is InActive.");
        return;
      }
      toast.success("Login successful!");
      router.push("/user-page-redirect");
    } catch (err) {
      toast.error("Login failed. Please check your credentials.");
    }
  };

  useEffect(() => {
    if (error) dispatch(resetUserState());
  }, [error, dispatch]);

  const handleEyeClick = () => {
    router.push(`/ladder-view?ladderId=${decodedLadderId}&tab=ladder`);
  };

  const handleForgotPassword = () => {
    if (!forgotEmail) {
      toast.error("Please enter your email!");
      return;
    }
    dispatch(forgotPassword(forgotEmail));
  };

  useEffect(() => {
    if (forgotSuccess) {
      toast.success("Reset link sent to your Registered Email!");
      setIsForgotOpen(false);
      setForgotEmail("");
      dispatch(resetForgotPasswordState());
    }
    if (forgotError) {
      toast.error(
        typeof forgotError === "string"
          ? forgotError
          : "Failed to send reset link"
      );
      dispatch(resetForgotPasswordState());
    }
  }, [forgotSuccess, forgotError, dispatch]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 px-4">
      <ToastContainer />
      <Card className="w-full max-w-sm shadow-lg rounded-2xl">
        <CardContent className="p-6">
          {/* Heading with Eye Button */}
          <h2 className="text-2xl font-bold text-center flex flex-col items-center justify-center gap-2 text-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text mb-6">
            <button
              type="button"
              onClick={handleEyeClick}
              className="hover:bg-blue-200 rounded-full cursor-pointer"
            >
              <Image src={EyeLogo} alt="eye icons" height={100} width={100} />
            </button>
          </h2>

          {/* AnimatePresence handles fade transition */}
          <AnimatePresence mode="wait">
            {!isForgotOpen ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Username */}
                <div className="mb-4">
                  <Label className="text-blue-600 py-2 font-semibold text-lg">
                    Username/Email
                  </Label>
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your email address"
                  />
                </div>

                {/* Password */}
                <div className="mb-4 relative">
                  <Label className="text-blue-600 py-2 font-semibold text-lg">
                    Password
                  </Label>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[52px] text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Login Btn */}
                <Button
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90 font-semibold flex items-center justify-center gap-2"
                  onClick={handleLogin}
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                  {!loading && <FaArrowRightLong />}
                </Button>

                {/* Register + Forgot */}
                <div className="mt-4 text-sm text-center">
                  <p>
                    Don&apos;t have an account?{" "}
                    <Link
                      href={`/register-user${
                        decodedLadderId
                          ? `/${encodeURIComponent(btoa(decodedLadderId))}`
                          : ""
                      }`}
                      className="text-blue-600 underline"
                    >
                      Register here
                    </Link>
                  </p>
                  <button
                    onClick={() => setIsForgotOpen(true)}
                    className="text-purple-600 underline cursor-pointer py-2"
                  >
                    Forgot Password
                  </button>
                </div>

                {isFreePlanExpired && (
                  <p className="mt-4 text-sm text-red-600 text-center">
                    ⚠️ Your free plan has expired. Please upgrade to continue.
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-semibold mb-4 text-center text-gray-800">
                  Reset Password
                </h3>
                <Label className="text-blue-600 py-2 font-semibold text-lg">
                  Enter your email
                </Label>
                <Input
                  type="email"
                  placeholder="example@email.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="mb-4"
                />
                <Button
                  onClick={handleForgotPassword}
                  disabled={forgotLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {forgotLoading ? "Sending..." : "Send Reset Link"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setIsForgotOpen(false)}
                  className="w-full mt-2 flex items-center justify-center text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to Login
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}

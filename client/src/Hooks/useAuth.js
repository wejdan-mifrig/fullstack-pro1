import toast from "react-hot-toast";
import api from "../api.js";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const navigate = useNavigate();

  const login = async (userData) => {
    try {
      const res = await api.post("/auth/login", userData);

      toast.success(res.data.message || "Logged in successfully!", {
        style: {
          border: "1px solid #713200",
          padding: "16px",
          color: "#713200",
        },
        iconTheme: {
          primary: "#713200",
          secondary: "#FFFAEE",
        },
      });

      // حفظ بيانات المستخدم إذا أردت استخدامها لاحقًا
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.accessToken);

      const role = res.data.user.role;

      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } catch (error) {
      const data = error?.response?.data;

      toast.error(
        data?.errors?.[0] ||
          data?.message ||
          "Something went wrong",
        {
          style: {
            border: "1px solid #713200",
            padding: "16px",
            color: "#713200",
          },
          iconTheme: {
            primary: "#713200",
            secondary: "#FFFAEE",
          },
        }
      );
    }
  };

  const register = async (userData) => {
    try {
      const res = await api.post("/auth/register", userData);

      toast.success(res.data.message || "Registered Successfully", {
        style: {
          border: "1px solid #713200",
          padding: "16px",
          color: "#713200",
        },
        iconTheme: {
          primary: "#713200",
          secondary: "#FFFAEE",
        },
      });

      navigate("/login");
    } catch (error) {
      const data = error?.response?.data;

      toast.error(
        data?.errors?.[0] ||
          data?.message ||
          "Something went wrong",
        {
          style: {
            border: "1px solid #713200",
            padding: "16px",
            color: "#713200",
          },
          iconTheme: {
            primary: "#713200",
            secondary: "#FFFAEE",
          },
        }
      );
    }
  };

  return { login, register };
};
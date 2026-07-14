import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "../../schemas/loginSchema.js";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState(""); 


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LoginSchema),
  });

 const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.email === data.email && u.password === data.password,
    );

    if (!foundUser) {
      setSuccessMsg("");
      setErrorMsg("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      return;
    }

    setErrorMsg("");
    login({ email: foundUser.email, username: foundUser.username });

    setSuccessMsg("تم تسجيل الدخول بنجاح! جاري تحويلك إلى لوحة التحكم...");
    setTimeout(() => navigate("/dashboard"), 1500);
  };
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <h2>تسجيل الدخول</h2>

        {successMsg && <div className="success-message">{successMsg}</div>}
        {errorMsg && <div className="error-message">{errorMsg}</div>}

        <input {...register("email")} placeholder="البريد الإلكتروني" />
        <p className="error">{errors.email?.message}</p>

        <input
          type="password"
          {...register("password")}
          placeholder="كلمة المرور"
        />
        <p className="error">{errors.password?.message}</p>

        <button type="submit" className="btn btn-primary">
          دخول
        </button>

        <p className="redirect-link">
          ليس لديك حساب؟ <Link to="/signup">سجل هنا</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

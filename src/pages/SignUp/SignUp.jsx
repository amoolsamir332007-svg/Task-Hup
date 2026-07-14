import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { signupSchema } from '../../schemas/loginSchema';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import './SignUp.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(signupSchema)
  });

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const emailExists = users.some((u) => u.email === data.email);
    if (emailExists) {
      setErrorMsg('هذا البريد الإلكتروني مسجل مسبقاً');
      return;
    }

    const newUser = {
      username: data.username,
      email: data.email,
      password: data.password,
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setErrorMsg('');
    setSuccessMsg('تم إنشاء الحساب بنجاح! جاري تحويلك لتسجيل الدخول...');
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
        <h2>إنشاء حساب جديد</h2>

        {successMsg && <div className="success-message">{successMsg}</div>}
        {errorMsg && <div className="error-message">{errorMsg}</div>}

        <input {...register('username')} placeholder="اسم المستخدم" />
        <p className="error">{errors.username?.message}</p>

        <input {...register('email')} placeholder="البريد الإلكتروني" />
        <p className="error">{errors.email?.message}</p>

        <input type="password" {...register('password')} placeholder="كلمة المرور" />
        <p className="error">{errors.password?.message}</p>

        <input type="password" {...register('confirmPassword')} placeholder="تأكيد كلمة المرور" />
        <p className="error">{errors.confirmPassword?.message}</p>

        <button type="submit">تسجيل</button>

        <p className="redirect-link">
          لديك حساب بالفعل؟ <Link to="/login">سجل الدخول</Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;

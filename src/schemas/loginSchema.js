import * as yup from 'yup';

export const LoginSchema = yup.object().shape({
  email: yup.string().email('صيغة البريد الإلكتروني غير صحيحة').required('البريد الإلكتروني مطلوب'),
  password: yup.string().min(6, 'كلمة المرور يجب أن لا تقل عن 6 أحرف').required('كلمة المرور مطلوبة'),
});

export const signupSchema = yup.object().shape({
  username: yup.string().required('اسم المستخدم مطلوب'),
  email: yup.string().email('صيغة البريد غير صحيحة').required('البريد مطلوب'),
  password: yup.string().min(6, 'كلمة المرور قصيرة جداً').required('كلمة المرور مطلوبة'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'كلمة المرور غير متطابقة')
    .required('يجب تأكيد كلمة المرور'),
});
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <h2>عذراً، الصفحة التي تبحث عنها غير موجودة!</h2>
      <p>يبدو أنك أدخلت رابطاً خاطئاً أو تم نقل الصفحة.</p>
      <Link to="/" className="btn btn-primary">العودة للصفحة الرئيسية</Link>
    </div>
  );
};

export default NotFound;
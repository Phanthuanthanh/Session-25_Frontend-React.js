
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      setError("Email hoặc mật khẩu không đúng");
      return;
    }
    alert("Đăng nhập thành công!");
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/home");
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <form onSubmit={handleLogin} style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.07)', width: 340, maxWidth: '95%' }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 18 }}>Đăng nhập</h2>
        {error && <p style={{ color: 'red', fontSize: 14, marginBottom: 10, textAlign: 'center' }}>{error}</p>}
        <label style={{ display: 'block', marginBottom: 6 }}>Email</label>
        <input
          type="email"
          style={{ width: '100%', padding: 8, border: '1px solid #ccc', borderRadius: 4, marginBottom: 14, fontSize: 15 }}
          placeholder="name@company.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <label style={{ display: 'block', marginBottom: 6 }}>Mật khẩu</label>
        <input
          type="password"
          style={{ width: '100%', padding: 8, border: '1px solid #ccc', borderRadius: 4, marginBottom: 18, fontSize: 15 }}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" style={{ width: '100%', background: '#2563eb', color: '#fff', padding: 10, borderRadius: 4, border: 'none', fontWeight: 600, fontSize: 16, cursor: 'pointer', marginBottom: 18 }}>
          Đăng nhập
        </button>
        <p style={{ fontSize: 14, textAlign: 'center', color: '#555', margin: 0 }}>
          Chưa có tài khoản?{' '}
          <Link to="/register" style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'underline', marginLeft: 2 }}>
            Đăng ký ngay
          </Link>
        </p>
      </form>
    </div>
  );
}

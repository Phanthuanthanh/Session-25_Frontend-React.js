import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password || !confirmPassword) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu nhập lại không khớp");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === email)) {
      setError("Email đã tồn tại");
      return;
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Đăng ký thành công! Hãy đăng nhập.");
    navigate("/login");
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <form onSubmit={handleRegister} style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.07)', width: 340, maxWidth: '95%' }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 18 }}>Đăng ký tài khoản</h2>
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
          style={{ width: '100%', padding: 8, border: '1px solid #ccc', borderRadius: 4, marginBottom: 14, fontSize: 15 }}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <label style={{ display: 'block', marginBottom: 6 }}>Nhập lại mật khẩu</label>
        <input
          type="password"
          style={{ width: '100%', padding: 8, border: '1px solid #ccc', borderRadius: 4, marginBottom: 18, fontSize: 15 }}
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />
        <button type="submit" style={{ width: '100%', background: '#2563eb', color: '#fff', padding: 10, borderRadius: 4, border: 'none', fontWeight: 600, fontSize: 16, cursor: 'pointer', marginBottom: 18 }}>
          Đăng ký
        </button>
        <p style={{ fontSize: 14, textAlign: 'center', color: '#555', margin: 0 }}>
          Đã có tài khoản?{' '}
          <Link to="/login" style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'underline', marginLeft: 2 }}>
            Đăng nhập ngay
          </Link>
        </p>
      </form>
    </div>
  );
}

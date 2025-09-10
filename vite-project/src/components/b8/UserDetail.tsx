import { useParams } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();

  const users = [
    { id: 1, name: "Phan Thuận Thành", email: "ptt@gmail.com", address: "Việt Nam" },
    { id: 2, name: "Nguyễn Đức Anh", email: "nda@gmail.com", address: "Lào" },
    { id: 3, name: "Nguyễn Đình Sơn", email: "nds@gmail.com", address: "Campuchia" },
  ];

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h2>Không tìm thấy user!</h2>;
  }

  return (
    <div>
      <h2>Thông tin chi tiết</h2>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <p>Id: {user.id}</p>
        <p>UserName: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Address: {user.address}</p>
        <button>Xem chi tiết</button>
      </div>
    </div>
  );
}

export default UserDetail;

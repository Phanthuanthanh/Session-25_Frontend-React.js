import { Link } from "react-router-dom";

function ListUser() {
const users = [
    { id: 1, name: "Phan Thuận Thành", email: "ptt@gmail.com", address: "Việt Nam" },
    { id: 2, name: "Nguyễn Đức Anh", email: "nda@gmail.com", address: "Lào" },
    { id: 3, name: "Nguyễn Đình Sơn", email: "nds@gmail.com", address: "Campuchia" },
  ];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
          <p>Id: {user.id}</p>
          <p>UserName: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
          <Link to={`/user/${user.id}`}>
            <button>Xem chi tiết</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ListUser;

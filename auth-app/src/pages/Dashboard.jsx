import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    signOut(auth);
    navigate("/login");
  };

  return (
    <div>
      <h2>Welcome, User 🎉</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

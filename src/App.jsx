import { useState } from "react";
import DashboardLayout from "./components/DashboardLayout";
import LoginScreen from "./components/LoginScreen";

export default function App() {
  const [isLoggedIn, setIsLogin] = useState(false);

  const handleLogin = () => {
    setIsLogin(true);
  };

  const handleLogout = () => {
    setIsLogin(false);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <DashboardLayout onLogout={handleLogout} />
    </div>
  );
}

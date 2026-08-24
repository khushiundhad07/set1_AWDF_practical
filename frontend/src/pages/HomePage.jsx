import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { customer, login, logout } = useAuth();

  const handleLogin = () => {
    login(
      {
        name: "Test Customer",
        email: "customer@example.com",
      },
      "quickbite-demo-token"
    );
  };

  return (
    <div>
      <h1>Welcome to QuickBite</h1>
      <p>Order delicious food from your favorite restaurants.</p>

      {customer ? (
        <div>
          <p>Welcome, {customer.name}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login as Customer</button>
      )}
    </div>
  );
}

export default HomePage;
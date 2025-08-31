import Button from "./Button";

export default function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <nav style={{ marginBottom: "20px" }}>
      <Button color="red" onClick={handleLogout}>
        Logout
      </Button>
    </nav>
  );
}

import Navbar from "./Navbar";

export default function Layout({ children, onLogout }) {
  return (
    <div>
      <Navbar onLogout={onLogout} />
      <main>{children}</main>
    </div>
  );
}

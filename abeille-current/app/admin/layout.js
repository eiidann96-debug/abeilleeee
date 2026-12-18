// Keep the admin login route public. Authentication is checked inside
// the protected dashboard page so the login screen cannot redirect itself.
export default function AdminLayout({ children }) {
  return children;
}

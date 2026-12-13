import Layout from "./components/layout/Layout";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return <AuthProvider><Layout><AppRoutes /></Layout></AuthProvider>;
}
export default App;

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute, PublicOnlyRoute } from "@/components/ProtectedRoute";
import { Layout } from "@/components/Layout";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import { useAuth } from "@/contexts/AuthContext";
import DSATracker from "./pages/DSATracker";
import WebDev from "./pages/WebDev";
import Python from "./pages/Python";
import CoreSubjects from "./pages/CoreSubjects";
import Aptitude from "./pages/Aptitude";
import Planner from "./pages/Planner";
import Revision from "./pages/Revision";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const Protected = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

const IndexRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? (
    <Protected>
      <Dashboard />
    </Protected>
  ) : (
    <Landing />
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public auth routes */}
              <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
              <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
              <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />

              {/* Protected app routes */}
              <Route path="/" element={<IndexRoute />} />
              <Route path="/dsa" element={<Protected><DSATracker /></Protected>} />
              <Route path="/webdev" element={<Protected><WebDev /></Protected>} />
              <Route path="/python" element={<Protected><Python /></Protected>} />
              <Route path="/core" element={<Protected><CoreSubjects /></Protected>} />
              <Route path="/aptitude" element={<Protected><Aptitude /></Protected>} />
              <Route path="/planner" element={<Protected><Planner /></Protected>} />
              <Route path="/revision" element={<Protected><Revision /></Protected>} />
              <Route path="/analytics" element={<Protected><Analytics /></Protected>} />
              <Route path="/settings" element={<Protected><Settings /></Protected>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

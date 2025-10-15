
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";

// Lazily load layout and pages to enable route-based code splitting
const AppLayout = lazy(() => import("@/components/layout/AppLayout"));
const Index = lazy(() => import("@/pages/Index"));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const UnauthorizedPage = lazy(() => import("@/pages/auth/UnauthorizedPage"));
const HRDashboard = lazy(() => import("@/pages/dashboard/HRDashboard"));
const ManagerDashboard = lazy(() => import("@/pages/dashboard/ManagerDashboard"));
const EmployeeDashboard = lazy(() => import("@/pages/dashboard/EmployeeDashboard"));
const EmployeesPage = lazy(() => import("@/pages/hr/EmployeesPage"));
const ManagersPage = lazy(() => import("@/pages/hr/ManagersPage"));
const DepartmentsPage = lazy(() => import("@/pages/hr/DepartmentsPage"));
const LeavesPage = lazy(() => import("@/pages/hr/LeavesPage"));
const SalaryPage = lazy(() => import("@/pages/hr/SalaryPage"));
const UsersPage = lazy(() => import("@/pages/hr/UsersPage"));
const GoalsPage = lazy(() => import("@/pages/shared/GoalsPage"));
const FeedbackPage = lazy(() => import("@/pages/shared/FeedbackPage"));
const TeamPerformancePage = lazy(() => import("@/pages/shared/TeamPerformancePage"));
const MyPerformancePage = lazy(() => import("@/pages/shared/MyPerformancePage"));
const LeaveRequestPage = lazy(() => import("@/pages/shared/LeaveRequestPage"));
const AssessmentsPage = lazy(() => import("@/pages/shared/AssessmentsPage"));
const NotificationsPage = lazy(() => import("@/pages/shared/NotificationsPage"));
const SettingsPage = lazy(() => import("@/pages/shared/SettingsPage"));
const ReviewsPage = lazy(() => import("@/pages/shared/ReviewsPage"));
const OneOnOnesPage = lazy(() => import("@/pages/shared/OneOnOnesPage"));
const RecognitionPage = lazy(() => import("@/pages/shared/RecognitionPage"));
const AnalyticsPage = lazy(() => import("@/pages/analytics/AnalyticsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            }
          >
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              {/* HR routes */}
              <Route path="/hr/dashboard" element={<AppLayout allowedRoles={["hr"]}><HRDashboard /></AppLayout>} />
              <Route path="/hr/employees" element={<AppLayout allowedRoles={["hr"]}><EmployeesPage /></AppLayout>} />
              <Route path="/hr/managers" element={<AppLayout allowedRoles={["hr"]}><ManagersPage /></AppLayout>} />
              <Route path="/hr/departments" element={<AppLayout allowedRoles={["hr"]}><DepartmentsPage /></AppLayout>} />
              <Route path="/hr/leaves" element={<AppLayout allowedRoles={["hr"]}><LeavesPage /></AppLayout>} />
              <Route path="/hr/goals" element={<AppLayout allowedRoles={["hr"]}><GoalsPage /></AppLayout>} />
              <Route path="/hr/feedback" element={<AppLayout allowedRoles={["hr"]}><FeedbackPage /></AppLayout>} />
              <Route path="/hr/salary" element={<AppLayout allowedRoles={["hr"]}><SalaryPage /></AppLayout>} />
              <Route path="/hr/users" element={<AppLayout allowedRoles={["hr"]}><UsersPage /></AppLayout>} />
              <Route path="/hr/assessments" element={<AppLayout allowedRoles={["hr"]}><AssessmentsPage /></AppLayout>} />
              <Route path="/hr/team-performance" element={<AppLayout allowedRoles={["hr"]}><TeamPerformancePage /></AppLayout>} />
              <Route path="/hr/reviews" element={<AppLayout allowedRoles={["hr"]}><ReviewsPage /></AppLayout>} />
              <Route path="/hr/one-on-ones" element={<AppLayout allowedRoles={["hr"]}><OneOnOnesPage /></AppLayout>} />
              <Route path="/hr/recognition" element={<AppLayout allowedRoles={["hr"]}><RecognitionPage /></AppLayout>} />
              <Route path="/hr/analytics" element={<AppLayout allowedRoles={["hr"]}><AnalyticsPage /></AppLayout>} />
              <Route path="/hr/notifications" element={<AppLayout allowedRoles={["hr"]}><NotificationsPage /></AppLayout>} />
              <Route path="/hr/settings" element={<AppLayout allowedRoles={["hr"]}><SettingsPage /></AppLayout>} />

              {/* Manager routes */}
              <Route path="/manager/dashboard" element={<AppLayout allowedRoles={["manager"]}><ManagerDashboard /></AppLayout>} />
              <Route path="/manager/goals" element={<AppLayout allowedRoles={["manager"]}><GoalsPage /></AppLayout>} />
              <Route path="/manager/feedback" element={<AppLayout allowedRoles={["manager"]}><FeedbackPage /></AppLayout>} />
              <Route path="/manager/team-performance" element={<AppLayout allowedRoles={["manager"]}><TeamPerformancePage /></AppLayout>} />
              <Route path="/manager/my-performance" element={<AppLayout allowedRoles={["manager"]}><MyPerformancePage /></AppLayout>} />
              <Route path="/manager/leave-request" element={<AppLayout allowedRoles={["manager"]}><LeaveRequestPage /></AppLayout>} />
              <Route path="/manager/assessments" element={<AppLayout allowedRoles={["manager"]}><AssessmentsPage /></AppLayout>} />
              <Route path="/manager/reviews" element={<AppLayout allowedRoles={["manager"]}><ReviewsPage /></AppLayout>} />
              <Route path="/manager/one-on-ones" element={<AppLayout allowedRoles={["manager"]}><OneOnOnesPage /></AppLayout>} />
              <Route path="/manager/recognition" element={<AppLayout allowedRoles={["manager"]}><RecognitionPage /></AppLayout>} />
              <Route path="/manager/notifications" element={<AppLayout allowedRoles={["manager"]}><NotificationsPage /></AppLayout>} />
              <Route path="/manager/settings" element={<AppLayout allowedRoles={["manager"]}><SettingsPage /></AppLayout>} />

              {/* Employee routes */}
              <Route path="/employee/dashboard" element={<AppLayout allowedRoles={["employee"]}><EmployeeDashboard /></AppLayout>} />
              <Route path="/employee/goals" element={<AppLayout allowedRoles={["employee"]}><GoalsPage /></AppLayout>} />
              <Route path="/employee/feedback" element={<AppLayout allowedRoles={["employee"]}><FeedbackPage /></AppLayout>} />
              <Route path="/employee/my-performance" element={<AppLayout allowedRoles={["employee"]}><MyPerformancePage /></AppLayout>} />
              <Route path="/employee/leave-request" element={<AppLayout allowedRoles={["employee"]}><LeaveRequestPage /></AppLayout>} />
              <Route path="/employee/assessments" element={<AppLayout allowedRoles={["employee"]}><AssessmentsPage /></AppLayout>} />
              <Route path="/employee/reviews" element={<AppLayout allowedRoles={["employee"]}><ReviewsPage /></AppLayout>} />
              <Route path="/employee/one-on-ones" element={<AppLayout allowedRoles={["employee"]}><OneOnOnesPage /></AppLayout>} />
              <Route path="/employee/recognition" element={<AppLayout allowedRoles={["employee"]}><RecognitionPage /></AppLayout>} />
              <Route path="/employee/notifications" element={<AppLayout allowedRoles={["employee"]}><NotificationsPage /></AppLayout>} />
              <Route path="/employee/settings" element={<AppLayout allowedRoles={["employee"]}><SettingsPage /></AppLayout>} />

              {/* Wildcard redirect to not found page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

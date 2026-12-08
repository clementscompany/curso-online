import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import Courses from '@/pages/Courses';
import CourseDetails from '@/pages/CourseDetails';
import Lesson from '@/pages/Lesson';
import CodeEditor from '@/pages/CodeEditor';
import Challenges from '@/pages/Challenges';
import Ranking from '@/pages/Ranking';
import Certificates from '@/pages/Certificates';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';
import { ROUTES } from '@/utils/constants';

const AppRoutes = () => (
  <Routes>
    {/* ---------- Public ---------- */}
    <Route element={<MainLayout />}>
      <Route path={ROUTES.home} element={<Home />} />
      <Route path="/404" element={<NotFound />} />
    </Route>

    <Route path={ROUTES.login} element={<Login />} />
    <Route path={ROUTES.register} element={<Register />} />

    {/* ---------- Student area ---------- */}
    <Route element={<ProtectedRoute />}>
      <Route element={<DashboardLayout />}>
        <Route path={ROUTES.dashboard} element={<Dashboard />} />
        <Route path={ROUTES.courses} element={<Courses />} />
        <Route path={ROUTES.courseDetails()} element={<CourseDetails />} />
        <Route path={ROUTES.lesson()} element={<Lesson />} />
        <Route path={ROUTES.editor} element={<CodeEditor />} />
        <Route path={ROUTES.challenges} element={<Challenges />} />
        <Route path={ROUTES.ranking} element={<Ranking />} />
        <Route path={ROUTES.certificates} element={<Certificates />} />
        <Route path={ROUTES.profile} element={<Profile />} />
        <Route path={ROUTES.settings} element={<Settings />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/404" replace />} />
  </Routes>
);

export default AppRoutes;

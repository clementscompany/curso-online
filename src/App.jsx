import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CoursesProvider } from '@/context/CoursesContext';
import AppRoutes from '@/routes/AppRoutes';
import ErrorBoundary from '@/components/ErrorBoundary';

const App = () => (
  <ErrorBoundary>
    <BrowserRouter>
      <AuthProvider>
        <CoursesProvider>
          <AppRoutes />
        </CoursesProvider>
      </AuthProvider>
    </BrowserRouter>
  </ErrorBoundary>
);

export default App;

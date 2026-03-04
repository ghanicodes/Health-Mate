import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HealthMateDashboard from './component/HealthMateDashboard'
import HealthMateLogin from './component/HealthMateLogin'
import HealthMateSignup from './component/Signup'
import ProtectedRoute from "./component/ProtectedRoute";


const router = createBrowserRouter([
  {
    path: '/',
    element: <HealthMateSignup />
  },
  {
    path: '/login',
    element: <HealthMateLogin />
  },
  {
  path: '/healthmatedashboard',
  element: (
    <ProtectedRoute>
      <HealthMateDashboard />
    </ProtectedRoute>
  )
}
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../Layout';
import PrivateRoute from '../components/PrivateRoute';

// Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Properties from '../pages/Properties';
import PropertyDetails from '../pages/PropertyDetails';
import Bookings from '../pages/Bookings';
import Profile from '../pages/Profile';
import HostDashboard from '../pages/HostDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import CreateProperty from '../pages/CreateProperty';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'properties',
        element: <Properties />,
      },
      {
        path: 'properties/:id',
        element: <PropertyDetails />,
      },
      {
        path: 'bookings',
        element: (
          <PrivateRoute>
            <Bookings />
          </PrivateRoute>
        ),
      },
      {
        path: 'profile',
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: 'host/dashboard',
        element: (
          <PrivateRoute>
            <HostDashboard />
          </PrivateRoute>
        ),
      },
      {
        path: 'admin/dashboard',
        element: (
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        ),
      },
      {
        path: 'host/create-property',
        element: (
          <PrivateRoute>
            <CreateProperty />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

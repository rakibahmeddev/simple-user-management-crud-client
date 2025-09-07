import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Root from './Layout/Root';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import AuthProvider from './Provider/AuthProvider';
import UpdateUser from './pages/UpdateUser';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        loader: () =>
          fetch('https://user-management-curd-server.vercel.app/users'),
      },
      {
        path: '/updateUser/:id',
        element: <UpdateUser></UpdateUser>,
        loader: ({ params }) =>
          fetch(
            `https://user-management-curd-server.vercel.app/users/${params.id}`
          ),
      },
      {
        path: '/signIn',
        element: <SignIn></SignIn>,
      },
      {
        path: '/signUp',
        element: <SignUp></SignUp>,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);

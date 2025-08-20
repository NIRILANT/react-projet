import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './pages/dashboard/Dashboard.jsx';
import Connexion from './pages/connection/Connexion';
import Inscription from './pages/inscription/Inscription.jsx';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();
const route = new createBrowserRouter([
  {
    path : "/",
    element: <Dashboard/>
  },
  {
    path : "/connexion",
    element: <Connexion/>
  },
  {
    path: "/inscription",
    element: <Inscription/>
  }
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <Toaster/>
   <RouterProvider router = {route}/>
   </QueryClientProvider>
  </StrictMode>
);

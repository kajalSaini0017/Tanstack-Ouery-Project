import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { MainLayout } from './Components/Layout/MainLayout';
import { Home } from './pages/Home';
import { FetchOld } from './pages/FetchOld';
import { FetchRQ } from './pages/FetchRQ';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './App.css'
import { FetchDetails } from './pages/FetchDetails';
import { FetchInifinity } from './pages/scrole';
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/trad",
        element: <FetchOld />
      },
      {
        path: "/rq",
        element: <FetchRQ />
      },
      {
        path: "/rq/:id",
        element: <FetchDetails/>
      },
      {
        path: "/inifinity",
        element: <FetchInifinity/>
      },
    ],
  },
])

function App() {
  const queryclient = new QueryClient();
  return (
    <QueryClientProvider client={queryclient}>
      <RouterProvider router={router} ></RouterProvider>
      <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>



  )
}
export default App;
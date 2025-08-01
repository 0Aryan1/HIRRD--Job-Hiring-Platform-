import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ThemeProvider } from "./components/theme-provider";
import AppLayout from './layouts/Applayout'
import LandingPage from './Pages/LandingPage'
import OnBoarding from './Pages/onboarding'
import JobListing from './Pages/JobListing'
import JobPgae from './Pages/JobPgae'
import PostJob from './Pages/postJob'
import SavedJob from './Pages/SavedJob'
import MyJob from './Pages/MyJob'
import ProtectedRoute from './components/protectedRoute';
import "./App.css";

const App = () => {

  const router = createBrowserRouter([
    {
      element:<AppLayout/>,
      children:[
          {
            path:'/',
            element:<LandingPage/>
          },
           {
            path:'/onboarding',
            element:
            (<ProtectedRoute>
              <OnBoarding/>
            </ProtectedRoute>),
            
          },
           {
            path:'/jobs',
            element:
            (
              <ProtectedRoute>
                <JobListing/>
              </ProtectedRoute>
            )
            
          },
           {
            path:'/job/:id',
            element:(
              <ProtectedRoute>
                <JobPgae/>
              </ProtectedRoute>
            )
            
          },
           {
            path:'/post-job',
            element:(
              <ProtectedRoute>
                <PostJob/>
              </ProtectedRoute>
            )
          },
           {
            path:'/savedJob',
            element:(
              <ProtectedRoute>
                <SavedJob/>
              </ProtectedRoute>
            )
          },
           {
            path:'/my-Job',
            element:(
              <ProtectedRoute>
                <MyJob/>
              </ProtectedRoute>
            )
          }
      ]
    }
])

  return (
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
    </ThemeProvider>

  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './Routes/Routes.jsx'
import UserPrvoider from './context/UserContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 
  <UserPrvoider>
  <RouterProvider router={router}></RouterProvider>
 </UserPrvoider> 







    {/* <UserPrvoider>
      <App></App>
    </UserPrvoider> */}
  </StrictMode>,
)

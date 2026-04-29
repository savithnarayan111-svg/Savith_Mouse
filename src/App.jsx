import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layout/MainLayout'
import Home from './Pages/Home'
import Members from './Pages/Members'
import Products from './Pages/Products'
import Signup from './Pages/Signup'
import Login from './Pages/Login'

const App = () => {
  const router=createBrowserRouter(
    [
      {
      element:<MainLayout/>,
      errorElement:<Error/>,
      children:
      [
          {
            index:true,
            element:<Home/>,
          },
          {
            path:"products",
            element:<Products/>,
          },
          {
          path:"members",
          element:<Members/>, 
           } ,
             ],
      },
      {
          path:"signup",
          element:<Signup/>,
           } ,
           {
            path:"login",
            element:<Login/>,
           },
    ]
  )


  return (
    <>
   <RouterProvider router={router}/>
 
    </>
  )
}

export default App
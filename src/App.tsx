import React from 'react'
import Productdetail from './components/Productdetail'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Student from './components/Student'
import Student2 from './components/Student2'
import Student3 from './components/Student3'
import Login from './components/Bai5/Login'
import Account from './components/Bai5/Account'
import PrivateRouter from './components/Bai5/PrivateRouter'
import Home from './components/Bai5/Home'
import Team from './components/Bai7/Team'
import Teams from './components/Bai7/Teams'
import TeamsIndex from './components/Bai7/TeamIndex'
const router = createBrowserRouter([
  {//bai 1
    path: '/product/:id',
    element: <Productdetail></Productdetail>,
  },
  {//bai 2
    path: '/student/:name',
    element: <Student></Student>
  },
  {//bai 3
    path:'/student',
    element:<Student2></Student2>
  },
  {//bai 4
    path:'/student3',
    element:<Student3></Student3>
  },
  {
    path:'/',
    element:<Home></Home>
  },
  
  {//bai 5+6
    path:'/account',
    element:<PrivateRouter element={<Account/>}></PrivateRouter>,
    children:[
      {
        path:'abc',
        element:<PrivateRouter elements={<></>}></PrivateRouter>
      }
    ]

  },
  {
    path:'/login',
    element:<Login></Login>
  },
  {//bai 7
    path:'/teams',
    element:<Teams></Teams>,
    children:[
      {
        index:true,
        element:<TeamsIndex></TeamsIndex>
      },
      { 
        path:':teamId',
        element:<Team></Team>
      }
    ]
  },
  {
    path:'*',
    element:<div>404 not found</div>
  }
])

export default function App() {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

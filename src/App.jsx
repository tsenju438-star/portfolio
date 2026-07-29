import React from 'react'
import { BrowserRouter,createBrowserRouter,RouterProvider } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Certifications from './Certifications'
import Myjourney from './Myjourney'
import Projects from './Projects'
import Skills from './Skills'
import Education from './Education'

let myrouter=createBrowserRouter([
  {
    path:"/",
    element:<Nav></Nav>,
    children:[
      {
    path:"/home",
    element:<Home></Home>
  },{
    path:"/about",
    element:<About></About>
  },{
    path:"/contact",
    element:<Contact></Contact>
  },{
    path:"/certifications",
    element:<Certifications></Certifications>
  },{
    path:"/myjourney",
    element:<Myjourney></Myjourney>
  },{
    path:"/projects",
    element:<Projects></Projects>
  },{
    path:"/skills",
    element:<Skills></Skills>
  },{
    path:"/education",
    element:<Education></Education>
  }
    ]
  }
])

const App = () => {
  return (
    <div>
        <RouterProvider router={myrouter}></RouterProvider>
    </div>
  )
}

export default App
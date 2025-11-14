import { createBrowserRouter } from "react-router";
import App from "../App";
import Root from "../layouts/Root";
import Home from "../pages/Home";
import About from "../pages/About";
import Blog from "../components/Blog";
import Loading from "../components/Loading";
import BlogDetails from "../components/BlogDetails";
import Login from "../pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/blog",
       hydrateFallbackElement: <Loading></Loading>,
        loader: () => fetch("/blog.json"),
        Component: Blog,
      },

      {
        path: "/blog/:blogId",
        loader: ({params})=> {
          return fetch('blog.json').then(res => res.json()).then(blog => blog.find(b => b.id === parseInt(params.blogId)))
        },
        element: <BlogDetails></BlogDetails>
      },
      { path: "/login", element: <Login></Login> },
     
    ],
  },
]);
export default router;

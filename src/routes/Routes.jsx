import { createBrowserRouter } from "react-router";
import Root from "../root/Root";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import BookDetails from "../pages/bookDetails/BookDetails";
import About from "../component/About/About";
export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage></ErrorPage>,
    Component: Root,
    children: [
        {
        index: true,
        path: '/',
        Component: Home,
    },
    {
        path: '/about',
        Component: About,
    },
    {
        path: '/bookDetails/:id',
        loader:()=> fetch('booksData.json'),
        Component: BookDetails,
    },
]
  },
]);
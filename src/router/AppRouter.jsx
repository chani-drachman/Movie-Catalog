import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout";
import MovieDetails from "../components/MovieDetails";
import MoviesList from "../components/MoviesList";
import Page404 from "../components/Page404";
import Login from "../components/Login";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicOnlyRoute from "../components/PublicOnlyRoute"

const AppRouter = createBrowserRouter([
    {
        path: "/", element: <Layout />, children: [
            {
                element: <ProtectedRoute />, children: [
                    { path: "movies", element: <MoviesList /> },
                    { path: "movies/:id", element: <MovieDetails /> }
                ]
            },
            { path: "404", element: <Page404 /> },
            {
                element: <PublicOnlyRoute />,
                children: [
                    {path: "login", element: <Login />
                    }
                ]
            },
        ]
    }
])
export default AppRouter
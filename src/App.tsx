import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthProvider from "./providers/AuthProvider";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import PostMeme from "./pages/PostMeme";
import Memes from "./pages/Memes";
import Meme from "./pages/Meme";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
const router = createBrowserRouter([
  {
    path: "/",
    Component: Home, // home page
  },
  {
    path: "*",
    Component: NotFound, // error page
  },
  { path: "sign-in", Component: SignIn }, // sign in page
  { path: "sign-up", Component: SignUp }, // sign up page
  {
    path: "dashboard",
    Component: Dashboard, // protected layout (auth) -> unauthenticated -> redirect to sign in page
    children: [
      {
        index: true,
        Component: PostMeme, // submit meme template
      },
      {
        path: "post-meme",
        Component: PostMeme, //
      },
      {
        path: "memes",
        Component: Memes, // all memes
      },
      {
        path: "memes/:meme_id",
        Component: Meme, // single meme with total information
      },
    ],
  },
]);
export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

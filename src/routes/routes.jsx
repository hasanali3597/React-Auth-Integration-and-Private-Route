import { createBrowserRouter } from "react-router";
import mainlayout from "../layouts/mainlayout/mainlayout";
import Singup from "../components/navbar/singup/Singup";
import Home from "../pages/home/Home";
import Test from "../components/test/Test";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: mainlayout,
    children: [
      { index: true, Component: Home },
      {
        path: "/singup",
        Component: Singup,
      },
      {
        path:"/test",
        Component : Test,
      }
    ],
  },
]);

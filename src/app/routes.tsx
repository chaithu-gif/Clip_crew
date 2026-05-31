import { createBrowserRouter } from "react-router-dom";

import Splash from "./screens/Splash";

import Login from "./screens/Login";

import Register from "./screens/Register";

import Categories from "./screens/Categories";

import CreatorList from "./screens/CreatorList";

import CreatorProfile from "./screens/CreatorProfile";

import Booking from "./screens/Booking";

import Dashboard from "./screens/Dashboard";

import CreatorSetup from "./screens/CreatorSetup";

import PortfolioUpload from "./screens/PortfolioUpload";

import CustomerDashboard from "./screens/CustomerDashboard";
import Chat from "./screens/Chat";
import CreatorMessages from "./screens/CreatorMessages";
import CreatorChat from "./screens/CreatorChat";
import AddReview from "./screens/AddReview";

import CustomerProfile from "./screens/CustomerProfile";


export const router =
  createBrowserRouter([

    {
      path: "/",
      element: <Splash />,
    },

    {
      path: "/login",
      element: <Login />,
    },

    {
      path: "/register",
      element: <Register />,
    },

    {
      path: "/categories",
      element: <Categories />,
    },

    {
      path:
        "/creators/:category/:subcategory",
      element: <CreatorList />,
    },

    {
      path: "/creator/:id",
      element: <CreatorProfile />,
    },

    {
      path:
        "/booking/:creatorId",
      element: <Booking />,
    },

    {
      path: "/dashboard",
      element: <Dashboard />,
    },

    {
      path:
        "/customer-dashboard",
      element:
        <CustomerDashboard />,
    },

    {
      path:
        "/creator-setup",
      element:
        <CreatorSetup />,
    },

    {
      path:
        "/portfolio-upload",
      element:
        <PortfolioUpload />,
    },
    {
  path: "/chat/:creatorId",
  element: <Chat />,
},
{
  path: "/creator-messages",
  element: <CreatorMessages />,
},
{
  path: "/creator-chat/:chatId",
  element: <CreatorChat />,
},
{
  path: "/review/:creatorId",
  element: <AddReview />,
},

{
  path: "/customer/:id",
  element: <CustomerProfile />,
}

  ]);
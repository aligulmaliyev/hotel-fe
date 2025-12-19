import { createBrowserRouter } from "react-router";

import { AuthLayout } from "@/common/layouts/AuthLayout";
import { MainLayout } from "@/common/layouts/MainLayout";
import { UserRole } from "@/common/enums/UserRole";

import App from "@/App";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/NotFound";

import { Products } from "@/pages/Products";
import { ProductDetail } from "@/pages/Products/ProductDetail";
import { ManageProduct } from "@/pages/Products/ManageProduct";
import { Categories } from "@/pages/Categories";

import { Rooms } from "@/pages/Rooms";
import { RoomDetail } from "@/pages/Rooms/RoomDetail";
import { ManageRoom } from "@/pages/Rooms/ManageRoom";

import { Orders } from "@/pages/Orders";
import { OrderDetail } from "@/pages/Orders/ManageOrder";

import { Reservations } from "@/pages/Reservations";
import RoomReservations from "@/pages/RoomReservations";
import { Customers } from "@/pages/Customers";
import Receipt from "@/pages/RoomReservations/Receipt";
import { Settings } from "@/pages/Settings";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Employee } from "@/pages/Employee";
import { RoleBasedRedirect } from "@/components/RoleBasedRedirect";
import Forbidden from "@/pages/Forbidden";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      /* ========== AUTH ========== */
      {
        path: "/auth",
        element: <AuthLayout />,
        children: [{ path: "login", element: <Login /> }],
      },
      /* ========== MAIN ========== */
      {
        element: (
          <ProtectedRoute
            allowedRoles={[
              UserRole.ADMIN,
              UserRole.RECEPTIONIST,
              UserRole.WAITER,
            ]}
          >
            <MainLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <RoleBasedRedirect />,
          },

          {
            path: "dashboard",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                ]}
              >
                <Dashboard />
              </ProtectedRoute>
            ),
          },

          /* PRODUCTS */
          {
            path: "products",
            children: [
              {
                index: true,
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST,
                      UserRole.WAITER,
                    ]}
                  >
                    <Products />
                  </ProtectedRoute>
                ),
              },
              {
                path: "view/:id",
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST
                    ]}
                  >
                    <ProductDetail />
                  </ProtectedRoute>
                ),
              },
              {
                path: "manage/:id",
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                    ]}
                  >
                    <ManageProduct />
                  </ProtectedRoute>
                ),
              },
            ],
          },

          /* CATEGORIES */
          {
            path: "categories",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                  UserRole.RECEPTIONIST
                ]}
              >
                <Categories />
              </ProtectedRoute>
            ),
          },

          /* ROOMS */
          {
            path: "rooms",
            children: [
              {
                index: true,
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST,
                    ]}
                  >
                    <Rooms />
                  </ProtectedRoute>
                ),
              },
              {
                path: "view/:id",
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST,
                    ]}
                  >
                    <RoomDetail />
                  </ProtectedRoute>
                ),
              },
              {
                path: ":id",
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                    ]}
                  >
                    <ManageRoom />
                  </ProtectedRoute>
                ),
              },
            ],
          },

          /* RESERVE */
          {
            path: "reserve",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                  UserRole.RECEPTIONIST,
                ]}
              >
                <RoomReservations />
              </ProtectedRoute>
            ),
          },

          /* ORDERS */
          {
            path: "orders",
            children: [
              {
                index: true,
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST,
                      UserRole.WAITER,
                    ]}
                  >
                    <Orders />
                  </ProtectedRoute>
                ),
              },
              {
                path: ":id",
                element: (
                  <ProtectedRoute
                    allowedRoles={[
                      UserRole.ADMIN,
                      UserRole.RECEPTIONIST,
                      UserRole.WAITER,
                    ]}
                  >
                    <OrderDetail />
                  </ProtectedRoute>
                ),
              },
            ],
          },

          /* CUSTOMERS */
          {
            path: "customers",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                  UserRole.RECEPTIONIST
                ]}
              >
                <Customers />
              </ProtectedRoute>
            ),
          },

          /* RESERVATIONS */
          {
            path: "reservations",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                  UserRole.RECEPTIONIST,
                ]}
              >
                <Reservations />
              </ProtectedRoute>
            ),
          },

          {
            path: "employee",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                ]}
              >
                <Employee />
              </ProtectedRoute>
            ),
          },


          /* SETTINGS */
          {
            path: "settings",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                ]}
              >
                <Settings />
              </ProtectedRoute>
            ),
          },

          {
            path: "receipt/:id",
            element: (
              <ProtectedRoute
                allowedRoles={[
                  UserRole.ADMIN,
                  UserRole.RECEPTIONIST,
                ]}
              >
                <Receipt />
              </ProtectedRoute>
            ),
          },
        ],
      },

      {
        path: "403",
        element: <Forbidden />,
      },

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

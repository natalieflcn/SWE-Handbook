import type { RouteObject } from "react-router";
import { RequireRole } from "./guards";
import RouteError from "./RouteError";
import { lazyPage } from "./lazyPage";
import { testRoute } from "../features/test/testRoute";

// Children of "/" that only logged-in students can see.
// Study and resources are shared with guests, so they live in PublicRoutes.
// Every page here is lazy (see lazyPage), so guests never download them.
const StudentRoutes: RouteObject[] = [
  {
    element: <RequireRole role="student" />,
    children: [
      {
        // Loaders run before RequireRole, so a guest's fails with a 401.
        // Showing the error in here, inside RequireRole, lets it send
        // them to /login instead.
        errorElement: <RouteError />,
        children: [
          {
            path: "dashboard",
            lazy: lazyPage(
              "Dashboard",
              () => import("../features/dashboard/page/Dashboard"),
              () =>
                import("../features/dashboard/loader").then(
                  (m) => m.dashboardLoader,
                ),
            ),
          },
        ],
      },
      testRoute,
      {
        path: "account",
        lazy: lazyPage(
          "Account Settings",
          () => import("../features/account/page/AccountSettings"),
        ),
      },
    ],
  },
];

export default StudentRoutes;

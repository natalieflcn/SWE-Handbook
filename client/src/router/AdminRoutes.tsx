import { Navigate, type RouteObject } from "react-router";
import NotFoundPage from "./NotFoundPage";
import { lazyPage } from "./lazyPage";

// Each page and its loader is lazy (see lazyPage), so only admins download
// them.
const content = () => import("../features/admin/content/loaders");
const users = () => import("../features/admin/users/loaders");

// Children of "/admin". The admin role check wraps these in AppRouter.
const AdminRoutes: RouteObject[] = [
  { index: true, element: <Navigate to="dashboard" replace /> },
  {
    path: "dashboard",
    lazy: lazyPage(
      "Dashboard",
      () => import("../features/admin/dashboard/page/AdminDashboard"),
      () =>
        import("../features/admin/dashboard/loader").then(
          (m) => m.adminDashboardLoader,
        ),
    ),
  },
  // Content management, named "Subjects" in the nav. URLs name subjects
  // and sets by slug. "new" and "edit" are matched before :subjectSlug and
  // :setSlug (a fixed segment beats a param), and the content API never
  // gives anything those slugs.
  {
    path: "content",
    children: [
      {
        index: true,
        lazy: lazyPage(
          "Subjects",
          () => import("../features/admin/content/pages/SubjectsPage"),
          () => content().then((m) => m.subjectsLoader),
        ),
      },
      {
        path: "new",
        lazy: lazyPage(
          "New Subject",
          () => import("../features/admin/content/pages/NewSubjectPage"),
        ),
      },
      {
        path: ":subjectSlug",
        lazy: lazyPage(
          "Subject",
          () => import("../features/admin/content/pages/SubjectPage"),
          () => content().then((m) => m.subjectLoader),
        ),
      },
      {
        path: ":subjectSlug/edit",
        lazy: lazyPage(
          "Edit Subject",
          () => import("../features/admin/content/pages/EditSubjectPage"),
          () => content().then((m) => m.subjectLoader),
        ),
      },
      {
        path: ":subjectSlug/new",
        lazy: lazyPage(
          "New Set",
          () => import("../features/admin/content/pages/NewSetPage"),
          () => content().then((m) => m.subjectLoader),
        ),
      },
      {
        path: ":subjectSlug/:setSlug",
        lazy: lazyPage(
          "Set",
          () => import("../features/admin/content/pages/SetPage"),
          () => content().then((m) => m.setLoader),
        ),
      },
      {
        path: ":subjectSlug/:setSlug/edit",
        lazy: lazyPage(
          "Edit Set",
          () => import("../features/admin/content/pages/EditSetPage"),
          () => content().then((m) => m.setLoader),
        ),
      },
      {
        path: ":subjectSlug/:setSlug/cards/new",
        lazy: lazyPage(
          "New Card",
          () => import("../features/admin/content/pages/NewCardPage"),
          () => content().then((m) => m.setLoader),
        ),
      },
      {
        path: ":subjectSlug/:setSlug/cards/:cardId/edit",
        lazy: lazyPage(
          "Edit Card",
          () => import("../features/admin/content/pages/EditCardPage"),
          () => content().then((m) => m.cardLoader),
        ),
      },
    ],
  },
  {
    path: "users",
    children: [
      {
        index: true,
        lazy: lazyPage(
          "Users",
          () => import("../features/admin/users/pages/UsersPage"),
          () => users().then((m) => m.usersLoader),
        ),
      },
      {
        path: ":userId",
        lazy: lazyPage(
          "User Profile",
          () => import("../features/admin/users/pages/UserProfilePage"),
          () => users().then((m) => m.userLoader),
        ),
      },
    ],
  },
  {
    path: "account",
    lazy: lazyPage(
      "Account Settings",
      () => import("../features/account/page/AccountSettings"),
    ),
  },
  // 404 for unknown /admin/* URLs, rendered inside AdminLayout.
  {
    path: "*",
    element: <NotFoundPage />,
  },
];

export default AdminRoutes;

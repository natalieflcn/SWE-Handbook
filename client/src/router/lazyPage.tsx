import type { ComponentType } from "react";
import type { LoaderFunction, RouteObject } from "react-router";
import Page from "./Page";

// A route whose page (and loader, if it has one) is downloaded only when the
// route is first visited, so guests don't download the student and admin
// pages. The router fetches both files together, then runs the loader, and
// the current page stays on screen meanwhile (NavigationProgress shows).
// On a fresh load the nearest HydrateFallback shows instead.
//
//   { path: "dashboard", lazy: lazyPage("Dashboard",
//       () => import("../features/dashboard/page/Dashboard"),
//       () => import("../features/dashboard/loader").then((m) => m.dashboardLoader)) }
export function lazyPage(
  title: string,
  loadPage: () => Promise<{ default: ComponentType }>,
  loadLoader?: () => Promise<LoaderFunction>,
): RouteObject["lazy"] {
  // The function form, not lazy's object form: React Router empties a lazy
  // object once it has loaded it, which breaks a second router made from the
  // same routes (each test makes its own).
  return async () => {
    const [{ default: Content }, loader] = await Promise.all([
      loadPage(),
      loadLoader?.(),
    ]);
    return {
      Component: function LazyPage() {
        return (
          <Page title={title}>
            <Content />
          </Page>
        );
      },
      ...(loader && { loader }),
    };
  };
}

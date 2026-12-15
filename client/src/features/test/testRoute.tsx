import type { RouteObject } from "react-router";
import SubjectLayout from "../study/page/SubjectLayout";
import RouteError from "../../router/RouteError";
import { PageSpinner } from "../../components/ui/Spinner";
import { lazyPage } from "../../router/lazyPage";
import { shouldRevalidate, subjectsLoader } from "../study/page/loaders";

// Every Test URL, mirroring Study's. Students only: StudentRoutes puts this
// behind RequireRole.
//
//   /test                              intro + every subject (SubjectLayout)
//   /test/:subjectSlug                   that subject's sets   (SubjectLayout)
//   /test/:subjectSlug/:setSlug            test setup            (SubjectLayout)
//   /test/:subjectSlug/:setSlug/session?timer=N   the test, then results
//
// The Test pages and their own loaders are lazy (see lazyPage), so guests
// never download them. The sidebar's layout and loaders are Study's, which
// everyone already has.
export const testRoute: RouteObject = {
  path: "test",
  children: [
    {
      loader: subjectsLoader,
      shouldRevalidate,
      element: <SubjectLayout basePath="/test" />,
      children: [
        {
          // 404s and the first-load spinner show beside the sidebar, as in
          // Study (see studyRoute).
          errorElement: <RouteError contained />,
          HydrateFallback: PageSpinner,
          children: [
            {
              index: true,
              lazy: lazyPage("Test", () => import("./page/TestHome")),
            },
            {
              path: ":subjectSlug",
              shouldRevalidate,
              lazy: lazyPage(
                "Test",
                () => import("./page/TestPicker"),
                () => import("./loaders").then((m) => m.testPickerLoader),
              ),
            },
            {
              path: ":subjectSlug/:setSlug",
              lazy: lazyPage(
                "Test",
                () => import("./page/TestSetup"),
                () => import("./loaders").then((m) => m.testSetupLoader),
              ),
            },
          ],
        },
      ],
    },
    {
      path: ":subjectSlug/:setSlug/session",
      lazy: lazyPage(
        "Test Session",
        () => import("./page/TestSessionPage"),
        () => import("./loaders").then((m) => m.testSessionLoader),
      ),
    },
  ],
};

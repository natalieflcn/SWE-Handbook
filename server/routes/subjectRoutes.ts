import { Router } from "express";
import * as authController from "../controllers/authController.ts";
import * as subjectController from "../controllers/subjectController.ts";
import * as testSessionController from "../controllers/testSessionController.ts";
import setRouter from "./setRoutes.ts";

// /api/v1/subjects: published subjects only, for everyone unless noted.
const subjectRouter = Router();

subjectRouter.get("/", subjectController.getPublishedSubjects);
subjectRouter.get("/:subjectSlug", subjectController.getPublishedSubject);
subjectRouter.use("/:subjectSlug/sets", setRouter);

// For students only.
subjectRouter.get(
  "/:subjectSlug/track-record",
  authController.protect,
  authController.restrictTo("student"),
  testSessionController.getSubjectTrackRecord,
);
subjectRouter.get(
  "/:subjectSlug/test-sessions",
  authController.protect,
  authController.restrictTo("student"),
  testSessionController.getSubjectTests,
);

export default subjectRouter;

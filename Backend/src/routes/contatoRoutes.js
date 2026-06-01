import { Router } from "express";
import * as controller from "../controllers/contatoController.js";

const router = Router();

router.get("/", controller.getLinks);
router.get("/:id", controller.getLinkById);
router.post("/", controller.postLink);
router.patch("/:id", controller.patchLink);
router.delete("/:id", controller.deleteLink);

export default router;
import {
  createProduct,
  updateProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  uploadProductImage,
} from "./product.controller.js";
import { upload } from "../../middleware/upload.middleware.js";
import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
const router = Router();

router.post("/", authMiddleware, createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", authMiddleware, updateProduct);
router.delete("/:id", authMiddleware, deleteProduct);
//router.post("/upload",upload.single("image"),uploadProductImage);
router.post(
  "/upload",
  (req, res, next) => {
    upload.single("image")(req, res, (err: any) => {
      if (err) return res.status(400).json({ message: err.message });
      next();
    });
  },
  uploadProductImage,
);
export default router;

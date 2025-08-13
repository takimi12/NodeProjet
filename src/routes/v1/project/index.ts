import { Router } from "express";
const router = Router();

router.get("/", (req, res, next) => {
  //TODO: Implement the logic to fetch products
    res.status(200).json({ message: "List of products" });
});

router.post("/", (req, res, next) => {

  const { name, description, budget } = req.body;

  if(!name || !description || !budget) {
    return res.status(400).json({ error: "Name, description, and budget are required." });
  }

  //TODO: Implement the logic to fetch products
  res.status(200).json({ name, description, budget });
});

router.get("/:id", (req, res, next) => {
    const id = req.params.id;

  //TODO: Implement the logic to fetch products
  res.status(200).json({
    id: "1",
    name: "Product Name",
    description: "Product Description",
  });
});

router.put("/:id", (req, res, next) => {
    const id = req.params.id;

  //TODO: Implement the logic to fetch products
  res.status(200).json({
    id: "1",
    name: "Product Name",
    description: "Product Description",
  });
});

router.delete("/:id", (req, res, next) => {
    const id = req.params.id;
  //TODO: Implement the logic to fetch products
  res.status(200).json({
    id: "1",
    name: "Product Name",
    description: "Product Description",
  });
});
  

export default router;
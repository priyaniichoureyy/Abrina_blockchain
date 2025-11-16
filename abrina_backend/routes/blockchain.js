// abrina_backend/routes/blockchain.js
import express from "express";
import { miniBlockchain } from "../data/blockchain.js";

const router = express.Router();

// POST → add block
router.post("/add", (req, res) => {
  const { caseId, role, name, result } = req.body;

  const blockData = { caseId, role, name, result };

  const newBlock = miniBlockchain.createBlock(blockData);
  miniBlockchain.addBlock(newBlock);

  return res.json({
    message: "Block added successfully",
    chain: miniBlockchain.getChain(),
  });
});

// GET → full chain
router.get("/", (req, res) => {
  return res.json(miniBlockchain.getChain());
});

export default router;

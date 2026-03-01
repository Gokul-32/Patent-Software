import express from "express";
import { createDocuments, downloadDocs, getAllDocuments, getDocumentById, updateDocuments } from "../controllers/documentController.js";

const router = express.Router();

router.post("/", createDocuments);        
router.get("/", getAllDocuments);         
router.get("/:id", getDocumentById);      
router.get("/:id/download", downloadDocs);
router.put("/",updateDocuments);

export default router;
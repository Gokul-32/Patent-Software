import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import archiver from "archiver";

// Needed because __dirname doesn't exist in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// POST /api/generate-docs
export const createDocuments = async (req, res) => {
  try {
    const { TITLE,APPLICANT_NAME,APPLICANT_ADDRESS } = req.body;

    if (!TITLE || !APPLICANT_NAME || !APPLICANT_ADDRESS) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const templates = [
      "Form 1.docx",
    //   "template2.docx",
    //   "template3.docx",
    ];

    res.setHeader("Content-Type", "application/zip");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=documents_${Date.now()}.zip`
    );

    const archive = archiver("zip", {
      zlib: { level: 9 },
    });

    archive.pipe(res);

    for (let template of templates) {
      const templatePath = path.join(
        __dirname,
        "../templates",
        template
      );

      const content = fs.readFileSync(templatePath, "binary");
      const zip = new PizZip(content);

      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      // 🔥 Inject frontend form data
      doc.render({
        TITLE,
        APPLICANT_NAME,
        APPLICANT_ADDRESS 
      });

      const buffer = doc.getZip().generate({
        type: "nodebuffer",
      });

      archive.append(buffer, {
        name: template.replace(".docx", "_filled.docx"),
      });
    }

    await archive.finalize();
    console.log("Doc Generated Successfully!!! ");
  } catch (error) {
    console.error("Error generating documents:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getAllDocuments = async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

export const getDocumentById = async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

export const downloadDocs = async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

export const updateDocuments = async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}


// import * as PDFDocument from "pdfkit";
// import { Request, Response } from "express";

// export const convertToPDF = (req: Request, res: Response) => {
//   const { text, filename } = req.body;

//   if (!text) {
//     return res.status(400).json({ error: "Text is required" });
//   }

//   const doc = new PDFDocument(); // works now

//   // Set response headers
//   res.setHeader(
//     "Content-Disposition",
//     `attachment; filename="${filename || "output"}.pdf"`
//   );
//   res.setHeader("Content-Type", "application/pdf");

//   // Pipe PDF directly to response
//   doc.pipe(res);

//   doc.text(text, { align: "left" });
//   doc.end();
// };

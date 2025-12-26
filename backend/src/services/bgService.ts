import { Request, Response } from "express";
import { spawn } from "child_process";
import path from "path";

export const removeBackground = (req: Request, res: Response) => {
  if (!req.file) return res.status(400).send("No file uploaded");

  try {
    const pythonPath = path.join(
      __dirname,
      "..",
      "..",
      "python",
      "venv",
      "Scripts",
      "python.exe"
    );

    const scriptPath = path.join(
      __dirname,
      "..",
      "..",
      "python",
      "remove_bg.py"
    );

    const py = spawn(pythonPath, [scriptPath]);

    let output = Buffer.alloc(0);
    let errorOutput = Buffer.alloc(0);

    py.stdout.on("data", (chunk) => {
      output = Buffer.concat([output, chunk]);
    });

    py.stderr.on("data", (chunk) => {
      errorOutput = Buffer.concat([errorOutput, chunk]);
    });

    py.on("close", (code) => {
      if (code !== 0) {
        return res.status(500).json({
          success: false,
          error: errorOutput.toString(),
        });
      }

      try {
        const data = JSON.parse(output.toString());

        return res.json({
          success: true,
          hd: data.hd,   // HD PNG
          low: data.low, // Low-quality WebP
        });
      } catch (err) {
        return res.status(500).json({
          success: false,
          error: "Failed to parse Python output: " + err,
        });
      }
    });

    py.stdin.write(req.file.buffer);
    py.stdin.end();
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};















// import { Request, Response } from "express";
// import { spawn } from "child_process";
// import path from "path";

// export const removeBackground = (req: Request, res: Response) => {
//   if (!req.file) return res.status(400).send("No file uploaded");

//   try {
//   const pythonPath = path.join(
//     __dirname,
//     "..",
//     "..",
//     "python",
//     "venv",
//     "Scripts",
//     "python.exe"
//   );

//   const scriptPath = path.join(
//     __dirname,
//     "..",
//     "..",
//     "python",
//     "remove_bg.py"
//   );

//     const py = spawn(pythonPath, [scriptPath]);

//     let chunks: Buffer[] = [];
//     let errorChunks: Buffer[] = [];

//     py.stdout.on("data", (data: Buffer) => chunks.push(data));
//     py.stderr.on("data", (data: Buffer) => errorChunks.push(data));

//     py.on("close", (code) => {
//       if (code !== 0) {
//         const errorMsg = Buffer.concat(errorChunks).toString() || "Python failed";
//         return res.status(500).json({ error: errorMsg });
//       }

//       const base64Image = Buffer.concat(chunks).toString("base64");
//       res.json({ success: true, image: `data:image/png;base64,${base64Image}` });

//     });

//     // Send uploaded file buffer to Python
//     py.stdin.write(req.file.buffer);
//     py.stdin.end();

//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Internal Server Error");
//   }
// };



































// import { Request, Response } from "express";
// import { execFile } from "child_process";
// import path from "path";
// import fs from "fs";

// export const removeBackground = (req: Request, res: Response) => {
//   if (!req.file) return res.status(400).send("No file uploaded");

//   // Ensure uploads folder exists
//   const uploadDir = path.join(__dirname, "..", "uploads");
//   if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

//   // Paths for input and output
//   const inputPath = path.join(uploadDir, req.file.originalname);
//   fs.writeFileSync(inputPath, req.file.buffer);
//   const outputPath = path.join(uploadDir, "output.png");
//   res.json({
//     message: "File uploaded successfully",
//     filename: req.file.originalname,
//     path: inputPath,
//   });
//    if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
  // Save uploaded image temporarily
  //fs.writeFileSync(inputPath, req.file.buffer);

  // Use full path to Python in your venv
  // const pythonPath = path.join(
  //   __dirname,
  //   "..",
  //   "python",
  //   "venv",
  //   "Scripts",
  //   "python.exe"
  // );

  // const scriptPath = path.join(__dirname, "..","..", "python", "remove_bg.py");

  // // Call Python script
  // execFile(pythonPath, [scriptPath, inputPath, outputPath], (err) => {
  //   if (err) {
  //     console.error("Python error:", err);

  //     // Convert unknown error to string safely
  //     const errorMessage = err instanceof Error ? err.message : String(err);
  //     return res.status(500).send(errorMessage);
  //   }

  //   try {
  //     // Send processed image as base64
  //     const processedBuffer = fs.readFileSync(outputPath);
  //     const base64 = processedBuffer.toString("base64");
  //     res.json({ image: `data:image/png;base64,${base64}` });
  //   } catch (readErr) {
  //     console.error("Read file error:", readErr);
  //     return res.status(500).send("Failed to read processed image");
  //   } finally {
  //     // Clean up temporary files
  //     if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
  //     if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
  //   }
  // });
//};

import multer from "multer";

export default {
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 4 * 1024 * 1024, // 4MB
  },
  fileFilter: (_: any, file: Express.Multer.File, cb: any) => {
    const allowedMimes = ["image/jpeg", "image/png"];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error("Formato de arquivo inválido, use apenas JPG, JPEG ou PNG."),
        false
      );
    }
  },
};

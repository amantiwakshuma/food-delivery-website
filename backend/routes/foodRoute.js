import express from 'express'
import { addFood, listFood, removeFood } from '../controllers/foodController.js'
import multer from 'multer'

import path from 'path';

const foodRouter = express.Router();


// Image storage Engine

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), 'backend', 'uploads');
    cb(null, uploadPath);
  },
  filename: (req,file,cb)=>{
    return cb(null, `${Date.now()}${file.originalname}`)
  }
})

const upload = multer({storage:storage})


foodRouter.post("/add",upload.single("image"), addFood)
foodRouter.get("/list",listFood)
foodRouter.post("/remove", removeFood)



export default foodRouter;
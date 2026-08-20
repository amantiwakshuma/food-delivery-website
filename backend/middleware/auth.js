import jwt from 'jsonwebtoken'

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({success:false, message:"Not authorized Login again"})
  }

  try {
    const secret = process.env.JWT_SECRET || "food_delivery_jwt_secret_key";
    const token_decode = jwt.verify(token, secret);
    req.userId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"})
    
  }

}

export default authMiddleware;
import express from "express";
import jwt from 'jsonwebtoken'
import "./db/config.js";
import userModel from "./db/user.js";
import cors from "cors";
import productModel from "./db/product.js";
const app = express();
const jwtkey = 'ecommac'
app.use(express.json());
app.use(cors());
app.post("/register", async (req, resp) => {
  let userData = await userModel.create(req.body);
  userData = userData.toObject();
  delete userData.password
  jwt.sign({userData}, jwtkey, {expiresIn:'1000h'}, (err, token) => {
        if(err){
          resp.send({result:'Something Went Wrong, Please try after sometime'})
        }
        resp.send({userData, auth:token});
  })
});
app.post("/login", async (req, resp) => {
  const { email, password } = req.body;
  if (email && password) {
    let user = await userModel.findOne(req.body).select("-password");
    if (user) {
      jwt.sign({user}, jwtkey, {expiresIn:'1000h'}, (err, token) => {
        if(err){
          resp.send({result:'Something Went Wrong, Please try after sometime'})
        }
        resp.send({user, auth:token});
      })
    } else {
      resp.send({ result: "No user found" });
    }
  }else{
    resp.send({result:"Enter all details"})
  }
});

app.post("/add-product",verifyToken, async (req, resp) => {
  const productData = await productModel.create(req.body);
  resp.send(productData)
})
app.get("/products",verifyToken, async (req, resp) => {
  let products = await productModel.find();
  if(products.length > 0){
    resp.send(products)
  }else{
    resp.send([])
  }
})
app.delete("/product/:id",verifyToken, async (req, resp) => {
  const id = req.params.id
  const result = await productModel.deleteOne({_id:id})
  resp.send(result)
})
app.get("/update/:id",verifyToken, async (req, resp) => {
  const result = await productModel.findOne({_id:req.params.id})
  if(result){
    resp.send(result)
  }else{
    resp.send({result:"No record found"})
  }
})
app.put("/update/:id", verifyToken, async(req, resp) => {
  let result = await productModel.updateOne(
    {_id:req.params.id},
    {
      $set : req.body
    }
  )
  resp.send(result)
})
app.get("/search/:key", verifyToken, async (req, resp) => {
  let result = await productModel.find({
    "$or":[
      {name:{$regex:req.params.key}},
      {price:{$regex:req.params.key}},
      {company:{$regex:req.params.key}},
      {category:{$regex:req.params.key}},
    ]
  });
  resp.send(result)
})

function verifyToken(req, resp, next){
  let token = req.headers['authorization']
  if(token){
    token = token.split(' ')[1];
    jwt.verify(token, jwtkey, (err, valid) => {
      if(err){
        resp.status(401).send({message:"Please enter valid token"})
      }else{
        next()
      }
    })
  }else{
    resp.status(403).send({message:"Please add token with the header"})
  }
}
app.listen(4000);

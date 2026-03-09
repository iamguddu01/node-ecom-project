import mongoose from "mongoose";
const productSchema = mongoose.Schema({
    name:String,
    price:String,
    category:String,
    userId:String,
    company:String
})
const productModel = mongoose.model('products', productSchema);
export default productModel

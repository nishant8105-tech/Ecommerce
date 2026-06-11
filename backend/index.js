require('dotenv').config();
const port = process.env.PORT || 4000;
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { type } = require('os');
const { log, error } = require('console');

// Middleware - BEFORE routes
app.use(express.json())
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
  })

// Models - BEFORE routes
const Product = mongoose.model('Product', {
  id:{
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  imageurl: {
    type: String
  },
  category: {
    type: String,
    required: true
  },
  new_price:{
    type: Number,
    required: true
  },
  old_price:{
    type: Number,
    required: true
  },
  date:{
   type:Date,
   default: Date.now 
  },
  available:{
    type: Boolean,
    default: true
  }
})

// Image Upload Configuration
const storage = multer.diskStorage({
  destination: "./upload/images",
  filename:(req,file,cb)=>{
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
  }
})

const upload = multer({storage:storage})

// Routes - BEFORE server listen
app.get('/', (req, res) => {
  res.send('app is working fine');
})

// Image upload endpoint
app.use('/images', express.static('upload/images'))
app.post('/upload', upload.single('product'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: 0,
        message: 'No file uploaded'
      });
    }
    res.json({
      success:1,
      imageurl: `http://localhost:${port}/images/${req.file.filename}`
    })
    console.log('file uploaded successfully');
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
})

// Add products endpoint
app.post('/addproducts', async (req, res) => {
  try {
    let products = await Product.find({});
    let id;
    if (products.length > 0) {
      let last_product_array = products.slice(-1);
      let last_product = last_product_array[0];
      id = last_product.id + 1;
    } else {
      id = 1;
    }
    const product = new Product({
      id: id,
      name: req.body.name,
      imageurl: req.body.imageurl,
      category: req.body.category,
      new_price: req.body.new_price,
      old_price: req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log('Product added successfully');
    res.json({
      success: true,
      name: req.body.name
    })
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
})

// Global error handling middleware - AFTER all routes
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Start Server
app.listen(port, (err) => {
  if(err){
    console.log(err);
  } else {
    console.log(`Server is running on port ${port}`); 
  }
})

//creating API for deleting products
app.post('/removeproducts', async (req,res)=>{
  await Product.findOneAndDelete({id:req.body.id})
  console.log('Product deleted successfully');
  res.json({
    success: true,
    name: req.body.name,
    id: req.body.id
  })
})

//creating API for getting all products
app.get('/allproducts', async (req, res) => {
  try {
    let products = await Product.find({});
    console.log("All products fetched");
    res.send(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
})

//Schema creating for user model

const Users = mongoose.model('users',{
username:{
  type: String,
  required: true,
},
email:{
  type: String,
  required: true,
  unique: true
},
password:{
  type: String,
  required: true
},
Date:{
  type: Date,
  default: Date.now
},
cartData:{
  type:Object,
}
})

//Creating Endpoint for registering the user
app.post('/signup',async(req,res)=>{

  let check = await Users.findOne({email:req.body.email});
  if(check){
    return res.status(400).json({
      success:false,
      error: "existing User found with same email"
    })
  }
  let cart ={}
  for(let i=0;i<300;i++){
    cart[i] =0;
  }
  const user = new Users({
    username: req.body.username,
    email: req.body.email,
    password: req.body.password,  
    cartData: cart,
  });

  await user.save();
  console.log("user registered")

  const data ={
    user:{
      id: user._id
    }
  }
  const token = jwt.sign(data, 'secret_ecom');
  res.json({success:true,token})
})

//creating endpoint for user login

app.post('/login', async(req,res)=>{
  let user = await Users.findOne({email:req.body.email})
  if(user){
    const passCompare = req.body.password === user.password;
    if(passCompare){
      const data = {
        user:{
          id: user._id
        }
      }
      const token = jwt.sign(data,'secret_ecom');
      console.log("user logged in");
      res.json({
        success: true, token
      })
    }
    else{
      res.json({success:false,errors: "Wrong password"})
    }
  }
  else{
    res.json({success:false,errors:"user not found"})
  }
})


//creating Api for new collection data
app.get('/newcollection' ,async (req,res)=>{
  let products = await Product.find({});
  let newcollection = products.slice(1).slice(-8)
  console.log("new collection fetched")
  res.send(newcollection)
})

// Middleware to fetch user from token
const fetchUser = async (req, res, next) => {
  const token = req.header('auth-token');
  if (!token) {
    return res.status(401).send({ errors: "Please authenticate using valid token" });
  }
  try {
    const data = jwt.verify(token, 'secret_ecom');
    req.user = data.user;
    next();
  } catch (error) {
    res.status(401).send({ errors: "Please authenticate using valid token" });
  }
}

// Creating endpoint for adding products in cartdata
app.post('/addtocart', fetchUser, async (req, res) => {
  console.log("added", req.body.itemId);
  try {
    let userData = await Users.findOne({_id: req.user.id});
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    let cartData = userData.cartData || userData.CartData;
    if (!cartData) {
      cartData = {};
      for (let i = 0; i < 300; i++) {
        cartData[i] = 0;
      }
    }
    cartData[req.body.itemId] = (cartData[req.body.itemId] || 0) + 1;
    await Users.findOneAndUpdate({_id: req.user.id}, {cartData: cartData});
    res.json({success: true, message: "Added to Cart"});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
})

// Creating endpoint for removing products from cartdata
app.post('/removefromcart', fetchUser, async (req, res) => {
  console.log("removed", req.body.itemId);
  try {
    let userData = await Users.findOne({_id: req.user.id});
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    let cartData = userData.cartData || userData.CartData;
    if (!cartData) {
      cartData = {};
      for (let i = 0; i < 300; i++) {
        cartData[i] = 0;
      }
    }
    if (cartData[req.body.itemId] > 0) {
      cartData[req.body.itemId] -= 1;
    }
    await Users.findOneAndUpdate({_id: req.user.id}, {cartData: cartData});
    res.json({success: true, message: "Removed from Cart"});
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
})

// Creating endpoint to get cartdata
app.post('/getcart', fetchUser, async (req, res) => {
  console.log("getCart");
  try {
    let userData = await Users.findOne({_id: req.user.id});
    if (userData) {
      let cartData = userData.cartData || userData.CartData;
      if (!cartData) {
        cartData = {};
        for (let i = 0; i < 300; i++) {
          cartData[i] = 0;
        }
      }
      res.json(cartData);
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
})
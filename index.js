import express from "express"
import mongoose from "mongoose"
import "dotenv/config"
const app = express()
const port = 3000
app.use(express.json())

import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);



mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });


// schema 

// product 
const productSchema = new mongoose.Schema(
    {
        name: String,
        price: Number,
        quantity: Number,
        category: String,
        supplierId: Number
    }
)


// supplier 
const supplierSchema = new mongoose.Schema(
    {
        name: String,

        email: String,

        phone: Number,

        address: String
    }
)



// models 

// product 

const product = mongoose.model("products" , productSchema )


// create 
app.post("/createpro" ,async (req , res) => {

    const new_pro = await product.create(req.body)
    res.json(new_pro)
})


// get 

app.get("/products" , async (req , res) => {
    const getting_pro = await product.find()
    res.json(getting_pro)
})

// get by id 

app.get ("/product/:id" , async (req , res) => {
    let id = req.params.id 
    const getting_id = await product.findById(id)
    res.json(getting_id)
})

// put 

app.put("/updatepro/:id" , async (req , res) => {
    let id = req.params.id
    const update_pro = await product.findByIdAndUpdate(id , req.body)
    res.json(update_pro)
})

//  delete

app.delete ("/deletepro/:id" , async (req , res)=> {
    let id = req.params.id 
    const delete_pro = await product.findByIdAndDelete(id)
    res.send("deleted")
})


// supplier 


const supply = mongoose.model("suppliers" , supplierSchema )


// create 
app.post("/createsup" , async (req , res) => {

    const new_supl = await supply.create(req.body)
    res.json(new_supl)
})



// get 
app.get ("/Supplier" , async ( req , res) => {
    const getting_sup = await supply.find()
    res.json(getting_sup)
})


// get by id 
app.get ("/supplier/:id" , async ( req , res) => {

    let id = req.params.id
    const getting_id = await supply.findById(id)
    res.json(getting_id)
})

// put 

app.put("/updatesup/:id" , async (req , res) => {
    let id = req.params.id
    const update_sup = await supply.findByIdAndUpdate(id , req.body)
    res.json(update_sup)
})

// delete 
app.delete ("/deletesup/:id" , async (req , res)=> {
    let id = req.params.id 
    const delete_sup = await supply.findByIdAndDelete(id)
    res.send("deleted")
})




app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
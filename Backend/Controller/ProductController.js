

// Add
// const { error } = require('node:console')
const product = require('../Model/ProductModel')


const Createproduct = async (req, res) => {

    const { name,price  } = req.body
    try {

        const newdata = await new product({
           name,
           price 
            
        })

        await newdata.save()



        res.status(200).json({ success: true, msg: "created successfully", data: newdata })
    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}



// Get
const getproduct = async (req, res) => {
    try {
        const product = await cart.find().sort({ createdAt: -1 })
      

        res.status(200).json({ success: true, msg: "all product", data: product})
    } catch (error) {
        res.status(500).json({ msg: "server error " })
    }
}



// Update
const updateproduct = async (req, res) => {
    try {
        const { id } = req.params
        const updateproduct = await product.findByIdAndUpdate(id, req.body, { new: true })
        if (!updateproduct) {
            res.status(404).json({ msg: "product not found" })
        }
        res.status(200).json({ success: true, msg: "post updated succesfully", updatedata: updateproduct })
       
    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}



// Delete
const Deleteproduct = async (req, res) => {
    try {
        const { id } = req.params
        const deleteproduct = await product.findByIdAndDelete(id)
        if (!deleteproduct) {
            res.status(404).json({ msg: "product not found" })
        }
        res.status(200).json({ success: true, msg: "deleted succesfully" })

    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}


module.exports = { Createproduct, getproduct, updateproduct, Deleteproduct}
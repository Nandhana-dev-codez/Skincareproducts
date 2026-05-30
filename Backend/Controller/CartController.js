

// Add
const { log } = require('node:console')
const Cart = require('../Model/cartModel')


const Createcart = async (req, res) => {

    const { name,price, quantity  } = req.body
    try {

        const newdata = await new Cart({
           name,
           price,
           quantity 
            
        })

        await newdata.save()



        res.status(200).json({ success: true, msg: "created successfully", data: newdata })
    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}


// Get
const getcart = async (req, res) => {
    try {
        const cartitems = await cart.find().sort({ createdAt: -1 })
      

        res.status(200).json({ success: true, msg: "all cart", data: cartitems })
        
        
    } catch (error) {
        
       console.log(error);
       
        
        res.status(500).json({ msg: "server error " })
        
    }
}


// update
const updatecart = async (req, res) => {
    try {
        const { id } = req.params
        const updatecart = await Cart.findByIdAndUpdate(id, req.body, { new: true })
        if (!updatecart) {
            res.status(404).json({ msg: "cart is empty" })

        }
        res.status(200).json({ success: true, msg: " updated succesfully", updateddata: updatecart })
    } catch (error) {
          console.log(error);
          
       
        
        res.status(500).json({ msg: "server error" })
    }
}
// Delete
const Deletecart = async (req, res) => {
    try {
        const { id } = req.params
        const deletecart = await Cart.findByIdAndDelete(id, req.body,{new:true})
        if (!deletecart) {
            res.status(404).json({ msg: "cart is empty " })
        }
        res.status(200).json({ success: true, msg: "deleted succesfully" })

    } catch (error) {
        console.log(error);
        
        res.status(500).json({ msg: "server error" })
    }
}



module.exports = { Createcart, getcart, updatecart, Deletecart };









// const { error } = require('node:console')
const Wishlist = require('../Model/WishlistModel')


const Createwishlist = async (req, res) => {

    const { name,price  } = req.body
    try {

        const newdata = await new Wishlist({
           name,
           price 
            
        })

        await newdata.save()



        res.status(200).json({ success: true, msg: "wishlist added", data: newdata })
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ msg: "server error" })
    }
}



// Get
const getwishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.find().sort({ createdAt: -1 })
      

        res.status(200).json({ success: true, msg: "all wishlist", data: wishlist })
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ msg: "server error " })
    }
}



// Update
const updatewishlist = async (req, res) => {
    try {
        const { id } = req.params
        const updatewishlist = await Wishlist.findByIdAndUpdate(id, req.body, { new: true })
        if (!updatewishlist) {
            res.status(404).json({ msg: "wishlist not found" })
        }
        res.status(200).json({ success: true, msg: "wishlist updated succesfully", updatedata: updatewishlist })
       
    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}



// Delete
const Deletewishlist = async (req, res) => {
    try {
        const { id } = req.params
        const deletewishlist = await Wishlist.findByIdAndDelete(id)
        if (!deletewishlist) {
            res.status(404).json({ msg: "product not found" })
        }
        res.status(200).json({ success: true, msg: "deleted succesfully" })

    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}


module.exports = { Createwishlist, getwishlist, updatewishlist, Deletewishlist}
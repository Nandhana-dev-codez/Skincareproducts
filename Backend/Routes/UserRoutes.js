const express = require('express')

const Router=express.Router()

const  usercontroller =  require('../Controller/UserController')

 Router.post('/reg',usercontroller.registeruser)
Router.put('/login',usercontroller.Loginuser)

module.exports=Router













// const express = require("express");
// const router = express.Router();

// router.post("/reg", (req, res) => {
//     res.send("User Registered");
// });

// module.exports = router;
const userModel = require('../Model/UserModel')
const bcrypt = require('bcrypt')

const saltrounds = 10

const registeruser = async (req, res) => {
 

    
    const { name, email, password, isadmin } = req.body

    try {
        const User= await userModel.findOne({ email })

        if (User) {
            return res.status(400).json({ msg: "User already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, saltrounds)
        const userdata= await  new userModel({
            name,
            email,
            password: hashedPassword ,
            // isadmin             
        })

        await userdata.save()

        res.status(201).json({ msg: "User created successfully",data:userdata })

    } 
    catch (error) {
        res.status(500).json({ msg: "Server error" })
    }
}



    const Loginuser = async (req, res) => {
        const { email, password } = req.body
        try {
            const user = await userModel.findOne({ email })
            if (!user) {
                return res.status(404).json({ msg: "user not registered ,please register" })
            }
            const matchpassword = await bcrypt.compare(password,user.password)

            if (!matchpassword) {
                return res.status(404).json({ msg: "invalid credentials" })

              }

             const token =jwt.sign
             ({id:user.id, name:user.name}) 
              ({expiresIn:'1h'})   

            res.status(200).json({ msg: "loggedIn Successfully" , token:token})
        } catch (error) {
            return res.status(400).json({ msg: "server error" })
        }
    }

module.exports = {registeruser,Loginuser}


// import { BiBorderRadius } from "react-icons/bi"
// import { FaHeart, FaShoppingCart } from "react-icons/fa"


import { FaShoppingCart } from "react-icons/fa"
import { FaHeart } from "react-icons/fa"

function Productcard(items){
    return(

        <div style={{
            border:"1px solid black",
            width:"250px",
            padding:"20px",
            margin:"20px",
            textAlign:"center"
        }}>
            <img
            src="https://s.yimg.com/ny/api/res/1.2/gwZFM3QtzXSkDgzS3uXHKA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI-/https://s.yimg.com/os/creatr-uploaded-images/2023-03/bbdc45d0-c254-11ed-bfe9-cc88229069a4"
            alt=""
                width="200px"
            />
             
             <h3>OLAY</h3>
             <h4>₹.1700</h4>
             <h4>Regenerist M Skin.ico Sculpting Day
                Cream for Plump-Bouncy</h4>
                <h4>50gm</h4>
             
                  

             <div style={{
                display:"flex",
                justifyContent:"center",
                gap:"20px"
             }}>
                <FaShoppingCart/>
                <FaHeart/>
             </div>
  </div>
             
               
    )
}

export default Productcard
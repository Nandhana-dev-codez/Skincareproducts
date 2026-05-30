import { BiBorderRadius } from "react-icons/bi";
import { FaHeart,FaShoppingCart } from "react-icons/fa";
function ProductCard({items}){
    return (
        <div style={StyleSheet.card}>
            <img
            src={items.image}
            alt={items.name}
            style={styles.image}
            />
            <h2>{items.name}</h2>
            <h3>{items.price</h3>
            <p>Regenerist M Skin.ico Sculpting Day
                Cream for Plump-Bouncy </p>
             <h4>50gm</h4>
             <div>
                <button style={styles.iconBtn}>
                    <FaShoppingCart/>
                </button>
                <button style={styles.iconBtn}>
                    <FaHeart/>
                </button>
             </div>
        </div>
    )
}
const styles={
    card:{
        width:"280px",
        border:"1px solid #ddd",
        borderRadius:"12px",
        padding:"20px",
        margin:"20px",
        textAlign:"center",
        boxshadow:"0 4px 10px rgba(0,0,0,0.1)"

},
image:{
    width:"180px",
    height:"180px",
    objectFit:"contain"
},
iconBtn:{
    margin:"10px",
    padding:"10px",
    border:"none",
    borderRadius:"50%",
    cursor:"pointer",
    fontsize:"18px"
}
}
export default ProductCard
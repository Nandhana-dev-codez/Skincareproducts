import React from 'react'
import Navbar from "./Components/Navbar"
import Productcard from './Components/ProductCard'

function App(){
  const products=[
  {
    id:1,
    name:"Neutrogena",
    price: 1049,
    image:"https://media1.popsugar-assets.com/files/thumbor/ukQw7zlPwFVr8AmURZU2yBdSjGc/fit-in/1024x1024/filters:format_auto-!!-:strip_icc-!!-/2019/02/26/954/n/1922153/45ccb33ba85deda3_netimgcCfthR/i/Neutrogena-Hydro-Boost-Hyaluronic-Acid-Hydrating-Water-Face-Gel.jpg"
  },
  {
    id:2,
    name:"Cetaphil",
    price: 418,
    image:"https://tse2.mm.bing.net/th/id/OIP.EXAcbOhFFnb-43bzXsTmhAHaHa?cb=thfc1falcon&rs=1&pid=ImgDetMain&o=7&rm=3"
     
  },
  {
    id:3,
    name:"Ordinary",
    price: 950,
    image:"https://m.media-amazon.com/images/I/61HOnA682xL.jpg"
  }
]
  return (
    <div>
     <Navbar/>
     {/* <Productcard/>  */}
     <div style={{
      display:"flex",
      flexWrap:"wrap",
      justifyContent:"center"
     }}>
      {
        products.map((items)=>(
          <Productcard key={items.id} items={items}/>
        ))
      }
    </div>
    </div>
  )
}

export default App

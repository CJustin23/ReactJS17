import {useState} from 'react'
type Products={
    id:number,
    name:string,
    price:number,
    quantity:number,
}
export default function Ex2() {
    const [products,setProducts]=useState<Products>(
        {
            id:1,
            name:"Iphone 14 Pro Max",
            price:30000000,
            quantity:1
        },

);
  return (
    <div>
      <h1>Thông tin sản phẩm</h1>
      <p>Id:{products.id}</p>
      <h5>{products.name}</h5>
      <p>Price: {products.price}</p>
      <p>Quantity: {products.quantity}</p>
    </div>
  )
}
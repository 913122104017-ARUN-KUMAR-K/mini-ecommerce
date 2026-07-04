import React, {useEffect,useState} from "react";
import API from "../api/api.js";

export default function Searchlist({search,category}){

const [products,setProducts] = useState([]);
const [favourites,setFavourites] = useState([]);

useEffect(()=>{
getProducts();
getFavourites();
},[search,category]);

const getProducts = async ()=>{

let res;

if(search){
res = await API.get(`/products/search?keyword=${search}`);
}
else if(category){
res = await API.get(`/products/category?cat=${category}`);
}
else{
res = await API.get(`/products`);
}

setProducts(res.data.products);
};

const getFavourites = async ()=>{
const res = await API.get("/favourite");
setFavourites(res.data.products.map(p=>p._id));
};

const toggleFavourite = async(productId)=>{

await API.post("/favourite",{productId});

if(favourites.includes(productId)){
setFavourites(favourites.filter(id=>id!==productId));
}
else{
setFavourites([...favourites,productId]);
}

};

return(

<div>

{products.map((p)=>{

const isFav = favourites.includes(p._id);

return(

<div key={p._id}>

<h3>{p.Name}</h3>

<button
onClick={()=>toggleFavourite(p._id)}
style={{
fontSize:"25px",
border:"none",
background:"none",
cursor:"pointer",
color:isFav?"red":"gray"
}}
>
♥
</button>

</div>

);

})}

</div>

);
}
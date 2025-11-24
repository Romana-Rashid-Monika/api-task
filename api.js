//load products
const loadProducts=()=>{
    fetch("/products.json")
    .then((res)=>res.json())
    .then((data)=>displayProducts(data));
}
const displayProducts=(data)=>{
    const products=document.getElementById("products-container")
    for(const i of data)
    {
        console.log(i);
        const div=document.createElement("div")
        div.innerHTML=`


<div class="flex">
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure class="px-10 pt-10">
    <img
      src=${i.image}
      alt="Movie" />
  </figure>
  <div class="card-body items-center text-center">
    <h2 class="card-title">${i.name}</h2>
    <p class="font-bold">Size:${i.size}</p>
    <p class="font-bold">Quality:${i.quality}</p>
    <p class="font-bold">Guarentee:${i.guarentee}</p>
    <p class="font-bold">warrenty:${i.warrenty}</p>
    <p class="font-bold">Color:${i.color}</p>
    <p class="font-bold">Price:${i.price}</p>
    <p class="font-bold">Rating:${i.rating}</p>
    <div class="card-actions">
      <button class="flex items-center btn btn-primary px-28 py-3 text-white">Order Now</button>
    </div>
   </div>
  </div>

`
        products.appendChild(div);

    }
}


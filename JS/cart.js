let addItemToStorage = localStorage.getItem('ProductAddToCart')
?JSON.parse(localStorage.getItem('ProductAddToCart')) : []
let lovedItemToStorage = localStorage.getItem('Productloved')
?JSON.parse(localStorage.getItem('Productloved')) : []
console.log(lovedItemToStorage)
let cart = document.querySelector('.cart')
let cartList = document.querySelector('.cart div')
let productsinCart = document.querySelector('.productsinCart')
let badge = document.querySelector('.badge')
let total = 0
let printProductInCart = (products)=>{
    if(products.length === 0){
        productsinCart.innerHTML = `<p class='text-center text-primary fs-4'>No Item in Cart</p>`
        return
    }
    let showProduct = products.map((item)=>{
        return`
            <div class="col-md-6 col-sm-12">
                <div class="card mb-3 border-primary" >
                    <div class="row g-0 p-3">
                        <div class="col-md-4">
                            <img src="${item.imageURL}" class="img-fluid rounded-start h-100" alt=${item.title}>
                        </div>
                        <div class="col-md-8">
                            <div class="card-body" mt-3 pb-0" style="line-height: 13px;">
                                <p class="fs-5"><span class="fw-bold">Price : </span>${item.title}</p>
                                <p class="fs-5"><span class="fw-bold">Category : </span>${item.category}</p>
                                <p class="fs-5"><span class="fw-bold">Color : </span>${item.color}</p>
                                <p class="fs-5"><span class="fw-bold">Price : </span>${item.salePrice} EGP</p>
                                <div class='mb-3 mt-1 ms-3 fs-4'>
                                    <i class="fa-solid fa-plus text-success me-2" onclick="increaseQuantity(${item.id})" style="cursor: pointer;"></i>
                                    <span class="me-2 text-primary">${item.quantity}</span>
                                    <i class="fa-solid fa-minus text-danger"  onclick="decreaseQuantity(${item.id})" style="cursor: pointer;"></i>

                                </div>                                
                                <button class="btn bg-danger text-white fw-bold" onClick="RemoveFromCart(${item.id})">Remove From Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
         
   
    })
    productsinCart.innerHTML = showProduct.join('')

    //To calculte the total prices   
    total = addItemToStorage.reduce((acc, item) => acc + (item.salePrice * item.quantity), 0)
     productsinCart.innerHTML += `
      <li class =' border-3 text-center fs-3 pt-3' style='list-style:none'>
         <span class='text-primary fw-bolder ms-3 mt-3 '>Total:</span> ${total} EGP
      </li>
    `
}
printProductInCart(addItemToStorage)

let increaseQuantity = (id)=>{
    let exitItem  = addItemToStorage.find((m)=>m.id === id)
    if(exitItem.quantity){
        exitItem.quantity +=1
        localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
        printProductInCart(addItemToStorage)
    }
}

let decreaseQuantity = (id)=>{
    let exitItem = addItemToStorage.find((m=>m.id === id))
    if(!exitItem) return
    if(exitItem.quantity >1){
        exitItem.quantity -=1
        localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
        printProductInCart(addItemToStorage)
    }
    else if(exitItem.quantity === 1){
        RemoveFromCart(id)
    }
}

let RemoveFromCart = (id)=>{
    addItemToStorage = addItemToStorage.filter((m)=>m.id !== id)
    localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
    printProductInCart(addItemToStorage)
}
// /////////////////////////////////////////////////////////////////////
// Loved Items

let LovedItemInCart = document.querySelector('.LovedItemInCart')

let printLovedProduct = (loveProduct)=>{
    if(loveProduct.length === 0){
        LovedItemInCart.innerHTML = `<p class='text-center text-primary fs-4'>No Item in Cart</p>`
        return
    }
    let showLovedProduct = loveProduct.map((m)=>{
        return`
            <div class="p-3 col-lg-3 col-md-6 col-sm-12 mt-0">
                <div class="card p-3">
                    <img src="${m.imageURL}" class="card-img-top img-fluid w-100" alt="${m.title}" style="height: 250px;">
                    <div class="card-body mt-3 pb-0" style="line-height: 13px;">
                        <p class="fs-6"><span class="fw-bold">Price : </span>${m.title}</p>
                        <p class="fs-6"><span class="fw-bold">Category : </span>${m.category}</p>
                        <p class="fs-6"><span class="fw-bold">Color : </span>${m.color}</p>
                        <p class="fs-6"><span class="fw-bold">Price : </span><del>${m.price} EGP </del> <span class="ms-2 fw-bold text-primary">${m.salePrice} EGP</span></p>
                    </div>
                    <div class="card-body d-flex flex-row justify-content-between">
                        <a class="card-text fs-2 heart" style="cursor: pointer;" onClick="removeFromFavorites(${m.id});">
                            <i class="fa-solid fa-heart" style="color:red"></i>
                        </a>
                    </div>
                </div>
            </div>
    `
    })
    LovedItemInCart.innerHTML = showLovedProduct.join('')
}
printLovedProduct(lovedItemToStorage)

function removeFromFavorites(id) {
  lovedItemToStorage = lovedItemToStorage.filter((item) => item.id !== id);
  localStorage.setItem("Productloved", JSON.stringify(lovedItemToStorage));
  printLovedProduct(lovedItemToStorage);
  printProductInCart()
}
// /////////////////////////////////////////////////////

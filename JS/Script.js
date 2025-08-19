let productsItem = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "img/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "img/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "img/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "img/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "img/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "img/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "img/Earbuds3.jpg" },
    { id: 8, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "img/Over Ear1.jpg" },
    { id: 9, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "img/smartwatch1.jpg" },
    { id: 10, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "img/smartwatch2.jpg" },
    { id: 11, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "img/smartwatch3.jpg" },
    { id: 12, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "img/phone1.jpg" },
    { id: 13, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "img/phone2.jpg" },
    { id: 14, title: "Oppo Reno 8T", category: "phone", Gold: "gray", price: "12793", salePrice: "12.445", imageURL: "img/phone3.jpg" },
    { id: 15, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "img/phone4.jpg" },
    { id: 16, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "img/phone5.jpg" },
    { id: 17, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "img/phone6.jpg" },
    { id: 18, title: "Galaxy Z Fold5", category: "phone", color: "	Light blue", price: "73930", salePrice: "66000", imageURL: "img/phone7.jpg" },
    { id: 19, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "img/Earbuds4.jpg" },
  ]

  let addItemToStorage = localStorage.getItem('ProductAddToCart')
?JSON.parse(localStorage.getItem('ProductAddToCart')) : []

let lovedItemToStorage = localStorage.getItem("Productloved")
  ? JSON.parse(localStorage.getItem("Productloved"))
  : [];

    let products = document.querySelector('.products')

  let drawProducts = ()=>{
    let allProducts = productsItem.map((m)=>{
      let isInCart = addItemToStorage.some((cartItem) => cartItem.id === m.id);
      let isLoved = lovedItemToStorage.some((lovedItem) => lovedItem.id === m.id);
    return`
      <div class="cardContainer col-lg-4 col-md-6 col-sm-12">
        <div class="card p-3">
          <img src="${m.imageURL}" class="card-img-top img-fluid w-100" alt="${m.title}" style="height: 250px;">
          <div class="card-body mt-3 pb-0" style="line-height: 13px;">
            <p class="fs-5"><span class="fw-bold">Price : </span>${m.title}</p>
            <p class="fs-5"><span class="fw-bold">Category : </span>${m.category}</p>
            <p class="fs-5"><span class="fw-bold">Color : </span>${m.color}</p>
            <p class="fs-5"><span class="fw-bold">Price : </span><del>${m.price} EGP </del> <span class="ms-2 fw-bold text-primary">${m.salePrice} EGP</span></p>
          </div>
          <div class="card-body d-flex flex-row justify-content-between">
            <button class="btn bg-primary text-white fw-bold" onClick="AddToCart(${m.id})" style="display:${isInCart?'none' : 'inline-block'}">Add To Cart</button>
            <button class="btn bg-danger text-white fw-bold" onClick="removeItemFromCart(${m.id})" style="display:${isInCart?'inline-block' : 'none'}">Remove From Cart</button>
            <a class="card-text fs-2 heart" style="cursor: pointer;" data-id="${m.id}" onClick="toggleLove(${m.id});">
                <i class="fa-solid fa-heart" style="color: ${isLoved ? 'red' : '#0D6EFD'};"></i>
              </a>
            </div>
        </div>
      </div>
    `
   })
    products.innerHTML = allProducts.join('')
  }
drawProducts()
// //////////////////////////////////////////////////////////////////////////////////////
// Add to cart

let AddToCart = (id)=>{
  let choosenItem = productsItem.find((m)=>m.id === id)
  let exitItem = addItemToStorage.find((m)=>m.id === id)
  if (!choosenItem) return;
  if(exitItem){
    exitItem.quantity += 1
  }
  else{
    let newItem = { ...choosenItem, quantity: 1 };
    addItemToStorage.push(newItem);
  }
  
  localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
  updateCartUI()
  drawProducts()
  // console.log('choosenItem', choosenItem)
  // console.log('exitItem', exitItem)
  if (search.value.trim() !== "") {
    searchData(search.value);
  } else {
    drawProducts();
  }
}

// //////////////////////////////////////////////////////////////////////////////////////
// showing items on cart

let badge = document.querySelector('.badge')

let cartsProducts = document.querySelector('.cartsProducts div')
    let total = 0

let updateCartUI = ()=>{
  cartsProducts.innerHTML = ''
  // if there item in cart then show text no item in cart, and ig there show the item
  if(addItemToStorage.length === 0){
    cartsProducts.innerHTML += `<p class='text-center text-primary fs-4'>No Item in Cart</p>`
  }
  
    addItemToStorage.forEach((item)=>{
    cartsProducts.innerHTML += `
      <li class='p-3'>
        <div class="d-flex flex-row justify-content-between align-items-center">
          <div class="row w-100">
            <p class="col-md-7 mb-0">${item.title}</p>
            <div class="col-md-5 d-flex align-items-center justify-content-end">
              <i class="fa-solid fa-plus text-success me-2" onclick="increaseQuantity(${item.id})" style="cursor: pointer;"></i>
              <span class="me-2 text-primary">${item.quantity}</span>
              <i class="fa-solid fa-minus text-danger"  onclick="decreaseQuantity(${item.id})" style="cursor: pointer;"></i>
            </div>
          </div>
        </div>
      </li>
    `
    total = addItemToStorage.reduce((acc, item) => acc + (item.salePrice * item.quantity), 0)
     })
    //To calculte the total prices   
    cartsProducts.innerHTML += `
      <li class = ' border-3 border-primary border-top pt-3'>
         <span class=' fw-bolder ms-3 mt-3 '>Total:</span> ${total} EGP
      </li>
    `
    
     
  badge.textContent = addItemToStorage.reduce((acc,item)=>acc+item.quantity, 0)
  //To show nuber of products but not items
  // badge.textContent = addItemToStorage.length >0 ?  addItemToStorage.length : '0' 
}
updateCartUI();

let increaseQuantity = (id)=>{
  let exitItem = addItemToStorage.find((m)=> m.id === id)
  if(exitItem){
    exitItem.quantity +=1
    localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
    updateCartUI();
  }
}
let decreaseQuantity = (id)=>{
  let delItem = addItemToStorage.find((m)=>m.id === id)
   if (!delItem) return;
  if(delItem.quantity > 1){
    delItem.quantity -=1
    localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
  }
  else if(delItem.quantity === 1){
    removeItemFromCart(id)
  }
  updateCartUI()
}
let removeItemFromCart = (id)=>{
  addItemToStorage = addItemToStorage.filter((m) => m.id !== id)
  localStorage.setItem('ProductAddToCart', JSON.stringify(addItemToStorage))
  updateCartUI()
  drawProducts()
  if (search.value.trim() !== "") {
    searchData(search.value);
  } else {
    drawProducts();
  }
}

// //////////////////////////////////////////////////////////////////////////////////////
// lovedItem
let heartIcon = document.querySelector('.heartIcon')

let updateHeartIcon = (id) =>{
  var heartIcon = document.querySelector(`.heart[data-id="${id}"] i`);
  var isLoved = lovedItemToStorage.some((item) => item.id === id);
  if (heartIcon) {
    heartIcon.style.color = isLoved ? "red" : "#0D6EFD";  
  }
}

let addTolove =(id) =>{
  let lovedItem = productsItem.find((item) => item.id === id);
  if (!lovedItemToStorage.some(item => item.id === id)) {
    lovedItemToStorage.push(lovedItem);
    localStorage.setItem("Productloved", JSON.stringify(lovedItemToStorage));
    
  }
  updateHeartIcon(id); 
}
// console.log(lovedItemToStorage)

let removeFromLove = (id)=> {
  lovedItemToStorage = lovedItemToStorage.filter((item) => item.id !== id);
  localStorage.setItem("Productloved", JSON.stringify(lovedItemToStorage));
  updateHeartIcon(id); 
}

let toggleLove = (id)=> {
  var isLoved = lovedItemToStorage.some((item) => item.id === id);
  isLoved ? removeFromLove(id) : addTolove(id);  
}

// /////////////////////////////////////////////////////////////////////////////////////////////
//Search Part
let search = document.getElementById('search')
let searchOption = document.getElementById('searchOption')
let modeSearch = 'Title'
searchOption.addEventListener('change', function(){
  let selectedValue = this.value
  if(selectedValue === 'searchByTitle'){
    modeSearch = 'Title'
    console.log(searchOption.value)
  }
  else if(selectedValue === 'searchByCategory'){
    modeSearch = 'Category'
    console.log(searchOption.value)
  }
  else{
    search.style.cursor = not-allowed; 
  }
  search.placeholder = `search By ${modeSearch}`
  search.focus();
  drawProducts()
})

let searchData = (value)=>{
  let filteredProducts = productsItem.filter((item)=>{
    if(modeSearch === 'Title'){
      return item.title.toLowerCase().includes(value.toLowerCase())
    }
    else if(modeSearch === 'Category'){
        return item.category.toLowerCase().includes(value.toLowerCase())
    }
   
  })
  if(filteredProducts.length === 0){
    products.innerHTML = `<p class='text-center text-primary fs-1'>No matching Product 😔</p>`
  }
  else{
  let searchProduct = filteredProducts.map((m)=>{
    let isInCart = addItemToStorage.some((cartItem) => cartItem.id === m.id);
      let isLoved = lovedItemToStorage.some((lovedItem) => lovedItem.id === m.id);
      return`
      <div class="cardContainer col-lg-4 col-md-6 col-sm-12">
        <div class="card p-3">
          <img src="${m.imageURL}" class="card-img-top img-fluid w-100" alt="${m.title}" style="height: 250px;">
          <div class="card-body mt-3 pb-0" style="line-height: 13px;">
            <p class="fs-5"><span class="fw-bold">Price : </span>${m.title}</p>
            <p class="fs-5"><span class="fw-bold">Category : </span>${m.category}</p>
            <p class="fs-5"><span class="fw-bold">Color : </span>${m.color}</p>
            <p class="fs-5"><span class="fw-bold">Price : </span><del>${m.price} EGP </del> <span class="ms-2 fw-bold text-primary">${m.salePrice} EGP</span></p>
          </div>
          <div class="card-body d-flex flex-row justify-content-between">
            <button class="btn bg-primary text-white fw-bold" onClick="AddToCart(${m.id})" style="display:${isInCart?'none' : 'inline-block'}">Add To Cart</button>
            <button class="btn bg-danger text-white fw-bold" onClick="removeItemFromCart(${m.id})" style="display:${isInCart?'inline-block' : 'none'}">Remove From Cart</button>
            <a class="card-text fs-2 heart" style="cursor: pointer;" data-id="${m.id}" onClick="toggleLove(${m.id});">
                <i class="fa-solid fa-heart" style="color: ${isLoved ? 'red' : '#0D6EFD'};"></i>
              </a>
            </div>
        </div>
      </div>
    `
  })
  products.innerHTML = searchProduct.join('')
}
}
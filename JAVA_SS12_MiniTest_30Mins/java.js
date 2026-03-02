let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phụ kiện", inStock: true },
{ id: "P03", name: "Ban phm cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];


const sortFilterProduct = (arrayProduct)=>{
    let arrayFilter=arrayProduct.filter((el)=>{
        return el.inStock==true
    })
    let resultSort=arrayFilter.toSorted((el1,el2)=>{
        return el2.price-el1.price
    })
    let displayArray=resultSort.map((el)=>{
        return `${el.id} - ${el.name} - ${el.price}$ - category:${el.category} - instock: ${el.inStock}`
    })
    console.log(displayArray);
    
}
console.log("Yeu cau 1:");
sortFilterProduct(products)



const findCategory = (arrayProduct) => {
    let findGearPc = arrayProduct.filter((el) => el.category === "Phụ kiện")

    let showCategoryFiltered = findGearPc.map((el) => {return `${el.name}`})

    if (findGearPc.length === 0) {
        console.log("khong tim thay san pham phu kien nao")
    } 
    console.log(showCategoryFiltered);
}
console.log("Yeu cau 2:");
findCategory(products);



const totalPrice=(arrayPorduct)=>{
    let filterArray=arrayPorduct.filter((el)=>{
        return el.inStock==true
    })
    let total=filterArray.reduce((acc,cur)=>{
        return acc+cur.price
    },0)
    console.log(`Tổng giá trị bằng tiền của các mặt hàng còn trong kho: ${total}`);
    
}
console.log("Yeu cau 3:");
totalPrice(products)

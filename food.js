const foods = [
{
name:"Cheese Burger",
category:"burger",
price:"₹199",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},
{
name:"Pepperoni Pizza",
category:"pizza",
price:"₹299",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591"
},
{
name:"Chocolate Cake",
category:"dessert",
price:"₹149",
image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587"
},
{
name:"Double Burger",
category:"burger",
price:"₹249",
image:"https://images.unsplash.com/photo-1550547660-d9450f859349"
}
];

const container = document.getElementById("foodContainer");
const search = document.getElementById("search");

function displayFood(items){
    container.innerHTML = "";

    items.forEach(food=>{
        container.innerHTML += `
        <div class="card">
            <img src="${food.image}" alt="">
            <div class="card-content">
                <h3>${food.name}</h3>
                <p>${food.category}</p>
                <div class="price">${food.price}</div>
            </div>
        </div>
        `;
    });
}

displayFood(foods);

document.querySelectorAll(".filter-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{

        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        const category = btn.dataset.category;

        if(category === "all"){
            displayFood(foods);
        }else{
            displayFood(
                foods.filter(food=>food.category===category)
            );
        }
    });
});

search.addEventListener("keyup",()=>{
    const value = search.value.toLowerCase();

    displayFood(
        foods.filter(food=>
            food.name.toLowerCase().includes(value)
        )
    );
});

document.getElementById("themeBtn").addEventListener("click",()=>{
    document.body.classList.toggle("dark");
});
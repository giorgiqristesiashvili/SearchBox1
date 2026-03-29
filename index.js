const search = () => {
    const searchBox = document.getElementById("search-item").value.toUpperCase();
    const storyItem = document.querySelector(".product-list");
    const products = document.querySelectorAll(".product");
    const h2Name = storyItem.getElementsByTagName("h2");

    for(let i = 0; i < h2Name.length; i++){
        let match = products[i].getElementsByTagName("h2")[0]

        if(match){
            let textValue = match.textContent || match.innerHTML
            if(textValue.toUpperCase().indexOf(searchBox) > -1){
                products[i].style.display = ""
            }else{
                products[i].style.display = "none"
            }
        }
    }
};


const productColor = document.querySelectorAll(".product");
const toggles = document.querySelectorAll(".switch");

toggles.forEach((toggle, index) => {
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        productColor[index].classList.toggle("black")
    });
});

productColor.forEach(product => {
    product.addEventListener("click", function(e){
        if(e.target.tagName === "BUTTON") {
            product.remove();
        }
    })
})
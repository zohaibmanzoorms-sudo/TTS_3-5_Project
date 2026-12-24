document.querySelector(".searchButton").addEventListener("click",function(){
    document.querySelector(".searchInput").value

})

hotels =  document.querySelector(".mainContainer")
console.log(hotels)





function darkMode(){
    document.querySelector(".mainContainer").style.backgroundColor = "black";
        document.querySelector(".mainContainer").style.color = "white";


    }
function lightMode(){
    document.querySelector(".mainContainer").style.backgroundColor = "white";
        document.querySelector(".mainContainer").style.color = "black";
}
document.querySelector(".searchButton").addEventListener("click", function () {
    let search = document.querySelector(".searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".mainContainer > div");

    for (let card of cards) {
        if (card.innerText.toLowerCase().includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }
});
fetch("https://dummyjson.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    var container=document.getElementById("container");

    var cards="";

    for(var i=0;i<data.products.length;i++){

        cards+=`

        <div class="card">

            <img src="${data.products[i].images[0]}" alt="">

            <h3>${data.products[i].title}</h3>

            <p>${data.products[i].description.slice(0,80)}...</p>

            <h4>$${data.products[i].price}</h4>

            <button>Add to Bag ♡</button>

        </div>

        `;

    }

    container.innerHTML=cards;

});
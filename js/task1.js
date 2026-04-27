let container = document.createElement("div");
container.id = "container";
document.body.appendChild(container);

async function fetchImages() {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    data.forEach(item => {

        let card = document.createElement("div");
        let img = document.createElement("img");
        img.src = item.image;

        let title = document.createElement("p");
        title.innerText =  item.title;

        let amount = document.createElement("h3")
        amount.innerText ="$"+ item.price;

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(amount)

        container.appendChild(card);
    });
}

fetchImages();
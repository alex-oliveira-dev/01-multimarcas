// Lista de carros (poderia vir de uma API futuramente)
const carros = [
    {
        nome: "Honda Civic",
        ano: 2020,
        preco: 95000,
        imagem: "./src/carros/civic.jpeg",
        km: 15000
    },
    {
        nome: "Toyota Corolla",
        ano: 2019,
        preco: 89000,
        imagem: "./src/carros/corola.jpeg",
        km: 15000
    },
    {
        nome: "Chevrolet Onix",
        ano: 2021,
        preco: 65000,
        imagem: "./src/carros/onix.jpeg",
        km: 15000
    },
    {
        nome: "Honda Civic",
        ano: 2020,
        preco: 95000,
        imagem: "./src/carros/civic.jpeg",
        km: 15000
    },
    {
        nome: "Toyota Corolla",
        ano: 2019,
        preco: 89000,
        imagem: "./src/carros/corola.jpeg",
        km: 15000
    },
    {
        nome: "Chevrolet Onix",
        ano: 2021,
        preco: 65000,
        imagem: "./src/carros/onix.jpeg",
        km: 15000
    },
    {
        nome: "Honda Civic",
        ano: 2020,
        preco: 95000,
        imagem: "./src/carros/civic.jpeg",
        km: 15000
    },
    {
        nome: "Toyota Corolla",
        ano: 2019,
        preco: 89000,
        imagem: "./src/carros/corola.jpeg",
        km: 15000
    },
    {
        nome: "Chevrolet Onix",
        ano: 2021,
        preco: 65000,
        imagem: "./src/carros/onix.jpeg",
        km: 15000
    }
];

// Renderiza os carros na tela
const carList = document.getElementById("car-list");

carros.forEach(carro => {
    const card = document.createElement("div");
    card.classList.add("car-card");

    card.innerHTML = `
        <div class="car-card border rounded-3xl shadow-lg m-5 p-5 gap-5 ">
            <img src="${carro.imagem}" alt="${carro.nome}" class="car-image w-full h-full gap-5 md:h-60 !md:w-92"/>
                
            <div class="car-info text-center w-full flex-wrap m-5 p-2" onclick=mostrarInfromacoes("${carro.nome}", "${carro.ano}", "${carro.preco}")>
                
                <div class="flex">    
                    <h1 class="text-2xl m-2 justify-left">${carro.nome}</h1>
                </div>

                <div class="info-right mb-3 pb-3 w-full md:w- flex justify-evenly">
                    <div>
                        <p class="m-5 p-5 md:p-0 text-xl ">Ano: ${carro.ano}</p>
                    </div>  
                    <div>  
                        <p class="m-5 p-5 text-xl ">R$ ${carro.preco.toLocaleString("pt-BR")}</p>
                    </div>
                    <div>
                        <p class="m-5 p-5 text-xl ">KM ${carro.km.toLocaleString("pt-BR")} </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    carList.appendChild(card);
});

var productNameInput = document.getElementById("productName");
var ProductPriceInput = document.getElementById("ProductPrice");
var ProductCatogeryInput = document.getElementById('ProductCatogery');
var producDescriptionInput = document.getElementById('producDescription');
var ProductImageInput = document.getElementById('ProductImage');
var productSearchInput = document.getElementById("searchInput");
var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate");
var productList = [];
var currentIndex
console.log(JSON.parse(localStorage.getItem("productContainer")));

if (localStorage.getItem("productContainer") != null) {
    productList = (JSON.parse(localStorage.getItem("productContainer")));
    disblayProduct();
}
function addProduct() {
    if (validateName()) {
        var product = {
            name: productNameInput.value.trim(),
            price: ProductPriceInput.value,
            catogery: ProductCatogeryInput.value.trim(),
            description: producDescriptionInput.value.trim(),
            image: ProductImageInput.files[0] ? `images/${ProductImageInput.files[0]?.name}` : `images/about.jpg`,
        };

        console.log(product);
        productList.push(product);

        disblayProduct();
        clearData();
        localStorage.setItem("productContainer", JSON.stringify(productList))
        console.log(productList);


    }


}
function clearData() {
    productNameInput.value = "";
    ProductPriceInput.value = "";
    ProductCatogeryInput.value = "";
    producDescriptionInput.value = "";
}

function deletProduct(index) {
    productList.splice(index, 1);
    localStorage.setItem("productContainer", JSON.stringify(productList));
    disblayProduct();

}
function disblayProduct() {
    var searchTearm = productSearchInput.value;
    console.log(searchTearm);
    var cartona = "";
    for (let i = 0; i < productList.length; i++) {
        if (productList[i].name.toLowerCase().includes(searchTearm.toLowerCase())) {
            cartona += ` <div class="col">
                        <div class="card h-100">
                            <img src="${productList[i].image}" class="card-img-top" alt="title">
                            <div class="card-body">
                                <span class=" badge bg-info">ID ${i}</span>
                                <h3 class="card-title"> ${productList[i].name}</h3>
                                <h3 class="card-text">  ${productList[i].price}</h3>
                                <h4 class="card-text"> ${productList[i].catogery}</h4>
                                <p class="card-text"> ${productList[i].description}.</p>
                            </div>
                            <div class="card-footer text-center ">
                                <button class="btn btn-outline-danger" onClick="deletProduct(${i})"><i class="fa-solid fa-trash"></i></button>
                                <button class="btn btn-outline-warning" onClick="setUpdateInfo(${i})"><i class="fa-solid fa-pen-to-square"></i>
                                </button>
                            </div>
                        </div>
                    </div>`;

        }

    }

    document.getElementById("product").innerHTML = cartona;

}


function setUpdateInfo(index) {
    currentIndex = index
    console.log(index);
    productNameInput.value = productList[index].name;
    ProductPriceInput.value = productList[index].price;
    ProductCatogeryInput.value = productList[index].catogery;
    producDescriptionInput.value = productList[index].description;
    btnAdd.classList.add("d-none");
    btnUpdate.classList.remove("d-none");

}
function UpdateProduct() {
    if (validateName()) {
        var product = {
            name: productNameInput.value.trm(),
            price: ProductPriceInput.value,
            catogery: ProductCatogeryInput.value.trim(),
            description: producDescriptionInput.value.trim(),
            image: ProductImageInput.files[0] ? `images/${ProductImageInput.files[0]?.name}` : `images/about.jpg`,
        };


        productList.splice(currentIndex, 1, product);

        disblayProduct();
        clearData();
        localStorage.setItem("productContainer", JSON.stringify(productList))
        btnAdd.classList.remove("d-none");
        btnUpdate.classList.add("d-none");

    }

}

function validateName() {

    var text = productNameInput.value
    var regex = /^[a-zA-Z][a-zA-Z0-9]{3,19}$/
    if (regex.test(text)) {
        console.log("true");
        productNameInput.classList.add("is-valid")
        productNameInput.classList.remove("is-invalid")
        return true

    } else {
        console.log("false");
        productNameInput.classList.add("is-invalid")
        productNameInput.classList.remove("is-valid")
        return false
    }

}
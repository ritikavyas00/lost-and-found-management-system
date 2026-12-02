let items = JSON.parse(localStorage.getItem("items")) || [];

document.getElementById("itemForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("itemName").value;
    let category = document.getElementById("category").value;

let contact = document.getElementById("contact").value;

    let description = document.getElementById("description").value;
    let status = document.getElementById("status").value;

    let item = {
    name: name,
    description: description,

    status: status,
    category: category,
    contact: contact
};

    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));

    displayItems();

    document.getElementById("itemForm").reset();
});

function displayItems(data = items) {
    let list = document.getElementById("itemsList");

    list.innerHTML = "";

    data.forEach(function(item) {
        let index = items.indexOf(item);

        list.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p>Category: ${item.category || "Not given"}</p>

<p>Contact: ${item.contact || "Not given"}</p>
                <strong>${item.status}</strong>
                <br><br>
                <button onclick="deleteItem(${index})">
                    Delete
                </button>
                <hr>
            </div>
        `;
    });
}

function searchItems() {
    let search = document.getElementById("searchItem").value.toLowerCase();

    let result = items.filter(function(item) {
        return item.name.toLowerCase().includes(search);
    });

    displayItems(result);
}

function deleteItem(index) {
    items.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    displayItems();
}
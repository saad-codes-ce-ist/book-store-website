// Order form validation - The Book Haven
var form = document.getElementById("orderForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var book = document.getElementById("book").value;
    var quantity = document.getElementById("quantity").value;
    var message = document.getElementById("message");
    var delivery = document.querySelector('input[name="delivery"]:checked');

    if (name == "") {
        message.style.color = "red";
        message.textContent = "Please enter your name.";
        return;
    }

    if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (quantity == "" || quantity < 1) {
        message.style.color = "red";
        message.textContent = "Quantity must be at least 1.";
        return;
    }

    if (delivery == null) {
        message.style.color = "red";
        message.textContent = "Please select a delivery option.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Thank you, " + name + "! Your order for " +
        quantity + " x " + book + " has been placed.";
    form.reset();
});
// Select the book that was clicked on the Books page
var params = new URLSearchParams(window.location.search);
var selectedBook = params.get('book');
if (selectedBook) {
    var bookSelect = document.getElementById('book');
    for (var i = 0; i < bookSelect.options.length; i++) {
        if (bookSelect.options[i].value == selectedBook || bookSelect.options[i].text == selectedBook) {
            bookSelect.selectedIndex = i;
        }
    }
}


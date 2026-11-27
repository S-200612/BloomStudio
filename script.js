function showDate() {
    var today = new Date();

    document.getElementById("today").innerHTML =
        today.getDate() + "/" +
        (today.getMonth() + 1) + "/" +
        today.getFullYear();
}

function toggleCare() {
    var tips = document.getElementById("careTips");

    if (tips.hidden == true) {
        tips.hidden = false;
        document.getElementById("careButton").innerHTML =
            "Hide care tips";
    } else {
        tips.hidden = true;
        document.getElementById("careButton").innerHTML =
            "Show care tips";
    }
}

function calculatePrice() {
    var flower = document.getElementById("flower").value;
    var size = Number(document.getElementById("size").value);
    var arrangement = Number(document.getElementById("arrangement").value);
    var extra = Number(document.getElementById("extra").value);
    var quantity = Number(document.getElementById("quantity").value);
    var balloon = document.getElementById("balloon").value;

    var price;

    if (flower == "roses") {
        price = 210;
    } else if (flower == "tulips") {
        price = 200;
    } else if (flower == "peonies") {
        price = 220;
    } else {
        price = 190;
    }

    if (arrangement == 40) {
        document.getElementById("bouquetImage").src =
            "images/vase-" + flower + ".jpg";
    } else {
        document.getElementById("bouquetImage").src =
            "images/" + flower + ".jpg";
    }

    if (quantity < 1 || quantity > 10 || quantity % 1 != 0) {
        document.getElementById("priceError").innerHTML =
            "Enter a valid quantity.";

        document.getElementById("subtotal").innerHTML = "-";
        document.getElementById("discount").innerHTML = "-";
        document.getElementById("total").innerHTML = "-";

        return 0;
    }

    document.getElementById("priceError").innerHTML = "";

    var balloonPrice = balloon.length * 15;

    var subtotal = (price + size + arrangement + extra)
        * quantity + balloonPrice;

    var discount = 0;

    if (subtotal >= 200) {
        discount = subtotal * 0.10;
    }

    var total = subtotal - discount;

    document.getElementById("subtotal").innerHTML =
        subtotal + " SAR";

    document.getElementById("discount").innerHTML =
        discount + " SAR";

    document.getElementById("total").innerHTML =
        total + " SAR";

    return total;
}

function loadOrder() {
    var data = new URLSearchParams(window.location.search);

    var flower = data.get("flower");
    var size = Number(data.get("size"));
    var arrangement = Number(data.get("arrangement"));
    var extra = Number(data.get("extra"));
    var quantity = Number(data.get("quantity"));
    var balloon = data.get("balloon");

    if (flower != "roses" && flower != "tulips" &&
        flower != "peonies" && flower != "babyroses") {
        return;
    }

    if (size != 0 && size != 20 && size != 40) {
        return;
    }

    if (arrangement != 0 && arrangement != 40) {
        return;
    }

    if (extra != 0 && extra != 15 && extra != 25) {
        return;
    }

    if (balloon == null) {
        balloon = "";
    }

    if (balloon.length > 8) {
        return;
    }

    document.getElementById("flower").value = flower;
    document.getElementById("size").value = size;
    document.getElementById("arrangement").value = arrangement;
    document.getElementById("extra").value = extra;
    document.getElementById("quantity").value = quantity;
    document.getElementById("balloon").value = balloon;

    var total = calculatePrice();

    if (total > 0) {
        document.getElementById("startOrder").hidden = true;
        document.getElementById("orderPage").hidden = false;
    }
}

function submitOrder() {
    var name = document.getElementById("customer").value;
    var email = document.getElementById("email").value;

    var total = calculatePrice();

    if (name == "" || email == "" || total == 0) {
        alert("Please complete your details.");
    } else {
        document.getElementById("receipt").innerHTML =
            "Total Price: " + total + " SAR";

        document.getElementById("confirmation").hidden = false;

        alert("Thank you for choosing Bloom Studio!");
    }

    return false;
}

showDate();

if (document.getElementById("orderPage") != null) {
    loadOrder();
} else if (document.getElementById("flower") != null) {
    calculatePrice();
}
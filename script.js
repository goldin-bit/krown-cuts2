const buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        window.open(
            "https://wa.me/234XXXXXXXXXX?text=Hello%20Krown%20Cuts!%20I'd%20like%20to%20book%20an%20appointment.",
            "_blank"
        );
    });
});
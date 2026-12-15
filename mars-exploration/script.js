cat > mars-exploration/script.js <<'EOF'
// EXPLORING MARS - JAVASCRIPT ENHANCEMENTS

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav-links");

// Mobile navigation menu
if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        const expanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!expanded)
        );

        navigation.classList.toggle("show");

    });

    // Close menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            navigation.classList.remove("show");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    // Allow keyboard users to close menu with Escape
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navigation.classList.remove("show");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });
}
EOF
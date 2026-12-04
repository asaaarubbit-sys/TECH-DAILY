

const tombolAtas = document.getElementById("back-to-top");

if (tombolAtas) {
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            tombolAtas.classList.add("show");
        } else {
            tombolAtas.classList.remove("show");
        }

    });
    tombolAtas.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
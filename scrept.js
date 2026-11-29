function changeContent() {

    let message = document.getElementById("message");

    let colors = [
        "#dbeafe",
        "#dcfce7",
        "#fce7f3",
        "#fef3c7"
    ];

    let randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    document.querySelector(".interactive-box").style.background =
        randomColor;

    message.innerHTML = "أهلاً بيك! سعيد بزيارتك لموقعنا ❤️";

    message.style.color = "#2563eb";
    message.style.fontWeight = "bold";
}
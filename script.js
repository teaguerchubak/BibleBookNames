const input = document.getElementById("input");
const inputButton = document.getElementById("input-button");
const reset = document.getElementById("reset");

function score() {
    const found = document.querySelectorAll(".book.show").length;
    const total = document.querySelectorAll(".book").length;

    document.getElementById("score").textContent = `${found} / ${total}`;
};

function checkBook() {
    const guess = input.value.trim().toLowerCase();

    document.querySelectorAll(".book").forEach(book => {
        const books = book.dataset.book.split(", ").map(name => name.trim().toLowerCase());

        if (books.includes(guess)) {
        book.classList.add("show");
        
        input.value = "";
        }
    });

    score();

    const hiddenBooks = document.querySelectorAll(".book:not(.show)");
    if (hiddenBooks.length === 0) {
        alert("You named every book!")
    }
    
    input.focus();
};

input.addEventListener("keydown", (x) => {
    if (x.key === "Enter") {
        checkBook();
    }
});

inputButton.addEventListener("click", checkBook);

reset.addEventListener("click", x => {
        document.querySelectorAll(".book").forEach(book => {
        book.classList.remove("show")
    });

    input.value = "";
    input.focus();
    score();
});
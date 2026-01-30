//progress bar(account)
document.addEventListener("DOMContentLoaded", () => {
    const overlays = document.querySelectorAll('.progress-overlay');

    overlays.forEach(overlay => {
        const progress = overlay.getAttribute('data-progress');
        let red, green;

        if(progress>50){
     red = 255 - (progress * 2.55);
        green = 255;
        }
        else {  red = 255
             green = 255-(100-progress*2.55);
        }

        const color = `rgba(${red}, ${green}, 0, 0.7)`;
        overlay.style.backgroundColor = color;

        setTimeout(() => {
            overlay.style.width = `${progress}%`;
        }, 50);
    });
});
//progress bar (game)
document.addEventListener("DOMContentLoaded", () => {
    const progressBar = document.querySelector('.progress');

    if (progressBar) {
        const progress = parseFloat(progressBar.getAttribute('data-progress'));

        let red, green;

        if (progress > 50) {
            red = 255 - ((progress - 50) * 5.1);
            green = 255;
        } else {
            red = 255;
            green = progress * 5.1;
        }

        const color = `rgba(${Math.round(red)}, ${Math.round(green)}, 0, 0.7)`;
        progressBar.style.backgroundColor = color;

        setTimeout(() => {
            progressBar.style.width = `${progress}%`;
        }, 50);
    }
});
//animacja logowania
document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll('.info-box');
    let index = 0;

    setInterval(() => {
        boxes.forEach((box, i) => {
            box.classList.toggle('highlight', i === index);
        });

        index = (index + 1) % boxes.length;
    }, 2000);
});
//gwiazdka
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".favorite-button");
    const list = document.querySelector("ul");

    const originalPositions = Array.from(list.children);

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const isActive = button.classList.toggle("active");
            button.innerHTML = isActive ? "★" : "☆";

            const entry = button.closest(".achievement-entry");

            if (isActive) {
                list.prepend(entry);
            } else {
                const originalIndex = originalPositions.indexOf(entry);

                let inserted = false;
                for (let i = originalIndex + 1; i < originalPositions.length; i++) {
                    const next = originalPositions[i];
                    if (list.contains(next)) {
                        list.insertBefore(entry, next);
                        inserted = true;
                        break;
                    }
                }

                if (!inserted) {
                    list.appendChild(entry);
                }
            }
        });
    });
});
//komentarz
document.addEventListener("DOMContentLoaded", () => {
    const commentInput = document.getElementById("comment-input");
    const addCommentButton = document.getElementById("add-comment-button");
    const commentsList = document.getElementById("comments-list");

    addCommentButton.addEventListener("click", () => {
        const text = commentInput.value.trim();
        if (text !== "") {
            const li = document.createElement("li");
            li.textContent = text;
            li.classList.add("fade-in");
            commentsList.insertBefore(li, commentsList.firstChild);
            commentInput.value = "";
        }
    });
});
//buttony
document.addEventListener("DOMContentLoaded", () => {
    const favButton = document.getElementById("fav-button");
    const ignoreButton = document.getElementById("ignore-button");

    favButton.addEventListener("click", () => {
        favButton.classList.add("favorite-active");
        ignoreButton.classList.remove("ignore-active");
    });

    ignoreButton.addEventListener("click", () => {
        ignoreButton.classList.add("ignore-active");
        favButton.classList.remove("favorite-active");
    });
});
function filterSelection(category) {
    let boxes = document.getElementsByClassName("image-box");
    if (category === "all") {
        for (let i = 0; i < boxes.length; i++) {
            boxes[i].classList.remove("hide");
        }
    } else {
        for (let i = 0; i < boxes.length; i++) {
            boxes[i].classList.add("hide");
            if (boxes[i].classList.contains(category)) {
                boxes[i].classList.remove("hide");
            }
        }
    }
}

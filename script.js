const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const caption = document.getElementById("caption");

let current = 0;

/* Image Data */
const images = [
    { src: "https://picsum.photos/id/1015/600/400", title: "Mountain Lake", cat: "nature" },
    { src: "https://picsum.photos/id/1011/600/400", title: "Forest Path", cat: "nature" },
    { src: "https://picsum.photos/id/1012/600/400", title: "City Night", cat: "city" },
    { src: "https://picsum.photos/id/1013/600/400", title: "Skyscrapers", cat: "city" },
    { src: "https://picsum.photos/id/1025/600/400", title: "Dog", cat: "animals" },
    { src: "https://picsum.photos/id/1024/600/400", title: "Parrot", cat: "animals" },
    { src: "https://picsum.photos/id/1020/600/400", title: "Desert", cat: "nature" },
    { src: "https://picsum.photos/id/1031/600/400", title: "Bridge", cat: "city" },
];

/* Render Gallery */
function render(list) {
    gallery.innerHTML = "";
    list.forEach((img, i) => {
        let div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<img src="${img.src}"><div class="title">${img.title}</div>`;
        div.onclick = () => openModal(i, list);
        gallery.appendChild(div);
    });
}
render(images);

/* Filter Buttons */
document.querySelectorAll(".filters button").forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        let cat = btn.dataset.cat;
        if (cat === "all") render(images);
        else render(images.filter(i => i.cat === cat));
    };
});

/* Search */
search.oninput = () => {
    let q = search.value.toLowerCase();
    render(images.filter(i => i.title.toLowerCase().includes(q)));
};

/* Modal */
let activeList = images;
function openModal(index, list) {
    activeList = list;
    current = index;
    modal.style.display = "flex";
    showImage();
}

function showImage() {
    modalImg.src = activeList[current].src;
    caption.innerText = activeList[current].title;
}

/* Close */
document.querySelector(".close").onclick = () => modal.style.display = "none";

/* Navigation */
document.querySelector(".next").onclick = () => {
    current = (current + 1) % activeList.length;
    showImage();
};

document.querySelector(".prev").onclick = () => {
    current = (current - 1 + activeList.length) % activeList.length;
    showImage();
};

/* Keyboard controls */
document.addEventListener("keydown", e => {
    if (modal.style.display !== "flex") return;
    if (e.key === "Escape") modal.style.display = "none";
    if (e.key === "ArrowRight") document.querySelector(".next").click();
    if (e.key === "ArrowLeft") document.querySelector(".prev").click();
});

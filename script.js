const button = document.querySelector(".Changer");
const body = document.querySelector("body");
const h2 = document.querySelector("h2");
const copyCode = document.querySelector(".copy");


button.addEventListener("click", () => {
    let random = "#" + Math.floor(Math.random() * 0XFFFF).toString(16).padStart(6, "0");
    body.style.backgroundColor = random;
    h2.innerText = random;
});


copyCode.addEventListener("click", () => {
    const copyCode = h2.innerText;
    navigator.clipboard.writeText(copyCode);
    h2.innerText = "Copied";
    setTimeout(() => {
        h2.innerText = "Copy Color";
    }, 2000);
});

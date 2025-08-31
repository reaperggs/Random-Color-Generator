const colorbtn = document.getElementById('color-btn');
const colorcontainer = document.getElementById('body');
const colorcode = document.getElementById('color-code');
const pdiv = document.getElementById('p-div');

function generaterandomcolor() {
    let str = '0123456789abcdef';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += str[Math.floor(Math.random() * 16)];
    }
    return color;
}

colorbtn.addEventListener('click', () => {
    const hex = generaterandomcolor();
    colorcontainer.style.backgroundColor = hex;
    colorcode.textContent = hex;
    pdiv.style.display = "block";
})


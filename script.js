console.log("JS loaded");

const a1 = document.getElementById("a1");
const a0 = document.getElementById("a0");
const b1 = document.getElementById("b1");
const b0 = document.getElementById("b0");

const s2 = document.getElementById("s2");
const s1 = document.getElementById("s1");
const s0 = document.getElementById("s0");

function toggleBit(btn){
    btn.textContent = (btn.textContent === "0") ? "1" : "0";

}

function bitsToNumber(msbBtn, lsbBtn){
    const msb = Number(msbBtn.textContent);
    const lsb = Number(lsbBtn.textContent);
    return msb * 2 +lsb;
}

function to3BitBinary(n){
    return n.toString(2).padStart(3, "0");
}

function renderSum(){
    const A = bitsToNumber(a1, a0);
    const B = bitsToNumber(b1, b0);
    const sum = A + B;

    const bits = to3BitBinary(sum);
    s2.textContent = bits[0];
    s1.textContent=bits[1];
    s0.textContent = bits[2];
}

[a1,a0,b1,b0].forEach(btn => {
    btn.addEventListener("click", () =>{
        toggleBit(btn);
        renderSum();
    });

});

renderSum();




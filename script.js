// ==============================
// Elementos
// ==============================

const sim = document.getElementById("sim");
const nao = document.getElementById("nao");
const musica = document.getElementById("musica");
const final = document.getElementById("final");
const container = document.querySelector(".container");

let musicaIniciada = false;

// ==============================
// Música
// ==============================

function tocarMusica(){

    if(musicaIniciada) return;

    musica.volume = 0.5;

    musica.play().then(()=>{

        musicaIniciada = true;

    }).catch(()=>{});

}

document.addEventListener("click", tocarMusica, {once:true});
document.addEventListener("touchstart", tocarMusica, {once:true});

// ==============================
// Botão NÃO
// ==============================

function moverNao(){

    const margem = 20;

    const largura = window.innerWidth - nao.offsetWidth - margem;
    const altura = window.innerHeight - nao.offsetHeight - margem;

    let x;
    let y;

    do{

        x = Math.random()*largura;
        y = Math.random()*altura;

    }while(
        Math.abs(x - sim.getBoundingClientRect().left) < 140 &&
        Math.abs(y - sim.getBoundingClientRect().top) < 80
    );

    nao.style.position = "fixed";
    nao.style.left = x + "px";
    nao.style.top = y + "px";

}

nao.addEventListener("mouseenter", moverNao);

nao.addEventListener("touchstart",(e)=>{

    e.preventDefault();

    moverNao();

});

// ==============================
// Corações
// ==============================

function criarCoracao(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*24)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(criarCoracao,350);

// ==============================
// Botão SIM
// ==============================

sim.addEventListener("click",()=>{

    tocarMusica();

    if(navigator.vibrate){

        navigator.vibrate([150,100,150]);

    }

    confetti({
        particleCount:250,
        spread:180,
        origin:{y:0.6}
    });

    setTimeout(()=>{

        confetti({
            particleCount:300,
            spread:360
        });

    },500);

    setTimeout(()=>{

        container.style.display="none";

        final.classList.remove("hidden");

    },1200);

});

// ==============================
// Inicialização
// ==============================

window.onload=()=>{

    // O botão NÃO começa ao lado do SIM
    nao.style.position="relative";
    nao.style.left="0";
    nao.style.top="0";

};
const carta = `Querida, Iza...

É engraçado como algumas pessoas entram na nossa vida sem avisar e, mesmo em tão pouco tempo, conseguem deixar uma marca que parece existir há muito mais.

Você apareceu quando eu menos esperava e, desde então, percebi que alguns dos meus melhores momentos passaram a ter você neles.

Seja em uma conversa simples, em uma risada inesperada ou até naquele silêncio confortável, tudo parece ganhar um significado diferente quando envolve você.

Talvez ainda seja cedo para dizer muitas coisas.

Afinal, a gente ainda está escrevendo os primeiros capítulos dessa história.

Mas, se tem uma coisa da qual eu tenho certeza, é que eu quero continuar escrevendo.

Quero colecionar memórias ao seu lado, Iza.

Quero viver dias simples que se tornem inesquecíveis.

Quero descobrir seus lugares favoritos.

Quero ouvir suas histórias, mesmo aquelas que você já contou dezenas de vezes.

Quero rir das suas manias.

Quero implicar com você só para ver sua reação.

Quero criar piadas que apenas nós vamos entender.

Quero que existam músicas que sempre nos façam lembrar um do outro.

Quero assistir ao pôr do sol ao seu lado.

Quero caminhar sem destino, apenas aproveitando a sua companhia.

Quero transformar momentos comuns em lembranças extraordinárias.

Não quero acelerar o tempo.

Quero viver cada etapa.

Quero conhecer cada detalhe seu.

Quero descobrir seus sonhos.

Quero conhecer seus medos.

Quero estar presente nas suas conquistas.

E também quero segurar sua mão quando os dias forem difíceis.

Você apareceu há pouco tempo.

Mas parece que já fazia parte da minha rotina muito antes de chegar.

Você conseguiu ocupar um espaço que eu nem sabia que estava vazio.

E isso é uma sensação muito difícil de explicar.

Porque algumas pessoas simplesmente chegam...

...e fazem a vida ficar mais bonita.

Não sei exatamente o que o futuro reserva para nós.

Mas, sinceramente...

Espero que ele nos reserve muitos momentos.

Muitas risadas.

Muitos abraços.

Muitas conversas até tarde.

Muitas fotos.

Muitas viagens.

Muitas lembranças.

Quero que, daqui a alguns anos, possamos olhar para trás e dizer:

"Olha tudo o que vivemos."

E lembrar que tudo começou com uma simples conversa.

Obrigado por fazer parte da minha vida.

Obrigado por fazer meus dias mais leves.

Obrigado por existir.

Se depender de mim...

Essa será apenas a primeira de muitas memórias que ainda vamos construir juntos.

Com muito carinho,

Dudu ❤️`;

const texto = document.getElementById("texto");
const botao = document.getElementById("btn");
const final = document.getElementById("final");
const hearts = document.getElementById("hearts");

let indice = 0;
let escrevendo = false;

function iniciarCarta() {

    if (escrevendo) return;

    escrevendo = true;

    indice = 0;

    texto.innerHTML = "";

    final.classList.remove("show");

    escrever();

}

function escrever() {

    if (indice < carta.length) {

        texto.innerHTML =
            carta.substring(0, indice + 1) +
            '<span class="cursor"></span>';

        indice++;

        texto.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });

        setTimeout(escrever, 22);

    } else {

        texto.innerHTML = carta;

        escrevendo = false;

        final.classList.add("show");

    }

}

botao.addEventListener("click", iniciarCarta);

iniciarCarta();

function criarCoracao() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 11000);

}

setInterval(criarCoracao, 280);

for (let i = 0; i < 20; i++) {

    setTimeout(criarCoracao, i * 150);

}
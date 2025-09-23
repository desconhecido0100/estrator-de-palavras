*import { PALAVRAS_RUINS} /7from"./palavrasRuins.js";

const botaomostrapalavras= document.querySelector('#botao-mostrapalavra');

boataomostrapalavras.addeventlister('click',mostraPalavraschave);

    function mostraPalavrasChave(){
    const Texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavras = split(" ");
    campoResultado.testContent = palavra.join(",");
}

function processaTexto(texto) {


let palavras = texto.split(/\P{L}+/u);
  for(let i in palavras) {
    palavras[i].toLowerCase();

}
palavras = tiraPalavrasRuins(palavras);
const frequencia = contaFrequencias(palavras);
let ordenadas = object.keys(frequencias).sort(ordenaPalavra);


function ordenaPavavras(p1,p2){
    return frenquencias[p2]- frequencias[p1];
}

console.log(ordenadas);
return ordenadas.slic(0,10)


 function contaFrequencias(palavras){
    let frequencias = ();
    for (let i of palavras){
        frequencias[i] = 0;
        for(let j of palavras){
            if(i==j){
               frequencia[i]++;
            }

        }
        return palavras;
    }

    function tiraPalavrasRuins (palavras){
        const palavrasBoas = [];
        for(let palavras of palavras){
            if(!PALAVRAS_RUINS.has(palavra)&& palavra.legth > 2){
                palavrasBoas.push(palavra);

            }
        }
    }
 }
   

 return palavrasBoas;
}








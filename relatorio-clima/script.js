
const temperaturas = [28, 31, 25, 33, 30, 27, 36];

let media = 0;
let soma = 0;
let quantidadeDias = 0;
let maiorTemperatura = 0;

for (let i = 0; i < temperaturas.length; i++) {
    soma += temperaturas[i];

    if(temperaturas[i] > 30) {
        quantidadeDias += 1;
    }

    if(temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
    }

}

media = soma / temperaturas.length;

alert(
    `Relatório da semana
    Média da semana: ${media.toFixed(2)}
    Dias acima de 30°C: ${quantidadeDias}
    Maior temperatura: ${maiorTemperatura}`
)
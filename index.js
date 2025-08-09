const heroi = 'Eduardo';
const nivel = 6000;

if (nivel <= 1000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Ferro`);
} else if (nivel <= 2000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Bronze`);
} else if (nivel <= 5000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Prata`);
} else if (nivel <= 7000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Ouro`);
} else if (nivel <= 8000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Platina`);
} else if (nivel <= 9000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Ascendente`);
} else if (nivel <= 10000) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Imortal`);
} else if (nivel >= 10001) {
    console.log(`O Herói de nome ${heroi} está no nível de ${nivel}, Radiante`);
}

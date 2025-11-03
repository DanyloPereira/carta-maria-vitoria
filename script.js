const texto = `
Meu amor, meu potinho de mel

Quando mergulho nos teus olhos castanhos claros, sinto como se o tempo parasse só pra me deixar admirar o teu brilho. 
São olhos que guardam doçura, mistério e paz — meu pequeno potinho de mel, onde encontro refúgio e calor mesmo nos dias frios. 
Neles mora a calma que o mundo insiste em me tirar, e o amor que eu sempre sonhei em encontrar.

Teus cabelos, castanhos como o entardecer, caem com a leveza de um conto de fadas. 
São fios que dançam ao vento com a graça de uma princesa — e é isso que você é pra mim: 
a minha princesa, dona de uma beleza que o tempo não apaga, porque vem de dentro, do coração, da alma.

Mas, meu amor, o que mais me encanta em você vai muito além do que os olhos podem ver. 
É o teu jeito, essa luz que você carrega e espalha por onde passa. 
É o teu sorriso sincero, tua alegria que colore o mundo, teu brilho que parece ter sido roubado do céu. 
Você tem o dom raro de transformar tudo em volta em algo mais bonito, mais leve, mais cheio de amor.

E eu, simplesmente, me perco e me encontro em você. 
Você é o meu sonho vivo, o meu motivo, o meu lar. 
E, se o amor tivesse um rosto, ele teria o teu. 💛

— Com todo o meu amor, Danylo 💞
`;

const mensagem = document.getElementById('mensagem');
const botao = document.getElementById('revelar');

botao.addEventListener('click', () => {
  let i = 0;
  mensagem.textContent = "";
  botao.style.display = 'none';
  
  const escrever = setInterval(() => {
    mensagem.textContent += texto.charAt(i);
    i++;
    if (i === texto.length) clearInterval(escrever);
  }, 50);

  criarCoracoes();
});

function criarCoracoes() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 24 + 16 + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 5000);
  }, 300);
}

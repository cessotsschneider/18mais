export const levels = ['Leve','Envolvente','Ousado','Intenso','Em chamas']
export const prizes = [
 [
  'Fiquem abraçados até os dois soltarem um suspiro.',
  'Desenhe um coração na palma da mão de quem ganhou.',
  'Conte um detalhe do primeiro encontro que ainda faz você sorrir.',
  'Dê três beijos de carinho. Testa, bochecha e ponta do nariz.',
  'Façam cafuné um no outro durante o refrão de uma música.'
 ],
 [
  'Dancem de olhos fechados, com a testa encostada e as mãos na cintura.',
  'Recriem o primeiro beijo. O que vocês fariam diferente hoje?',
  'Diga ao ouvido o que mais atrai você nessa pessoa. Termine com um beijo.',
  'Quem ganhou escolhe a música e recebe uma massagem nos ombros até o refrão.',
  'De mãos dadas, troquem um olhar demorado antes de um beijo bem lento.'
 ],
 [
  'Deslize as pontas dos dedos dos ombros até a nuca. Volte pelo caminho que deu mais arrepio.',
  'Quem ganhou fecha os olhos e escolhe três lugares para receber beijos. A ordem fica em segredo.',
  'Troquem beijos no pescoço. Entre um e outro, sussurrem o que querem para esta noite.',
  'Dancem colados. Quando a música parar, quem ganhou escolhe onde quer o próximo beijo.',
  'Cheguem bem perto, lábios quase encostados. Quem ganhou decide quando acabar com a espera.'
 ],
 [
  'Comece com uma massagem nas costas. Alterne mãos firmes e beijos leves até a cintura.',
  'Quem ganhou guia a mão do par por cima da roupa e mostra o ritmo que mais provoca arrepios.',
  'Troquem beijos demorados enquanto cada um tira uma peça de roupa à escolha de quem a veste.',
  'Deite ao lado do seu par. Percorra a parte interna das coxas com carícias lentas e deixe que ele indique onde parar.',
  'Sente no colo do seu par. Entre beijos, conte uma fantasia e descubra qual detalhe desperta mais desejo nos dois.'
 ],
 [
  'Massagem íntima a quatro mãos. Quem recebe guia as mãos de quem massageia e escolhe a pressão e o ritmo.',
  'Quem ganhou escolhe uma região íntima para receber beijos e lambidas. Perguntem antes de mudar de lugar.',
  'Um fio de leite condensado no ombro. Siga o desenho com a língua e termine com um beijo na boca.',
  'Mãos molhadas no banho a dois. Quem ganhou mostra onde quer ser acariciado e conduz o toque.',
  'Beijo grego, se os dois estiverem com vontade. Quem recebe escolhe a posição e conduz a experiência.',
  'Prazer a dois. Deitem lado a lado e mostrem um ao outro como gostam de se tocar. Depois, troquem as mãos.'
 ]
]
export function eligible(level:number,excluded:string[],custom:string){
 const extras=custom.split('\n').map(x=>x.trim()).filter(Boolean)
 return [...new Set([...prizes[level],...extras])].filter(x=>!excluded.includes(x))
}
const bank = [
 ['Onde eu passaria uma tarde livre?','Na praia','Em casa','Na serra'],
 ['O que eu pediria para dividir?','Pizza','Sushi','Hambúrguer'],
 ['Qual seria meu domingo perfeito?','Dormir até tarde','Passear cedo','Almoçar em família'],
 ['Qual filme eu escolheria?','Comédia','Suspense','Romance'],
 ['Que mimo me alegra mais?','Café na cama','Bilhete','Doce favorito'],
 ['Qual seria meu passeio?','Museu','Parque','Feirinha'],
 ['O que me faz rir mais?','Memes','Imitações','Piadas internas'],
 ['O que eu levaria numa viagem?','Livro','Câmera','Fones'],
 ['Que talento eu queria ter?','Cantar','Dançar','Cozinhar'],
 ['Qual bicho combina comigo?','Gato','Cachorro','Coruja']
]
const extra = [
 [],
 [['O que mais me faz sentir amor?','Tempo juntos','Palavras','Gestos'],['Onde eu dançaria com você?','Na sala','Na chuva','Num salão'],['Que luz eu escolheria para um jantar?','Velas','Luar','Luzes da cidade']],
 [['Qual flerte me conquista?','Olhar demorado','Mensagem inesperada','Sussurro'],['Onde eu roubaria a cena num encontro?','Na pista','No karaokê','Na cozinha'],['Que convite me surpreenderia?','Viagem às cegas','Baile de máscaras','Encontro como desconhecidos']],
 [['O que mais me arrepia?','Voz baixa','Olho no olho','Carinho na nuca'],['Como eu criaria o clima?','Música','Perfume','Meia-luz'],['Qual momento eu prolongaria?','Antes do beijo','A dança','O abraço']],
 [
  ['O que eu gostaria de explorar hoje?','Massagem íntima','Sexo oral','Toques a dois'],
  ['Como eu mostraria o ritmo que prefiro?','Guiando sua mão','Sussurrando','Demonstrando'],
  ['Qual cenário me dá mais desejo?','Banho a dois','Cama à meia-luz','Sofá depois do filme'],
  ['Qual provocação eu escolheria?','Um beijo na coxa','Um toque por baixo da roupa','Um pedido ao ouvido'],
  ['O que eu gostaria de tirar primeiro?','Sua camiseta','Minha roupa','A pressa'],
  ['Como eu começaria um momento íntimo?','Pedindo um beijo','Conduzindo seu toque','Contando uma fantasia'],
  ['Qual sensação eu prefiro?','Pele molhada','Mãos quentes','Lábios macios'],
  ['O que mais me excita ouvir?','Um desejo','Meu nome','Um elogio íntimo'],
  ['Como eu gosto de dividir a iniciativa?','Eu começo','Você começa','A gente alterna'],
  ['Que detalhe prolonga meu prazer?','Uma pausa','Mudar o ritmo','Um olhar intenso']
 ]
]
export function shuffle<T>(items:T[]){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function deal(level:number,n:number){
 const pool=extra[level]
 function hand(){
  const themes=shuffle(pool).slice(0,n)
  return shuffle([...themes,...shuffle(bank).slice(0,n-themes.length)])
 }
 return [hand(),hand()]
}
export function score(answers:number[][]){
 return [0,1].map(i=>answers[i+2].filter((v,k)=>v>=0&&v===answers[1-i][k]).length)
}

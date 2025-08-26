// Funcao formulario

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('form-contato');
  const mensagem = document.getElementById('mensagem-sucesso');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      mensagem.style.display = 'block';
      form.reset();

      setTimeout(() => {
        mensagem.style.display = 'none';
      }, 4000);
    });
  }
});

// Carrossel

document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const btnPrev = document.querySelector('.btn.prev');
  const btnNext = document.querySelector('.btn.next');
  let currentIndex = 0;

  function mostrarSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('ativo', i === index);
    });
  }

  btnPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    mostrarSlide(currentIndex);
  });

  btnNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    mostrarSlide(currentIndex);
  });

  mostrarSlide(currentIndex);
});


//Funcao Receitas

function abrirReceita(tipo) {
  const titulo = document.getElementById('titulo-receita');
  const conteudo = document.getElementById('conteudo-receita');
  const modal = document.getElementById('modal-receita');

  // Receitas

  switch (tipo) {
  case 'massa':
    titulo.innerText = 'Massa Italiana';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Farinha</li>
        <li>Ovos</li>
        <li>Azeite</li>
      </ul>
      <p>Modo de preparo: Misture os ingredientes, cozinhe e sirva com molho de tomate.</p>
    `;
    break;
  case 'feijoada':
    titulo.innerText = 'Feijoada';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Feijão preto</li>
        <li>Carne seca</li>
        <li>Linguiça</li>
        <li>Temperos</li>
      </ul>
      <p>Modo de preparo: Cozinhe tudo junto e sirva com arroz e couve.</p>
    `;
    break;
  case 'bolo':
    titulo.innerText = 'Bolo de Cenoura';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Cenoura</li>
        <li>Ovos</li>
        <li>Óleo</li>
        <li>Farinha</li>
        <li>Açúcar</li>
      </ul>
      <p>Modo de preparo: Bata os ingredientes, asse e cubra com chocolate.</p>
    `;
    break;
  case 'pastel':
    titulo.innerText = 'Pastel';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Massa para pastel</li>
        <li>Recheio (carne ou queijo)</li>
        <li>Óleo para fritar</li>
      </ul>
      <p>Modo de preparo: Recheie a massa e frite até dourar.</p>
    `;
    break;
  case 'brigadeiro':
    titulo.innerText = 'Brigadeiro';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Leite condensado</li>
        <li>Chocolate em pó</li>
        <li>Manteiga</li>
      </ul>
      <p>Modo de preparo: Cozinhe os ingredientes até engrossar e enrole.</p>
    `;
    break;
  case 'pizza':
    titulo.innerText = 'Pizza de Bacon';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Massa para pizza</li>
        <li>Molho de tomate</li>
        <li>Queijo</li>
        <li>Bacon</li>
      </ul>
      <p>Modo de preparo: Monte a pizza e asse até dourar.</p>
    `;
    break;
  case 'panquecas':
    titulo.innerText = 'Panquecas';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Farinha</li>
        <li>Ovos</li>
        <li>Leite</li>
        <li>Recheio a gosto</li>
      </ul>
      <p>Modo de preparo: Misture, faça as panquecas e recheie.</p>
    `;
    break;
  case 'rocambole':
    titulo.innerText = 'Rocambole';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Massa de bolo</li>
        <li>Recheio</li>
      </ul>
      <p>Modo de preparo: Asse em forma retangular, recheie e enrole.</p>
    `;
    break;
  case 'pao':
    titulo.innerText = 'Pão Caseiro';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Farinha</li>
        <li>Fermento</li>
        <li>Água</li>
        <li>Sal</li>
      </ul>
      <p>Modo de preparo: Misture, deixe crescer, molde e asse.</p>
    `;
    break;
  case 'geleia':
    titulo.innerText = 'Geleia de Figo';
    conteudo.innerHTML = `
      <p>Receita:</p>
      <ul>
        <li>Figos</li>
        <li>Açúcar</li>
        <li>Limão</li>
      </ul>
      <p>Modo de preparo: Cozinhe até atingir consistência de geleia.</p>
    `;
    break;
  default:
    titulo.innerText = 'Receita não encontrada';
    conteudo.innerText = 'Detalhes da receita não disponíveis.';
}
  modal.style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal-receita').style.display = 'none';
}

window.onscroll = function() {
  const btn = document.getElementById("btnTopo");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

function voltarAoTopo() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}



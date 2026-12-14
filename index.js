document.addEventListener('DOMContentLoaded', function () {
  const avisoLegal = document.getElementById('aviso-legal');
  const conteudoAviso = document.getElementById('conteudo-aviso');
  const btnAceitar = document.getElementById('btn-aceitar');
  const btnRecusar = document.getElementById('btn-recusar');

  if (localStorage.getItem('las_termos_aceitos') === 'sim') {
    avisoLegal.style.display = 'none';
  } else {
    document.body.style.overflow = 'hidden';
  }

  btnAceitar.addEventListener('click', function () {
    localStorage.setItem('las_termos_aceitos', 'sim');
    avisoLegal.style.display = 'none';
    document.body.style.overflow = 'auto';
  });

  btnRecusar.addEventListener('click', function () {
    conteudoAviso.innerHTML =
      '<h2>Acesso Bloqueado</h2>' +
      '<p>Você recusou os Termos de Uso e a Política de Privacidade. Não é possível acessar o site da <strong>Leonardo Andrade Studio</strong> sem aceitar as diretrizes.</p>' +
      '<button id="btn-reconsiderar" class="btn-vermelho">Rever Decisão</button>';

    document.getElementById('btn-reconsiderar').addEventListener('click', function () {
      location.reload();
    });
  });
});
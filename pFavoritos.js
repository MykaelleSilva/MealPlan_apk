document.querySelectorAll('.remover').forEach(botao => {
  botao.addEventListener('click', () => {
    const item = botao.closest('.favorito-item');
    item.remove();
  });
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona todos os ícones de coração que estão nos cards
    const heartIcons = document.querySelectorAll('.recipe-card .heart-icon');

    // 2. Itera sobre cada ícone encontrado
    heartIcons.forEach(icon => {
        // 3. Adiciona um "ouvinte de evento" para o clique
        icon.addEventListener('click', (event) => {
            // Previne a ação padrão (se for um link)
            event.preventDefault();

            // Alterna entre as classes de ícone para mudar a aparência

            // Se o ícone tem a classe 'far' (FontAwesome Regular - vazio)
            if (icon.classList.contains('far')) {
                // Remove o vazio e adiciona o preenchido sólido ('fas' e 'filled')
                icon.classList.remove('far');
                icon.classList.add('fas', 'filled'); 
            } else {
                // Se já estiver preenchido ('fas'), remove e volta para o vazio ('far')
                icon.classList.remove('fas', 'filled');
                icon.classList.add('far');
            }
        });
    });
});
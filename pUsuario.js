document.addEventListener('DOMContentLoaded', () => {
    const logoutButton = document.getElementById('logout');
    const deleteAccountButton = document.getElementById('delete-account');

    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            alert('Você clicou em Sair. Redirecionando para a tela de Login...');
            // Aqui você adicionaria a lógica real de logout, como limpar tokens e redirecionar
        });
    }

    if (deleteAccountButton) {
        deleteAccountButton.addEventListener('click', () => {
            const confirmation = confirm('ATENÇÃO: Você tem certeza que deseja excluir sua conta? Esta ação é irreversível.');
            if (confirmation) {
                alert('Sua conta foi solicitada para exclusão.');
                // Aqui você adicionaria a lógica real para exclusão da conta
            }
        });
    }

    // Exemplo de como você poderia adicionar um toggle de classe em um chip
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Este é um exemplo: no app real, o estado seria gerenciado de forma mais robusta
            chip.classList.toggle('active');
            alert(`A preferência "${chip.textContent}" foi ${chip.classList.contains('active') ? 'ativada' : 'desativada'}.`);
        });
    });
});
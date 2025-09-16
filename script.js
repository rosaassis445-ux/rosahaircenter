document.addEventListener('DOMContentLoaded', function() {
    // Referência ao botão do menu hambúrguer e ao menu móvel
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    // Verifica se os elementos existem antes de adicionar o event listener
    if (mobileNavToggle && mobileNav) {
        mobileNavToggle.addEventListener('click', function() {
            // Alterna a classe 'active' para mostrar ou esconder o menu
            mobileNav.classList.toggle('active');

            // Alterna o ícone de hambúrguer para 'X' e vice-versa
            const icon = mobileNavToggle.querySelector('i');
            if (mobileNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Fechar o menu móvel ao clicar em um link
    const navLinks = document.querySelectorAll('.mobile-nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove a classe 'active' do menu móvel
            mobileNav.classList.remove('active');
            
            // Restaura o ícone do hambúrguer
            const icon = mobileNavToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const perfilLinks = document.querySelectorAll('.perfil');

    perfilLinks.forEach((link) => {
        link.addEventListener('click', () => {
            const nomeElemento = link.querySelector('.nome-perfil');
            const imagemElemento = link.querySelector('img');

            if (nomeElemento && imagemElemento) {
                localStorage.setItem('perfilAtivoNome', nomeElemento.textContent.trim());
                localStorage.setItem('perfilAtivoImagem', imagemElemento.src);
            }
        });
    });
});

// Espera até que o DOM seja completamente carregado
document.addEventListener("DOMContentLoaded", function () {
    const trailerButtons = document.querySelectorAll('.trailer-btn');
    const videoPlayer = document.getElementById('video-player');
    const videoSource = document.getElementById('video-source');

    // Adiciona evento de clique para cada botão de trailer
    trailerButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Obtém o caminho do vídeo do atributo "data-video"
            const videoFile = this.getAttribute('data-video');
            
            // Atualiza a fonte do vídeo
            videoSource.setAttribute('src', videoFile);

            // Carrega o novo vídeo e começa a reprodução
            videoPlayer.load();
            videoPlayer.play();
        });
    });
});

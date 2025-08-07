// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleccionar todos los botones de like
    const likeButtons = document.querySelectorAll('.like-btn');
    
    // Agregar evento onclick a cada botón
    likeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            
            // Encontrar el contador de likes correspondiente a este botón
            // Navegamos hacia el elemento padre que contiene tanto el contador como el botón
            const postLikes = this.parentElement;
            const likeCount = postLikes.querySelector('.like-count');
            
            // Obtener el número actual de likes
            const currentText = likeCount.textContent;
            const currentNumber = parseInt(currentText.match(/\d+/)[0]);
            
            // Incrementar el número de likes
            const newNumber = currentNumber + 1;
            
            // Actualizar el texto del contador
            likeCount.textContent = `${newNumber} like(s)`;
            
            // Opcional: Agregar feedback visual al botón
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 100);
        });
    });
    
});
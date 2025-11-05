document.addEventListener('DOMContentLoaded', () => {
    const btnEntrar = document.getElementById('btn-entrar');
    const inicio = document.getElementById('inicio');
    const cartaContenedor = document.getElementById('carta-contenedor');
    const musica = document.getElementById('musica');
    const cartaTextoElemento = document.getElementById('carta-texto');
    const firmaElemento = document.getElementById('firma');
    const corazonesContenedor = document.getElementById('corazones');

    // --- 1. Contenido de la Carta y Firma ---
    const cartaCompleta = `Amor...
No sabes cuánto te extraño, hay momentos en los que todo parece igual, pero en realidad nada lo es cuando no estás.

A veces miro el celular esperando un mensaje tuyo, o simplemente me quedo pensando en cómo se siente tenerte cerca.
Desde que te fuiste, cada día tiene un huequito, uno que solo se llena cuando hablamos o cuando recuerdo tus risas.

Y aunque intento distraerme, mi mente siempre vuelve a ti, como si fueras el destino al que todo regresa.
Me hace falta escucharte, abrazarte, verte sonreír.

Me hace falta esa paz que siento cuando estoy contigo, esa sensación de que todo está bien aunque el mundo esté girando rápido.
Estoy contando los días, las horas, los minutos para volver a verte.

Porque no hay nada que me emocione más que imaginar ese momento en el que te tenga otra vez frente a mí,

y pueda decirte sin prisa cuánto te amo, cuánto te pensé y cuánto te esperé.
Gracias por ser tú, por existir, por hacer que mi vida tenga ese toque mágico que solo tú sabes darle.
Te amo con todo lo que soy, y aunque ahora no estemos juntos, mi corazón siempre va contigo.
— Con todo mi amor,`;
    
    // NUEVA MEJORA: Separamos el texto de la firma del corazón final para animarlo
    const firmaCompleta = '✍️ Con todo mi amor, Jony '; 
    const emojiFinal = '💛';
    
    // --- 2. Función para animación de máquina de escribir ---
    const escribirTexto = (elemento, texto, velocidad = 50) => {
        return new Promise(resolve => {
            let i = 0;
            // Añadir cursor
            elemento.classList.add('cursor');

            const timer = setInterval(() => {
                if (i < texto.length) {
                    if (!elemento.parentNode) {
                        clearInterval(timer);
                        return resolve();
                    }
                    elemento.textContent += texto.charAt(i);
                    i++;
                } else {
                    clearInterval(timer);
                    // Eliminar cursor al terminar
                    elemento.classList.remove('cursor');
                    resolve();
                }
            }, velocidad);
        });
    };

    // --- 3. Función de Corazones Flotantes (CSS) ---
    const crearCorazon = () => {
        const corazon = document.createElement('span');
        
        // Corazones de diferentes colores (30% de probabilidad de ser amarillo)
        const esAmarillo = Math.random() < 0.3; 
        
        if (esAmarillo) {
            corazon.innerHTML = '💛'; 
            corazon.style.color = 'var(--color-pastel-yellow)'; 
            corazon.style.opacity = 0.9;
        } else {
            corazon.innerHTML = '&#10084;'; // Corazón rojo/rosa
            corazon.style.color = 'var(--color-light-pink)';
        }

        corazon.classList.add('corazon');
        
        // Posición y tamaño aleatorios
        corazon.style.left = `${Math.random() * 100}vw`;
        corazon.style.fontSize = `${Math.random() * 10 + 15}px`;
        
        // Duración de la animación aleatoria
        corazon.style.animationDuration = `${Math.random() * 10 + 5}s`;
        corazon.style.animationDelay = `-${Math.random() * 5}s`; 

        corazonesContenedor.appendChild(corazon);
        
        // Eliminar después de un tiempo
        setTimeout(() => {
            corazon.remove();
        }, 15000);
    };

    // Iniciar generación de corazones
    setInterval(crearCorazon, 300);

    // --- 4. Función de Partículas Doradas (JS) ---
    const crearParticula = () => {
        const particula = document.createElement('div');
        particula.classList.add('particula');
        
        // Posición relativa al contenedor de la carta
        const rect = cartaContenedor.getBoundingClientRect();
        particula.style.width = particula.style.height = `${Math.random() * 3 + 2}px`;
        
        // Posición aleatoria dentro del área de la carta
        particula.style.left = `${Math.random() * rect.width}px`;
        particula.style.top = `${Math.random() * rect.height}px`;

        // Añadir animación
        particula.style.animationDuration = `${Math.random() * 2 + 2}s`;
        particula.style.animationDelay = `-${Math.random() * 2}s`;

        cartaContenedor.appendChild(particula);
        
        setTimeout(() => {
            particula.remove();
        }, 5000);
    };


    // --- 5. Evento Principal: Click en el botón ---
    btnEntrar.addEventListener('click', async () => {
        // 1. Reproducir música
        musica.play().catch(e => console.log("Error al reproducir música: Asegúrate de que el audio se reproduzca después de una interacción del usuario."));

        // 2. Ocultar el inicio y mostrar el contenedor de la carta
        inicio.classList.add('oculto');
        cartaContenedor.style.display = 'block';
        
        // 3. Animación de entrada: fade-in
        setTimeout(() => {
            cartaContenedor.classList.add('visible');
        }, 50);

        // 4. Iniciar animación de partículas doradas
        const particulasInterval = setInterval(crearParticula, 100);
        
        // NUEVA MEJORA: Mensaje de espera personalizado
        cartaTextoElemento.textContent = ''; 
        await escribirTexto(cartaTextoElemento, 'Un segundo... esta es solo para ti, Atziri. 🤫', 80);
        
        // Esperar un poco antes de borrar el mensaje de bienvenida
        await new Promise(resolve => setTimeout(resolve, 1500)); 
        
        cartaTextoElemento.textContent = ''; // Borrar el mensaje de espera

        // 5. Escribir la carta
        await escribirTexto(cartaTextoElemento, cartaCompleta, 45); // 45ms de velocidad

        // 6. Escribir la firma y el destello
        firmaElemento.classList.add('cursor');
        firmaElemento.style.opacity = 1; 

        // Escribimos el texto sin el corazón
        await escribirTexto(firmaElemento, firmaCompleta, 100); 

        // Añadimos el corazón en un nuevo span para animarlo
        const spanEmoji = document.createElement('span');
        spanEmoji.textContent = emojiFinal;
        firmaElemento.appendChild(spanEmoji);
        
        // Aplicamos el destello inmediatamente después
        spanEmoji.classList.add('destello');

        // 7. Detener la generación de partículas después de la animación de la carta
        clearInterval(particulasInterval);
    });

});
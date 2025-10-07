let move_speed = 3.5, gravity = 0.2;
let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');
let sound_point = new Audio('audios/cinnapoint.mp3');
let sound_die = new Audio('audios/cinnadie.mp3');
let background_audio = new Audio('audios/cats.mp3');
let inicio_audio = new Audio('audios/cinnainicio.mp3');
let medio_audio = new Audio('audios/kawa.mp3');


// Configurar el audio de fondo para que se reproduzca en bucle
background_audio.loop = true;
background_audio.volume = 0.6; // Ajusta el volumen si es necesario

// Iniciar el audio de fondo cuando el juego comienza
background_audio.play();

//Obtener propiedades del elemento para pájaros
let bird_props = bird.getBoundingClientRect();

// Este método devuelve la parte superior, derecha, inferior, izquierda, x, y, ancho y altura
let background = document.querySelector('.background').getBoundingClientRect();

let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

let game_state = 'Start';
img.style.display = 'none';
message.classList.add('messageStyle');

//Boton ajustes

// Función para mostrar el mensaje de opciones


// Función para mostrar el mensaje de inicio



document.addEventListener('keydown', (e) => {

    if (e.key == 'c' || e.key == 'r' && game_state != 'Play') {
        document.querySelectorAll('.pipe_sprite').forEach((e) => {
            e.remove();
        });
        img.style.display = 'block';
        bird.style.top = '40vh';
        game_state = 'Play';
        message.innerHTML = '';
        score_title.innerHTML = 'Puntuacion : ';
        score_val.innerHTML = '0';
        message.classList.remove('messageStyle');
        inicio_audio.play();
        play();
    }
});



function gameOver() {
    game_state = 'End'; // Cambia el estado del juego a 'End'
    message.innerHTML = `
        <p>Game Over</p>
        <div class="message-buttons">
            <button class="button" id="restart-button"><svg viewBox="0 0 512 512" class="svgIcon">
    <path d="M256,8C119.1,8,8,119.1,8,256c0,137,111.1,248,248,248c131.1,0,240.1-100.3,247.3-229.5c1.1-17.3-12.4-32.5-29.8-33.6
      c-17.5-1.2-32.5,12.4-33.6,29.8c-5.5,86.8-78.6,155.3-165.1,155.3c-91.7,0-166.1-74.4-166.1-166.1c0-91.7,74.4-166.1,166.1-166.1
      c39.1,0,76.6,13.8,105.8,38.6l-34.4,34.4c-15.2,15.2-4.4,41,17,41h115.5c13.3,0,24-10.7,24-24V32c0-21.4-25.9-32-41-17L394.7,83.5
      C353.1,50.7,305.8,32,256,32C119.1,32,8,143.1,8,280S119.1,512,256,512c137,0,248-111.1,248-248C504,119.1,392.9,8,256,8z"/>
  </svg></button>
        </div>
    `;
    animateDeath();
    message.classList.add('messageStyle');
    sound_die.play(); // Reproduce el sonido de fin del juego

    // Mostrar el botón de reinicio
    document.getElementById('restart-button').addEventListener('click', resetGame);
}



//animacion de caida
function animateDeath() {
    let rotation = 0;
    let fall_speed = 10; // Aumenta la velocidad de caída

    function fall() {
        if (rotation < 90) {
            rotation += 4; // Aumenta la rotación cada frame
        }
        bird.style.transform = `rotate(${rotation}deg)`; // Aplica la rotación
        bird.style.top = (parseFloat(bird.style.top) + fall_speed) + 'px'; // Aplica la caída
        bird_props = bird.getBoundingClientRect(); // Actualiza las propiedades del pájaro

        // Verifica si el pájaro ha tocado el suelo
        if (bird_props.bottom < background.bottom) {
            requestAnimationFrame(fall); // Continúa la animación si no ha tocado el suelo
        }
    }
    fall();
    //img.src = 'img/pum.png';
}


function resetGame() {
    // Limpia todos los pipes existentes
    document.querySelectorAll('.pipe_sprite').forEach((e) => e.remove());

    // Reinicia la posición del pájaro, imagen, rotación y puntaje
    img.style.display = 'block';
    bird.style.top = '40vh';
    bird.style.transform = 'rotate(0deg)'; // Reinicia la rotación
    bird_props = bird.getBoundingClientRect(); // Recalcula las propiedades del pájaro
    score_val.innerHTML = '0';

    // Limpia el mensaje y reinicia el estado del juego
    message.innerHTML = '';
    message.classList.remove('messageStyle');

    // Reinicia la velocidad vertical del pájaro
    bird_dy = 0;

    game_state = 'Play'; // Cambia el estado del juego

    inicio_audio.play(); // Reproduce el audio de inicio
    play(); // Reinicia el juego
}

function play() {
    let audio_played = false; // Variable para controlar la reproducción de medio_audio
    function move() {
        if (game_state != 'Play') return;

        let pipe_sprite = document.querySelectorAll('.pipe_sprite');
        pipe_sprite.forEach((element) => {
            let pipe_sprite_props = element.getBoundingClientRect();
            bird_props = bird.getBoundingClientRect();

            if (pipe_sprite_props.right <= 0) {
                element.remove();
            } else {
                if (bird_props.left < pipe_sprite_props.left + pipe_sprite_props.width && bird_props.left + bird_props.width > pipe_sprite_props.left && bird_props.top < pipe_sprite_props.top + pipe_sprite_props.height && bird_props.top + bird_props.height > pipe_sprite_props.top) {
                    gameOver();

                    return;
                } else {
                    if (pipe_sprite_props.right < bird_props.left && pipe_sprite_props.right + move_speed >= bird_props.left && element.increase_score == '1') {
                        
                        score_val.innerHTML = parseInt(score_val.innerHTML) + 1;
                        pipe_sprite.increase_score = true;

                        sound_point.play();


                        // Reproducir medio_audio al llegar a 5 puntos si no se ha reproducido aún
                        if (parseInt(score_val.innerHTML) === 5 && !audio_played) {
                            medio_audio.play();
                            audio_played = true;
                            medio_audio.volume = 0.9;
                        } // Evita que se reproduzca más de una vez
                    }
                    element.style.left = pipe_sprite_props.left - move_speed + 'px';
                }
            }
        });
        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    let bird_dy = 0;
    function apply_gravity() {
        if (game_state != 'Play') return;
        bird_dy = bird_dy + gravity;
        document.addEventListener('keydown', (e) => {
            if (e.key == 'ArrowUp' || e.key == ' ') {
                img.src = 'img/cinnaa2.png';
                bird_dy = -6.5;
                
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.key == 'ArrowUp' || e.key == ' ') {
                img.src = 'img/cinnaa.png';
            }
        });

        if (bird_props.top <= 0 || bird_props.bottom >= background.bottom) {
            game_state = 'End';
            message.style.left = '50vw';
            gameOver();
            // window.location.reload();
            message.classList.add('messageStyle');
            return;
        }
        bird.style.top = bird_props.top + bird_dy + 'px';
        bird_props = bird.getBoundingClientRect();
        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    let pipe_seperation = 0;

    let pipe_gap = 35;

    function create_pipe() {
        if (game_state != 'Play') return;

        if (pipe_seperation > 115) {
            pipe_seperation = 0;

            let pipe_posi = Math.floor(Math.random() * 43) + 8;
            let pipe_sprite_inv = document.createElement('div');
            pipe_sprite_inv.className = 'pipe_sprite';
            pipe_sprite_inv.style.top = pipe_posi - 70 + 'vh';
            pipe_sprite_inv.style.left = '100vw';

            document.body.appendChild(pipe_sprite_inv);
            let pipe_sprite = document.createElement('div');
            pipe_sprite.className = 'pipe_sprite';
            pipe_sprite.style.top = pipe_posi + pipe_gap + 'vh';
            pipe_sprite.style.left = '100vw';
            pipe_sprite.increase_score = '1';

            document.body.appendChild(pipe_sprite);
        }
        pipe_seperation++;
        requestAnimationFrame(create_pipe);
    }
    requestAnimationFrame(create_pipe);
}

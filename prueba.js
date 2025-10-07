// Configuración del juego
let moveSpeed = 1.9;
let gravity = 0.2;
let pipeGap = 35;
let pipeSeparation = 115;
let birdSize = 30;
let birdJump = -7.6;

// Elementos del juego
let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');
let pipes = document.querySelectorAll('.pipe_sprite');
let scoreVal = document.querySelector('.score_val');
let scoreTitle = document.querySelector('.score_title');
let message = document.querySelector('.message');
let background = document.querySelector('.background');

// Audio
let soundPoint = new Audio('audios/cinnapoint.mp3');
let soundDie = new Audio('audios/cinnadie.mp3');
let backgroundAudio = new Audio('audios/cat.mp3');
let inicioAudio = new Audio('audios/cinnainicio.mp3');

// Estado del juego
let gameState = 'Start';
let birdDY = 0;
let score = 0;

// Funciones
function showOptionsMessage() {
  const messageDiv = document.getElementById('message');
  messageDiv.innerHTML = `
    <h3>Opciones</h3>
    <p>Aquí van las opciones o la información que deseas mostrar.</p>
    <button id="back-button">Volver</button>
  `;
  document.getElementById('back-button').addEventListener('click', () => {
    showStartMessage();
  });
}

function showStartMessage() {
  const messageDiv = document.getElementById('message');
  messageDiv.innerHTML = `
    <h3>FlappyCinna</h3>
    <p>Presiona el botón para más opciones</p>
    <button id="show-options">Opciones</button>
  `;
  document.getElementById('show-options').addEventListener('click', () => {
    showOptionsMessage();
  });
}

function gameOver() {
  gameState = 'End';
  message.innerHTML = `
    <p>Game Over</p>
    <div class="message-buttons">
      <button id="restart-button">Reiniciar</button>
      <button id="main-menu-button">Menu</button>
    </div>
  `;
  animateDeath();
  message.classList.add('messageStyle');
  soundDie.play();
  document.getElementById('restart-button').addEventListener('click', resetGame);
  document.getElementById('main-menu-button').addEventListener('click', showStartMessage);
}

function animateDeath() {
  let rotation = 0;
  let fallSpeed = 3;
  function fall() {
    if (rotation < 90) {
      rotation += 4;
    }
    bird.style.transform = `rotate(${rotation}deg)`;
    bird.style.top = (parseFloat(bird.style.top) + fallSpeed) + 'px';
    birdDY = bird.getBoundingClientRect();
    if (birdDY.bottom < background.getBoundingClientRect().bottom) {
      requestAnimationFrame(fall);
    }
  }
  fall();
}

function resetGame() {
  pipes.forEach((pipe) => {
    pipe.remove();
  });
  bird.style.top = '40vh';
  bird.style.transform = 'rotate(0deg)';
  birdDY = bird.getBoundingClientRect();
  score = 0;
  scoreVal.innerHTML = '0';
  message.innerHTML = '';
  message.classList.remove('messageStyle');
  gameState = 'Play';
  inicioAudio.play();
  play();
}

function play() {
  function move() {
    if (gameState != 'Play') return;
    pipes.forEach((pipe) => {
      let pipeProps = pipe.getBoundingClientRect();
      birdDY = bird.getBoundingClientRect();
      if (pipeProps.right <= 0) {
        pipe.remove();
      } else {
        if (birdDY.left < pipeProps.left + pipeProps.width && birdDY.left + birdSize > pipeProps.left && birdDY.top < pipeProps.top + pipeProps.height && birdDY.top + birdSize > pipeProps.top) {
          gameOver();
          return;
        } else {
          if (pipeProps.right < birdDY.left && pipeProps.right + moveSpeed >= birdDY.left && pipe.increaseScore == '1') {
            score++;
            scoreVal.innerHTML = score;
            soundPoint.play();
          }
          pipe.style.left = pipeProps.left - moveSpeed + 'px';
        }
      }
    });
    requestAnimationFrame(move);
  }
  requestAnimationFrame(move);
  function applyGravity() {
    if (gameState != 'Play') return;
    birdDY = birdDY + gravity;
    document.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowUp' || e.key == ' ') {
        img.src = 'img/cinnaa2.png';
        birdDY = birdJump;
      }
    });
    document.addEventListener('keyup', (e) => {
      if (e.key == 'ArrowUp' || e.key == ' ') {
        img.src = 'img/cinnaa1.png';
      }
    });
    bird.style.top = birdDY + 'px';
    if (birdDY + birdSize > background.getBoundingClientRect().bottom) {
      gameOver();
    }
    requestAnimationFrame(applyGravity);
  }
  requestAnimationFrame(applyGravity);
}

function generatePipes() {
  let pipe = document.createElement('div');
  pipe.className = 'pipe_sprite';
  pipe.style.top = Math.floor(Math.random() * (background.getBoundingClientRect().height - pipeGap)) + 'px';
  pipe.style.left = background.getBoundingClientRect().width + 'px';
  pipe.increaseScore = '1';
  background.appendChild(pipe);
  setTimeout(generatePipes, pipeSeparation);
}

// Inicializar el juego
showStartMessage();
inicioAudio.play();
backgroundAudio.loop = true;
backgroundAudio.play();

// Event listeners
document.addEventListener('keydown', (e) => {
  if (e.key == 'ArrowUp' || e.key == ' ') {
    if (gameState == 'Start') {
      gameState = 'Play';
      play();
      generatePipes();
    } else if (gameState == 'Play') {
      img.src = 'img/cinnaa2.png';
      birdDY = birdJump;
    }
  }
});

document.addEventListener('keyup', (e) => {
  if (e.key == 'ArrowUp' || e.key == ' ') {
    img.src = 'img/cinnaa1.png';
  }
});
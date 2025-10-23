// ANIMACION MENU
let listElements = document.querySelectorAll('.list__button--click');

listElements.forEach(listElement => {
  listElement.addEventListener('click', () => {
    listElement.classList.toggle('arrow');
    let height = 0;
    let menu = listElement.nextElementSibling;
    if (menu.clientHeight == 0) {
      height = menu.scrollHeight;
    }
    menu.style.height = `${height}px`;
  });
});

// SECCIÓN DE CONTENIDO
const contenido = document.getElementById("contenido");
const btnInicio = document.getElementById("btnInicio");
const btnNotificaciones = document.getElementById("btnNotificaciones");
const btnCelular = document.getElementById("btnCelular");
const btnSoporte = document.getElementById("btnSoporte");
const btnImagenes = document.getElementById("btnImagenes");
const btnVideo = document.getElementById("btnVideo");
const btnCalculadora = document.getElementById("btnCalculadora");

// INICIO
btnInicio.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = `<h1 class="bienvenida">Bienvenid@ a mi proyecto, Dylan Solares</h1>`;
});

// NOTIFICACIONES
btnNotificaciones.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = `<h1 class="bienvenida">BORRADOR PARA PROYECTO FINAL pág.3</h1>`;
});

// CELULAR
btnCelular.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = `<h1 class="bienvenida">BORRADOR PARA PROYECTO FINAL pág.1</h1>`;
});

// SOPORTE
btnSoporte.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = `<h1 class="bienvenida">BORRADOR PARA PROYECTO FINAL pág.2</h1>`;
});


// IMÁGENES
btnImagenes.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = "<h2>Galería de Pikachu</h2>";
  for (let i = 1; i <= 10; i++) {
    let img = document.createElement("img");
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png`;
    contenido.appendChild(img);
  }
});

// VIDEO
btnVideo.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = "<h2>Video de ¡Pikachu vs. Eevee!</h2>";
  contenido.innerHTML += `
  <iframe width="560" height="315" src="https://www.youtube.com/embed/qXVvcrxkOLM?si=fxcsOJhjjxpaCybz" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
});

btnCalculadora.addEventListener("click", (e) => {
  e.preventDefault();
  contenido.innerHTML = `
    <h2>Calculadora Básica</h2>
    <div class="calculadora">
      <input type="text" id="pantalla" readonly>
      <div class="grid">
        <button>7</button><button>8</button><button>9</button><button>/</button>
        <button>4</button><button>5</button><button>6</button><button>*</button>
        <button>1</button><button>2</button><button>3</button><button>-</button>
        <button>0</button><button>.</button><button>=</button><button>+</button>
        <button id="limpiar">C</button>
      </div>
    </div>
  `;

  const pantalla = document.getElementById("pantalla");
  const botones = contenido.querySelectorAll(".calculadora button");

  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      const valor = btn.textContent;

      if (valor === "C") {
        pantalla.value = "";
      } else if (valor === "=") {
        try {
          pantalla.value = eval(pantalla.value);
        } catch {
          pantalla.value = "Error";
        }
      } else {
        pantalla.value += valor;
      }
    });
  });
});

// CERRAR SESIÓN
const btnCerrarSesion = document.getElementById("btnCerrarSesion");

if (btnCerrarSesion) {
  btnCerrarSesion.addEventListener("click", (e) => {
    e.preventDefault();
    // Aquí puedes limpiar datos del usuario o sesión si fuera necesario
    alert("Sesión cerrada correctamente. Hasta pronto!");
    // Redirige a la página deseada (por ejemplo, login.html)
    window.location.href = "../index.html";
  });
}

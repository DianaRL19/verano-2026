// —————————————————————————————————————————————
//         VERANO 2026 — main.js
//         La pandilla · Ocho planes que no se aplazan
// —————————————————————————————————————————————

const PLANES = {
    1: {
        emoji:       '🏊',
        titulo:      'Día de Piscina',
        descripcion: 'Flotamos, salpicamos, nos tiramos de espaldas y no salimos hasta que los dedos se arruguen. Sin crema, sin vergüenza, sin reloj. Este plan se puede repetir tantas veces como queramos y nadie va a protestar.',
        tags:        ['💧 Agua a tope', '☀️ Sol garantizado', '🔁 Se puede repetir', '🍦 Heladito al salir'],
        numero:      'Plan 01'
    },
    2: {
        emoji:       '🌾',
        titulo:      'Día de Campo',
        descripcion: 'Manta en el suelo, comida en tupper, fruta fría y sombra si la encontramos. Juegos, música de fondo y nadie mirando el reloj. El campo en verano pega diferente cuando estás con los de siempre.',
        tags:        ['🧺 Picnic con todo', '🌳 Sombra de árbol', '🏐 Juegos varios', '🍉 Sandía obligatoria'],
        numero:      'Plan 02'
    },
    3: {
        emoji:       '🧭',
        titulo:      'Explorar Sitios Nuevos',
        descripcion: 'Elegimos un pueblo, una ruta o un rincón que ninguno conozca y lo descubrimos todos juntos. Sin saber qué nos vamos a encontrar. Con suerte, sin cobertura. Con seguridad, con anécdota para contar.',
        tags:        ['📍 Destino sorpresa', '📸 Fotos de todo', '🗺️ A la aventura', '🚗 Road trip mode'],
        numero:      'Plan 03'
    },
    4: {
        emoji:       '🛍️',
        titulo:      'Viaje a Málaga',
        descripcion: 'Capital, tiendas, callejuelas del centro y lo que surja. Podemos ir de shopping, a explorar el Casco Antiguo, a la Malagueta o a las tres. El plan lo decidimos en el camino. Las tapas van incluidas.',
        tags:        ['🏙️ Ciudad total', '🛍️ De tiendas', '🍤 Tapas por el centro', '🌊 Playa de propina'],
        numero:      'Plan 04'
    },
    5: {
        emoji:       '💦',
        titulo:      'Batalla de Pistolas de Agua',
        descripcion: 'Equipos, pistolas, globos de agua y sin cuartel. Todo el parque es el campo de batalla. Reglas: nadie escapa seco. El equipo perdedor paga los helados de todos. Se admiten trampas a medias.',
        tags:        ['🔫 Pistolas de agua', '💥 Equipos sorteo', '🍦 El que pierde paga', '😂 Caos garantizado'],
        numero:      'Plan 05'
    },
    6: {
        emoji:       '🏖️',
        titulo:      'Día de Playa',
        descripcion: 'Arena, olas y la sensación de que el tiempo no existe. Nos tiramos al agua, nos tumbamos, volvemos a tirarnos. Palas, voleibol o simplemente estar. El verano más clásico con la mejor compañía.',
        tags:        ['🌊 Olas y a mojarse', '🏐 Palas o voleibol', '🕶️ Gafas de sol', '🌅 Hasta que cierre la playa'],
        numero:      'Plan 06'
    },
    7: {
        emoji:       '🍖',
        titulo:      'Barbacoa de Verano',
        descripcion: 'Carbón, pinchitos, carne al fuego y música a todo volumen. Cada uno se encarga de algo. El que no sabe cocinar pela la cebolla y vigila que no se quemen. Lo que sobra también está bueno.',
        tags:        ['🔥 Fuego encendido', '🎵 Música a tope', '👨‍🍳 Todos cocinamos', '🌽 Mazorca incluida'],
        numero:      'Plan 07'
    },
    8: {
        emoji:       '🌅',
        titulo:      'Atardecer con Picnic',
        descripcion: 'Buscamos el sitio con mejor vista, llegamos antes de que empiece y nos quedamos hasta que salgan las estrellas. Snacks, algo frío para beber, el cielo haciéndolo todo y nadie con prisa por irse.',
        tags:        ['📍 Sitio con vistas', '🍹 Bebidas frías', '⭐ Hasta las estrellas', '📸 Las mejores fotos'],
        numero:      'Plan 08'
    }
};

// Registro de planes descubiertos
let planesDescubiertos = new Set();
let planActual         = null;

// —————————————————————————————————————————————
//              INICIAR AVENTURA
// —————————————————————————————————————————————

function iniciarAventura() {
    const splash     = document.getElementById('splash-screen');
    const transicion = document.getElementById('transition-screen');
    const mapa       = document.getElementById('map-screen');

    // Fade out del splash
    splash.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    splash.style.opacity    = '0';
    splash.style.transform  = 'scale(1.04)';

    setTimeout(() => {
        splash.classList.add('oculto');
        transicion.classList.remove('oculto');

        // Después de ~2.2s mostramos el mapa
        setTimeout(() => {
            transicion.style.transition = 'opacity 0.5s ease';
            transicion.style.opacity    = '0';

            setTimeout(() => {
                transicion.classList.add('oculto');
                mapa.classList.remove('oculto');

                mapa.style.opacity    = '0';
                mapa.style.transition = 'opacity 0.6s ease';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        mapa.style.opacity = '1';
                    });
                });
            }, 500);
        }, 2200);
    }, 800);
}

// —————————————————————————————————————————————
//              MOSTRAR PLAN
// —————————————————————————————————————————————

function mostrarPlan(idPlan) {
    const plan  = PLANES[idPlan];
    const popup = document.getElementById('plan-popup');

    planActual = idPlan;

    document.getElementById('popup-emoji').textContent       = plan.emoji;
    document.getElementById('popup-numero').textContent      = plan.numero;
    document.getElementById('popup-titulo').textContent      = plan.titulo;
    document.getElementById('popup-descripcion').textContent = plan.descripcion;

    // Tags
    const contenedorTags = document.getElementById('popup-tags');
    contenedorTags.innerHTML = '';
    plan.tags.forEach(t => {
        const tag     = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = t;
        contenedorTags.appendChild(tag);
    });

    popup.classList.remove('oculto');
}

// —————————————————————————————————————————————
//              MARCAR Y CERRAR
// —————————————————————————————————————————————

function marcarYCerrar() {
    if (planActual !== null) {
        const parada = document.getElementById(`parada-${planActual}`);
        if (parada) parada.classList.add('visitada');

        planesDescubiertos.add(planActual);
        actualizarContador();

        // Si ha descubierto todos los planes → popup final
        if (planesDescubiertos.size === Object.keys(PLANES).length) {
            setTimeout(() => {
                cerrarPopup();
                setTimeout(mostrarFinal, 350);
            }, 400);
            return;
        }
    }

    cerrarPopup();
}

// —————————————————————————————————————————————
//              CERRAR POPUP
// —————————————————————————————————————————————

function cerrarPopup() {
    document.getElementById('plan-popup').classList.add('oculto');
    planActual = null;
}

// —————————————————————————————————————————————
//              POPUP FINAL
// —————————————————————————————————————————————

function mostrarFinal() {
    document.getElementById('popup-final').classList.remove('oculto');
    lanzarConfeti();
}

function cerrarFinal() {
    document.getElementById('popup-final').classList.add('oculto');
}

// —————————————————————————————————————————————
//              CONTADOR
// —————————————————————————————————————————————

function actualizarContador() {
    document.getElementById('contador-num').textContent = planesDescubiertos.size;
}

// —————————————————————————————————————————————
//              PARTÍCULAS (destellos de sol)
// —————————————————————————————————————————————

function crearParticulas() {
    const contenedor = document.getElementById('particulas-container');
    const total      = 22;

    for (let i = 0; i < total; i++) {
        const p = document.createElement('div');
        p.classList.add('particula');

        const tamaño   = Math.random() * 5 + 2;     // → Entre 2px y 7px
        const posX     = Math.random() * 100;        // → Posición horizontal aleatoria
        const duracion = Math.random() * 9 + 5;      // → Entre 5s y 14s
        const retraso  = Math.random() * 12;         // → Retraso inicial aleatorio

        p.style.cssText = `
            width:  ${tamaño}px;
            height: ${tamaño}px;
            left:   ${posX}%;
            bottom: ${Math.random() * 25}%;
            animation-duration:  ${duracion}s;
            animation-delay:    -${retraso}s;
        `;

        contenedor.appendChild(p);
    }
}

// —————————————————————————————————————————————
//              CONFETI FINAL (veraniego)
// —————————————————————————————————————————————

function lanzarConfeti() {
    const emojis = ['☀️', '🌊', '🍦', '💦', '🌺', '⭐', '🎉', '🏖️', '🌴', '🔥', '🍹', '✨'];
    const total  = 42;

    if (!document.getElementById('confeti-style')) {
        const style       = document.createElement('style');
        style.id          = 'confeti-style';
        style.textContent = `
            @keyframes caer-confeti {
                0%   { transform: translateY(0)     rotate(0deg)    scale(1);   opacity: 0.95; }
                100% { transform: translateY(110vh) rotate(720deg)  scale(0.3); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    for (let i = 0; i < total; i++) {
        setTimeout(() => {
            const el       = document.createElement('div');
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            Object.assign(el.style, {
                position:      'fixed',
                top:           '-30px',
                left:          `${Math.random() * 100}%`,
                fontSize:      `${Math.random() * 1.2 + 0.8}rem`,
                zIndex:        '9999',
                pointerEvents: 'none',
                animation:     `caer-confeti ${Math.random() * 2.2 + 2}s ease-in forwards`,
                opacity:       '0.95'
            });

            document.body.appendChild(el);
            el.addEventListener('animationend', () => el.remove());
        }, i * 80);
    }
}

// —————————————————————————————————————————————
//              INICIALIZACIÓN
// —————————————————————————————————————————————

document.addEventListener('DOMContentLoaded', () => {
    crearParticulas();
    actualizarContador();
});

/* =============================================
   VARIABLES GLOBALES
============================================= */
const fechaEvento = new Date('2026-02-14T15:00:00');
let intervaloContador = null;
let confirmacionGuardada = false;

// Variables para el carrusel
let slideActual = 0;
let intervaloCarrusel = null;

/* =============================================
   INICIALIZACIÓN AL CARGAR LA PÁGINA
============================================= */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Invitación de Erick Andre cargada correctamente');
    
    // Iniciar carrusel automático
    iniciarCarruselAutomatico();
    
    // Configurar indicadores del carrusel
    configurarIndicadores();
    
    // Verificar si hay confirmación previa guardada
    verificarConfirmacionPrevia();
    
    // Agregar animaciones de entrada a las tarjetas
    aplicarAnimacionesEntrada();
    
    // Log de bienvenida en consola
    mostrarMensajeConsola();
});

/* =============================================
   FUNCIONES DEL CARRUSEL
============================================= */
function iniciarCarruselAutomatico() {
    // Cambiar foto cada 4 segundos
    intervaloCarrusel = setInterval(() => {
        cambiarFoto(1);
    }, 4000);
}

function detenerCarruselAutomatico() {
    if (intervaloCarrusel) {
        clearInterval(intervaloCarrusel);
        intervaloCarrusel = null;
    }
}

function reiniciarCarruselAutomatico() {
    detenerCarruselAutomatico();
    iniciarCarruselAutomatico();
}

function cambiarFoto(direccion) {
    const fotosPortada = document.querySelectorAll('#portada .foto-item');
    const indicadores = document.querySelectorAll('#portada .indicador');
    
    if (fotosPortada.length === 0) return;
    
    // Remover clase active de la foto actual
    fotosPortada[slideActual].classList.remove('active');
    indicadores[slideActual].classList.remove('active');
    
    // Calcular nuevo índice
    slideActual = slideActual + direccion;
    
    // Loop circular
    if (slideActual >= fotosPortada.length) {
        slideActual = 0;
    } else if (slideActual < 0) {
        slideActual = fotosPortada.length - 1;
    }
    
    // Agregar clase active a la nueva foto
    fotosPortada[slideActual].classList.add('active');
    indicadores[slideActual].classList.add('active');
    
    // Mover el carrusel
    const carrusel = document.querySelector('#portada .carrusel-fotos');
    carrusel.style.transform = `translateX(-${slideActual * 100}%)`;
    
    // Reiniciar el temporizador automático
    reiniciarCarruselAutomatico();
}

function configurarIndicadores() {
    const indicadores = document.querySelectorAll('#portada .indicador');
    
    indicadores.forEach((indicador, index) => {
        indicador.addEventListener('click', () => {
            const diferencia = index - slideActual;
            cambiarFoto(diferencia);
        });
    });
}

/* =============================================
   CARRUSEL DE BIENVENIDA (Automático)
============================================= */
let slideActualBienvenida = 0;
let intervaloCarruselBienvenida = null;

function iniciarCarruselBienvenida() {
    const fotosBienvenida = document.querySelectorAll('.foto-bienvenida-item');
    
    if (fotosBienvenida.length === 0) return;
    
    intervaloCarruselBienvenida = setInterval(() => {
        fotosBienvenida[slideActualBienvenida].classList.remove('active');
        
        slideActualBienvenida = (slideActualBienvenida + 1) % fotosBienvenida.length;
        
        fotosBienvenida[slideActualBienvenida].classList.add('active');
    }, 3500);
}

function detenerCarruselBienvenida() {
    if (intervaloCarruselBienvenida) {
        clearInterval(intervaloCarruselBienvenida);
        intervaloCarruselBienvenida = null;
    }
}

/* =============================================
   FUNCIÓN: ABRIR INVITACIÓN
============================================= */
function abrirInvitacion() {
    const portada = document.getElementById('portada');
    const contenido = document.getElementById('contenido');
    
    // Detener carrusel de portada
    detenerCarruselAutomatico();
    
    // Animación de salida de la portada
    portada.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    portada.style.opacity = '0';
    portada.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        portada.classList.add('d-none');
        contenido.classList.remove('d-none');
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Animación de entrada del contenido
        contenido.style.opacity = '0';
        setTimeout(() => {
            contenido.style.transition = 'opacity 0.8s ease';
            contenido.style.opacity = '1';
            
            // Iniciar contador regresivo
            iniciarContador();
            
            // Iniciar carrusel de bienvenida
            iniciarCarruselBienvenida();
            
            // Reproducir confetti de bienvenida
            setTimeout(() => lanzarConfetti(), 600);
            
            // Aplicar animaciones escalonadas a las tarjetas
            aplicarAnimacionesEscalonadas();
            
            // Agregar efectos interactivos adicionales
            agregarEfectosInteractivos();
            
            // Activar animación de iconos flotantes
            activarIconosFlotantes();
        }, 50);
    }, 800);
}

/* =============================================
   FUNCIÓN: ACTIVAR ICONOS FLOTANTES
============================================= */
function activarIconosFlotantes() {
    const iconosFlotantes = document.querySelectorAll('.icono-flotante');
    
    iconosFlotantes.forEach((icono, index) => {
        // Agregar efecto de aparición escalonada
        icono.style.opacity = '0';
        setTimeout(() => {
            icono.style.transition = 'opacity 1.5s ease, transform 0.5s ease';
            icono.style.opacity = '0.15';
        }, index * 100);
        
        // Agregar efecto hover individual
        icono.addEventListener('mouseenter', function() {
            this.style.opacity = '0.5';
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.filter = 'drop-shadow(0 10px 25px rgba(255, 215, 0, 0.6))';
        });
        
        icono.addEventListener('mouseleave', function() {
            this.style.opacity = '0.15';
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.filter = 'drop-shadow(0 5px 10px rgba(0, 71, 171, 0.2))';
        });
    });
}

/* =============================================
   FUNCIÓN: APLICAR ANIMACIONES ESCALONADAS
============================================= */
function aplicarAnimacionesEscalonadas() {
    const tarjetas = document.querySelectorAll('.tarjeta-personalizada');
    
    tarjetas.forEach((tarjeta, index) => {
        tarjeta.style.opacity = '0';
        tarjeta.style.transform = 'translateY(60px)';
        tarjeta.style.animationDelay = `${index * 0.2}s`;
        
        setTimeout(() => {
            tarjeta.style.transition = 'opacity 1s ease, transform 1s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

/* =============================================
   FUNCIÓN: AGREGAR EFECTOS INTERACTIVOS
============================================= */
function agregarEfectosInteractivos() {
    // Efecto de brillo en iconos al hacer hover
    const iconos = document.querySelectorAll('.detalle-icono i, .icono-tarjeta i');
    iconos.forEach(icono => {
        icono.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.4) rotate(20deg)';
            this.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
        
        icono.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Efecto de pulso en botones de confirmación
    const botonesConfirmar = document.querySelectorAll('.btn-confirmar');
    botonesConfirmar.forEach(boton => {
        boton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease';
        });
        
        boton.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Efecto de ondas en las tarjetas al hacer clic
    const tarjetas = document.querySelectorAll('.tarjeta-personalizada');
    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* =============================================
   FUNCIÓN: APLICAR ANIMACIONES DE ENTRADA
============================================= */
function aplicarAnimacionesEntrada() {
    const elementos = document.querySelectorAll('.portada-card, .foto-marco');
    elementos.forEach(elemento => {
        elemento.classList.add('animate-entrance');
    });
}

/* =============================================
   FUNCIÓN: VOLVER A PORTADA
============================================= */
function volverPortada() {
    const portada = document.getElementById('portada');
    const contenido = document.getElementById('contenido');
    
    // Detener el contador
    if (intervaloContador) {
        clearInterval(intervaloContador);
        intervaloContador = null;
    }
    
    // Detener carrusel de bienvenida
    detenerCarruselBienvenida();
    
    // Animación de salida del contenido
    contenido.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    contenido.style.opacity = '0';
    contenido.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        contenido.classList.add('d-none');
        portada.classList.remove('d-none');
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Animación de entrada de la portada
        portada.style.opacity = '0';
        portada.style.transform = 'scale(0.9)';
        setTimeout(() => {
            portada.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            portada.style.opacity = '1';
            portada.style.transform = 'scale(1)';
            
            // Reiniciar carrusel de portada
            reiniciarCarruselAutomatico();
        }, 50);
    }, 800);
}

/* =============================================
   FUNCIÓN: CONTADOR REGRESIVO
============================================= */
function iniciarContador() {
    if (intervaloContador) {
        clearInterval(intervaloContador);
    }
    
    function actualizarContador() {
        const ahora = new Date().getTime();
        const diferencia = fechaEvento.getTime() - ahora;
        
        if (diferencia <= 0) {
            mostrarMensajeEventoPasado();
            if (intervaloContador) {
                clearInterval(intervaloContador);
            }
            return;
        }
        
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);
        
        actualizarNumeroConAnimacion('dias', dias);
        actualizarNumeroConAnimacion('horas', horas);
        actualizarNumeroConAnimacion('minutos', minutos);
        actualizarNumeroConAnimacion('segundos', segundos);
    }
    
    actualizarContador();
    intervaloContador = setInterval(actualizarContador, 1000);
}

/* =============================================
   FUNCIÓN: ACTUALIZAR NÚMERO CON ANIMACIÓN
============================================= */
function actualizarNumeroConAnimacion(id, nuevoValor) {
    const elemento = document.getElementById(id);
    if (!elemento) return;
    
    const valorActual = parseInt(elemento.textContent) || 0;
    const nuevoTexto = nuevoValor.toString().padStart(2, '0');
    
    if (valorActual !== nuevoValor) {
        elemento.style.transform = 'scale(1.3) rotate(5deg)';
        elemento.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        setTimeout(() => {
            elemento.textContent = nuevoTexto;
            elemento.style.transform = 'scale(1) rotate(0deg)';
        }, 150);
    } else {
        elemento.textContent = nuevoTexto;
    }
}

/* =============================================
   FUNCIÓN: MOSTRAR MENSAJE EVENTO PASADO
============================================= */
function mostrarMensajeEventoPasado() {
    const contadorWrapper = document.querySelector('.contador-wrapper');
    if (!contadorWrapper) return;
    
    const hoy = new Date();
    const esHoy = hoy.toDateString() === fechaEvento.toDateString();
    
    if (esHoy) {
        contadorWrapper.innerHTML = `
            <div class="text-center py-5">
                <div style="font-size: 6rem;" class="mb-4">🎉</div>
                <h3 class="mb-4" style="color: white; font-size: 3rem; font-weight: 900;">¡El Gran Día Es Hoy!</h3>
                <p style="font-size: 1.5rem; color: rgba(255,255,255,0.95); font-weight: 700;">
                    La celebración está en curso
                </p>
                <div style="background: rgba(255,255,255,0.25); padding: 20px 40px; border-radius: 60px; display: inline-block; margin-top: 25px; border: 3px solid rgba(255,215,0,0.8);">
                    <i class="bi bi-clock-history me-2"></i>
                    Comenzó a las 15:00 hrs
                </div>
            </div>
        `;
    } else {
        contadorWrapper.innerHTML = `
            <div class="text-center py-5">
                <div style="font-size: 6rem;" class="mb-4">🎂</div>
                <h3 class="mb-4" style="color: white; font-size: 3rem; font-weight: 900;">¡Celebración Realizada!</h3>
                <p style="font-size: 1.5rem; color: rgba(255,255,255,0.95); font-weight: 700;">
                    El primer año de Erick Andre ha sido celebrado
                </p>
                <div style="background: rgba(255,255,255,0.25); padding: 20px 40px; border-radius: 60px; display: inline-block; margin-top: 25px; border: 3px solid rgba(255,215,0,0.8);">
                    <i class="bi bi-calendar-check me-2"></i>
                    14 de Febrero 2026
                </div>
            </div>
        `;
    }
}

/* =============================================
   FUNCIÓN: CONFIRMAR ASISTENCIA
============================================= */
function confirmarAsistencia(respuesta) {
    const mensajeDiv = document.getElementById('mensajeConfirmacion');
    if (!mensajeDiv) return;
    
    confirmacionGuardada = true;
    
    if (respuesta === 'si') {
        mensajeDiv.innerHTML = `
            <i class="bi bi-check-circle-fill me-2"></i>
            <strong>¡Perfecto!</strong> Ahora serás redirigido a WhatsApp para enviar tu confirmación. 
            <br><small class="mt-2 d-block">Presiona el botón de abajo para continuar.</small>
        `;
        mensajeDiv.className = 'mensaje-confirmacion-respuesta exito show';
        
        const btnWhatsApp = document.createElement('button');
        btnWhatsApp.className = 'btn btn-whatsapp mt-3';
        btnWhatsApp.style.fontSize = '1.1rem';
        btnWhatsApp.style.padding = '12px 30px';
        btnWhatsApp.innerHTML = '<i class="bi bi-whatsapp me-2"></i>Enviar Confirmación por WhatsApp';
        btnWhatsApp.onclick = function() {
            enviarConfirmacionWhatsApp('si');
        };
        mensajeDiv.appendChild(btnWhatsApp);
        
        setTimeout(() => lanzarConfetti(), 300);
        
    } else {
        mensajeDiv.innerHTML = `
            <i class="bi bi-info-circle-fill me-2"></i>
            <strong>Entendido.</strong> Lamentamos que no puedas asistir. 
            Serás redirigido a WhatsApp para confirmar tu ausencia.
            <br><small class="mt-2 d-block">Presiona el botón de abajo para continuar.</small>
        `;
        mensajeDiv.className = 'mensaje-confirmacion-respuesta info show';
        
        const btnWhatsApp = document.createElement('button');
        btnWhatsApp.className = 'btn btn-whatsapp mt-3';
        btnWhatsApp.style.fontSize = '1.1rem';
        btnWhatsApp.style.padding = '12px 30px';
        btnWhatsApp.innerHTML = '<i class="bi bi-whatsapp me-2"></i>Enviar No Confirmación por WhatsApp';
        btnWhatsApp.onclick = function() {
            enviarConfirmacionWhatsApp('no');
        };
        mensajeDiv.appendChild(btnWhatsApp);
    }
    
    setTimeout(() => {
        mensajeDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

/* =============================================
   FUNCIÓN: ENVIAR CONFIRMACIÓN POR WHATSAPP
============================================= */
function enviarConfirmacionWhatsApp(tipo) {
    const numeroMama = '56920714213';
    const numeroPapa = '56932047833';
    const numeroDestino = numeroMama;
    
    let mensaje = '';
    
    if (tipo === 'si') {
        mensaje = '¡Hola! 🎉 Confirmo mi asistencia al primer cumpleaños de Erick Andre el 14 de febrero de 2026. ¡Nos vemos ahí! 👑🎂';
    } else {
        mensaje = 'Hola. Lamentablemente no podré asistir al cumpleaños de Erick Andre el 14 de febrero de 2026. Les envío un abrazo. 💙';
    }
    
    const urlWhatsApp = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsApp, '_blank');
    
    const mensajeDiv = document.getElementById('mensajeConfirmacion');
    setTimeout(() => {
        if (tipo === 'si') {
            mensajeDiv.innerHTML = `
                <i class="bi bi-check-circle-fill me-2"></i>
                <strong>¡Confirmación enviada!</strong> Gracias por confirmar tu asistencia. 
                ¡Te esperamos con ansias! 🎉
            `;
            mensajeDiv.className = 'mensaje-confirmacion-respuesta exito show';
        } else {
            mensajeDiv.innerHTML = `
                <i class="bi bi-info-circle-fill me-2"></i>
                <strong>Mensaje enviado.</strong> Gracias por avisarnos. 
                ¡Esperamos verte en futuras celebraciones! 💙
            `;
            mensajeDiv.className = 'mensaje-confirmacion-respuesta info show';
        }
    }, 1000);
    
    setTimeout(() => {
        mensajeDiv.classList.remove('show');
    }, 9000);
}

/* =============================================
   FUNCIÓN: VERIFICAR CONFIRMACIÓN PREVIA
============================================= */
function verificarConfirmacionPrevia() {
    confirmacionGuardada = false;
}

/* =============================================
   FUNCIÓN: COMPARTIR POR WHATSAPP
============================================= */
function compartirWhatsApp() {
    const titulo = 'Invitación al Primer Cumpleaños de Erick Andre';
    const mensaje = '¡Ven a celebrar conmigo mi primer añito! 🎂👑';
    const url = window.location.href;
    const textoCompleto = `${titulo}\n\n${mensaje}\n\n${url}`;
    
    const urlWhatsApp = `https://wa.me/?text=${encodeURIComponent(textoCompleto)}`;
    window.open(urlWhatsApp, '_blank', 'width=600,height=400');
}

/* =============================================
   FUNCIÓN: COMPARTIR EN FACEBOOK
============================================= */
function compartirFacebook() {
    const url = window.location.href;
    const urlFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(urlFacebook, '_blank', 'width=600,height=400');
}

/* =============================================
   FUNCIÓN: COPIAR ENLACE
============================================= */
function copiarEnlace() {
    const url = window.location.href;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url)
            .then(() => {
                mostrarMensajeCopiado();
            })
            .catch(err => {
                console.error('Error al copiar:', err);
                copiarEnlaceFallback(url);
            });
    } else {
        copiarEnlaceFallback(url);
    }
}

/* =============================================
   FUNCIÓN: COPIAR ENLACE (MÉTODO ALTERNATIVO)
============================================= */
function copiarEnlaceFallback(texto) {
    const textarea = document.createElement('textarea');
    textarea.value = texto;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        mostrarMensajeCopiado();
    } catch (err) {
        console.error('Error al copiar:', err);
        alert('No se pudo copiar el enlace. Por favor, cópialo manualmente.');
    }
    
    document.body.removeChild(textarea);
}

/* =============================================
   FUNCIÓN: MOSTRAR MENSAJE DE ENLACE COPIADO
============================================= */
function mostrarMensajeCopiado() {
    const mensaje = document.getElementById('mensajeCopiado');
    if (!mensaje) return;
    
    mensaje.classList.add('show');
    
    setTimeout(() => {
        mensaje.classList.remove('show');
    }, 3000);
}

/* =============================================
   FUNCIÓN: LANZAR CONFETTI
============================================= */
function lanzarConfetti() {
    const contenedor = document.getElementById('confettiContainer');
    if (!contenedor) return;
    
    const colores = ['#0047AB', '#3D7DD7', '#FFD700', '#FFA500', '#5B9BD5', '#FFFFFF'];
    const cantidadParticulas = 200;
    
    for (let i = 0; i < cantidadParticulas; i++) {
        const confetti = document.createElement('div');
        const tamaño = Math.random() * 12 + 6;
        const color = colores[Math.floor(Math.random() * colores.length)];
        const posicionX = Math.random() * 100;
        const rotacion = Math.random() * 360;
        const duracion = Math.random() * 3500 + 2500;
        const retraso = Math.random() * 600;
        
        confetti.style.position = 'fixed';
        confetti.style.width = tamaño + 'px';
        confetti.style.height = tamaño + 'px';
        confetti.style.backgroundColor = color;
        confetti.style.left = posicionX + 'vw';
        confetti.style.top = '-30px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = '0.9';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
        
        contenedor.appendChild(confetti);
        
        const desplazamientoX = (Math.random() - 0.5) * 250;
        const animacion = confetti.animate([
            {
                transform: `translate(0, 0) rotate(${rotacion}deg)`,
                opacity: 1
            },
            {
                transform: `translate(${desplazamientoX}px, ${window.innerHeight + 100}px) rotate(${rotacion + 1080}deg)`,
                opacity: 0
            }
        ], {
            duration: duracion,
            delay: retraso,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animacion.onfinish = () => {
            confetti.remove();
        };
    }
    
    setTimeout(() => {
        contenedor.innerHTML = '';
    }, 7000);
}

/* =============================================
   EFECTOS ADICIONALES DE INTERACCIÓN
============================================= */
document.addEventListener('DOMContentLoaded', function() {
    const numerosContador = document.querySelectorAll('.contador-numero');
    
    numerosContador.forEach(numero => {
        numero.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.25) rotate(8deg)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
        
        numero.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});

/* =============================================
   PREVENIR ZOOM EN MÓVILES (OPCIONAL)
============================================= */
document.addEventListener('gesturestart', function(e) {
    e.preventDefault();
});

document.addEventListener('gesturechange', function(e) {
    e.preventDefault();
});

document.addEventListener('gestureend', function(e) {
    e.preventDefault();
});

/* =============================================
   LOG DE CONSOLA - MENSAJE DE DESARROLLADOR
============================================= */
function mostrarMensajeConsola() {
    console.log('%c🎉 Invitación Digital de Erick Andre 🎉', 'color: #0047AB; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
    console.log('%c¡Primer Año de Celebración!', 'color: #FFD700; font-size: 18px; font-weight: bold;');
    console.log('%cFecha del evento: 14 de Febrero 2026', 'color: #3D7DD7; font-size: 16px;');
    console.log('%cDesarrollado con ❤️ para una celebración especial', 'color: #00C853; font-size: 14px;');
    console.log('%c👑 Paleta: Azul Rey, Blanco y Amarillo 👑', 'color: #FFA500; font-size: 14px; font-weight: bold;');
}
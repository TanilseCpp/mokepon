/* =======================================================
 * Proyecto: Mokepon - Juego de Batalla de Mascotas
 * Descripción: Juego interactivo para seleccionar una mascota
 * y luchar contra enemigos usando ataques por turnos.
 * Autor: Tanilse Cano
 * Fecha: 14-04-2025
 * Archivo: mokepon.js
 * ======================================================= */

/*------------------------------------------------------------------------------
 * Seccion de definicion de constantes y objetos
 */

const sectionSeleccionarAtaque = document.getElementById ('seleccionar-ataque')
const sectionReiniciar = document.getElementById ('reiniciar')
const tarjetas = document.getElementById ('tarjetas')
const botonReiniciar =document.getElementById ('boton-reiniciar')
const botonMascotaJugador = document.getElementById ('boton-mascota')

const seleccionarMascotaJugador =
    document.getElementById ('seleccionar-mascota')

const spanMascotaJugador = document.getElementById ('mascota-jugador')
const spanMascotaEnemigo = document.getElementById ('mascota-enemigo')

const spanVictoriaJugador = document.getElementById ('victoria-jugador')
const spanVictoriaEnemigo = document.getElementById ('victoria-enemigo')

const sectionMensajes = document.getElementById ('resultado')
const ataquesJugador = document.getElementById ('ataques-jugador')
const ataquesEnemigo = document.getElementById ('ataques-enemigo')
const contenedorTarjetas = document.getElementById ('contenedor-tarjetas')
const contenedorAtaques = document.getElementById ('contenedor-ataques')

const sectionVerMapa = document.getElementById ('ver-mapa')
const mapa = document.getElementById ('mapa')

let jugadorId = null
let enemigoId = null
let mokepones = []
let mokeponesEnemigos = []
let ataqueJugador = []
let ataqueEnemigo = []
let opcionDeMokepones
let inputHipodoge
let inputCapipepo 
let inputRatigueya
let mascotaJugador
let mascotaJugadorMapa
let ataquesMokepon
let ataquesMokeponEnemigo
let botonFuego
let botonAgua
let botonTierra
let botones = []
let indexAtaqueJugador
let indexAtaqueEnemigo
let victoriasJugador = 0
let victoriasEnemigo = 0
let lienzo = mapa.getContext("2d")
let intervalo
let mapaBackground = new Image ()
mapaBackground.src = './imagenes/imagenMapa.png'

let alturaMapa
let anchoMapa = window.innerWidth - 20
const anchoMaxMapa = 600
const altoMaxMapa = 400

if (anchoMapa > anchoMaxMapa) {
    anchoMapa = anchoMaxMapa - 20
}


alturaMapa = anchoMapa * altoMaxMapa / anchoMaxMapa

mapa.width = anchoMapa
mapa.height = alturaMapa

class Mokepon {

    constructor (nombre, foto, id = null) {

        this.id = id
        this.nombre = nombre
        this.foto = foto
        this.ataques = []
        this.ancho = 80
        this.alto = 90
        this.x = aleatorio (0, mapa.width - this.ancho)
        this.y = aleatorio (0, mapa.height - this.alto)
        this.mapaFoto = new Image ()
        this.mapaFoto.src = foto
        this.velocidadX = 0
        this.velocidadY = 0

    }

    pintarMokepon () {
        lienzo.drawImage (
            this.mapaFoto,
            this.x,
            this.y,
            this.ancho,
            this.alto,
        )
    }

}


let hipodoge =
    new Mokepon ('Hipodoge',
        './imagenes/hipodoge-removebg-preview.png.crdownload')

let capipepo =
    new Mokepon ('Capipepo',
                 './imagenes/capipepo-removebg-preview.png.crdownload')

let ratigueya =
    new Mokepon ('Ratigueya',
                 './imagenes/ratigueya-removebg-preview.png.crdownload')


const hipodogeAtaques = [

    {nombre:'🌿', id:'boton-tierra'},
    {nombre:'🌿', id:'boton-tierra'},
    {nombre:'🌿', id:'boton-tierra'},
    {nombre:'💧', id:'boton-agua'},
    {nombre:'🔥', id:'boton-fuego'},

]

hipodoge.ataques.push (...hipodogeAtaques)


const capipepoAtaques = [

    {nombre:'💧', id:'boton-agua'},
    {nombre:'💧', id:'boton-agua'},
    {nombre:'💧', id:'boton-agua'},
    {nombre:'🌿', id:'boton-tierra'},
    {nombre:'🔥', id:'boton-fuego'},

]

capipepo.ataques.push (...capipepoAtaques)


const ratigueyaAtaques = [

    {nombre:'🔥', id:'boton-fuego'},
    {nombre:'🔥', id:'boton-fuego'},
    {nombre:'🔥', id:'boton-fuego'},
    {nombre:'💧', id:'boton-agua'},
    {nombre:'🌿', id:'boton-tierra'},

]

ratigueya.ataques.push (...ratigueyaAtaques)


mokepones.push (hipodoge, capipepo, ratigueya)

/*------------------------------------------------------------------------------
 * Desc: Seccion de inicio
 *
 * @param param1: jdjdjdjd
 * 
 * @return none
 */
function iniciarJuego () {

    sectionVerMapa.style.display = 'none'
    sectionSeleccionarAtaque.style.display = 'none'
    sectionReiniciar.style.display = 'none'

    mokepones.forEach ((mokepon) => {

        opcionDeMokepones = `
        <input type="radio" name="mascotas" id="${mokepon.nombre}"/>
        <label class = "tarjeta-seleccion" for="${mokepon.nombre}">
            <p>${mokepon.nombre}</p>
            <img src="${mokepon.foto}" alt="${mokepon.nombre}">
        </label>`

        contenedorTarjetas.innerHTML += opcionDeMokepones

    })

    inputHipodoge = document.getElementById ('Hipodoge')
    inputCapipepo = document.getElementById ('Capipepo')
    inputRatigueya = document.getElementById ('Ratigueya')

    botonMascotaJugador.disabled = true

    contenedorTarjetas.addEventListener ('click', activarSeleccion)

    botonMascotaJugador.addEventListener
        ('click', seleccionarMascotaJugador_handler)

    botonReiniciar.addEventListener ('click', reiniciarJuego)

    unirseAlJuego ()

}


function unirseAlJuego () {
    fetch ("http://192.168.20.138:8080/unirse")
    .then (function (res) {
        if (res.ok) {
            res.text ()
                .then(function (respuesta){
                    console.log (respuesta)
                    jugadorId = respuesta
                })
        }
    })
}


function activarSeleccion () {

   botonMascotaJugador.disabled = false

}


function pintarCanvas () {
    mascotaJugadorMapa.x = mascotaJugadorMapa.x + mascotaJugadorMapa.velocidadX
    mascotaJugadorMapa.y = mascotaJugadorMapa.y + mascotaJugadorMapa.velocidadY
    lienzo.clearRect (0,0, mapa.width, mapa.height)
    lienzo.drawImage (
        mapaBackground,
        0,
        0,
        mapa.width,
        mapa.height
    )

    mascotaJugadorMapa.pintarMokepon ()

    enviarPosicion (mascotaJugadorMapa.x, mascotaJugadorMapa.y)

    mokeponesEnemigos.forEach (function (mokepon) {

        mokepon.pintarMokepon()
        revisarColision(mokepon)

    })

}

function enviarPosicion (x, y) {
    fetch (`http://192.168.20.138:8080/mokepon/${jugadorId}/posicion`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            x,
            y
        })
    })

    .then (function (res) {

        if (res.ok) {

            res.json()

                .then (function ({enemigos}) {

                    console.log(enemigos)

                    mokeponesEnemigos = enemigos.map (function (enemigo) {

                        let mokeponEnemigo = null

                        const mokeponNombre = enemigo.mokepon.nombre || ""

                        if (mokeponNombre === 'Hipodoge') {
                            mokeponEnemigo = new Mokepon ('Hipodoge',
                            './imagenes/hipodogeEnemigo.png', enemigo.id)

                        } else if (mokeponNombre === 'Capipepo') {
                            mokeponEnemigo = new Mokepon ('Capipepo',
                            './imagenes/capipepoEnemigo.png', enemigo.id)

                        } else if (mokeponNombre === 'Ratigueya'){
                            mokeponEnemigo = new Mokepon ('Ratigueya',
                            './imagenes/ratigueyaEnemiga.png', enemigo.id)
                        }

                        mokeponEnemigo.x = enemigo.x
                        mokeponEnemigo.y = enemigo.y

                        return (mokeponEnemigo)

                    })

                })

        }

    })

}


function moverDerecha () {
    mascotaJugadorMapa.velocidadX = 5
}

function moverIzquierda () {
    mascotaJugadorMapa.velocidadX = -5
}

function moverAbajo () {
    mascotaJugadorMapa.velocidadY = 5
}

function moverArriba () {
    mascotaJugadorMapa.velocidadY = - 5
}

function detenerMovimiento () {
    mascotaJugadorMapa.velocidadX = 0
    mascotaJugadorMapa.velocidadY = 0
}

function eventoTeclado (evento) {
    switch (evento.key) {
        case 'ArrowUp':
            moverArriba ()
            break
        case 'ArrowDown':
            moverAbajo ()
            break
        case 'ArrowLeft':
            moverIzquierda ()
            break
        case 'ArrowRight':
            moverDerecha ()
            break
        default:
            break
    }
}


function iniciarMapa () {

    mascotaJugadorMapa = mostrarMokeponJugador (mascotaJugador)

    intervalo = setInterval (pintarCanvas, 50)

    window.addEventListener ('keydown', eventoTeclado)
    window.addEventListener ('keyup', detenerMovimiento)

}


function mostrarMokeponJugador () {

    for (let i = 0; i < mokepones.length; i++) {

        if (mascotaJugador === mokepones[i].nombre) {
    
            return mokepones[i]
    
        }
    
    }
}

function revisarColision (enemigo) {

    const arribaEnemigo = enemigo.y + 25
    const abajoEnemigo = enemigo.y + enemigo.alto - 25
    const derechaEnemigo = enemigo.x + enemigo.ancho - 25
    const izquierdaEnemigo = enemigo.x + 25

    const arribaMascota = mascotaJugadorMapa.y
    const abajoMascota = mascotaJugadorMapa.y + mascotaJugadorMapa.alto
    const derechaMascota = mascotaJugadorMapa.x + mascotaJugadorMapa.ancho
    const izquierdaMascota = mascotaJugadorMapa.x

    if (enemigo.x != null && enemigo.y != null) {

        if (abajoMascota < arribaEnemigo ||
            arribaMascota > abajoEnemigo ||
            derechaMascota < izquierdaEnemigo ||
            izquierdaMascota > derechaEnemigo){
    
            return
        }
    
        detenerMovimiento ()
        clearInterval (intervalo)
        console.log('colision');
        enemigoId = enemigo.id
        sectionSeleccionarAtaque.style.display = 'flex'
        sectionVerMapa.style.display = 'none'
        seleccionarMascotaEnemigo (enemigo)

    }

    }


/*------------------------------------------------------------------------------
 * Desc:
 *
 * @param param1: jdjdjdjd
 * 
 * @return none
 */
function seleccionarMascotaJugador_handler () {

    if (inputHipodoge.checked) {

        spanMascotaJugador.innerHTML = inputHipodoge.id

        mascotaJugador = inputHipodoge.id

    } else if (inputCapipepo.checked) {

        spanMascotaJugador.innerHTML = inputCapipepo.id

        mascotaJugador = inputCapipepo.id

    } else if (inputRatigueya.checked) {

        spanMascotaJugador.innerHTML = inputRatigueya.id

        mascotaJugador = inputRatigueya.id

    } 

    seleccionarMokepon (mascotaJugador)

    sectionVerMapa.style.display = 'flex'
    seleccionarMascotaJugador.style.display = 'none'

    iniciarMapa ()

    let ataques = extraerAtaques (mascotaJugador)

    mostrarAtaques (ataques)

    configurarEventosDeAtaque () 

}


function seleccionarMokepon (mascotaJugador) {
    fetch (`http://192.168.20.138:8080/mokepon/${jugadorId}` , {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        } ,
        body: JSON.stringify ({
            mokepon: mascotaJugador
        })
    })
}


function extraerAtaques (mascotaJugador) {

    let ataques

    for (let i = 0; i < mokepones.length; i++) {

        if (mascotaJugador === mokepones[i].nombre) {

            ataques = mokepones[i].ataques

        }

    }

    return ataques

}


function mostrarAtaques (ataques) {

    ataques.forEach ((ataque) => {

        ataquesMokepon =
            `<button id="${ataque.id}"` +
            `class="boton-ataque BAtaque">${ataque.nombre}</button>`

        contenedorAtaques.innerHTML += ataquesMokepon

    })

}

function configurarEventosDeAtaque () {

    botonFuego = document.getElementById ('boton-fuego')
    botonAgua = document.getElementById ('boton-agua')
    botonTierra = document.getElementById ('boton-tierra')

    botones = document.querySelectorAll ('.BAtaque')

    botones.forEach ((boton) => {

        boton.addEventListener ('click', (e) => {

            if (e.target.textContent === '🔥') {

                ataqueJugador.push('FUEGO')

            } else if (e.target.textContent === '💧') {

                ataqueJugador.push('AGUA')

            } else {

                ataqueJugador.push('TIERRA')

            }

            console.log (ataqueJugador)

            boton.disabled = true

            boton.style.background = '#808080'

            boton.style.border = '#808080'

                if (ataqueJugador.length === 5){

                    enviarAtaques ()
                }
            

        })

    })

}

function enviarAtaques () {
    fetch (`http://192.168.20.138:8080/mokepon/${jugadorId}/ataques`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ataques: ataqueJugador
        })
    })

    intervalo = setInterval(obtenerAtaques, 50)
}

function obtenerAtaques () {
    fetch (`http://192.168.20.138:8080/mokepon/${enemigoId}/ataques`)
    .then (function (res){
        if (res.ok) {
            res.json()
                .then(function ({ataques}) {
                    if (ataques.length === 5) {
                        ataqueEnemigo = ataques
                        combate()
                    }
                })
        }
    })
}

/*------------------------------------------------------------------------------
 * Desc:
 *
 * @param param1: jdjdjdjd
 * 
 * @return none
 */
function aleatorio (min, max) {

    return Math.floor (Math.random () * (max - min + 1) + min)

}


function seleccionarMascotaEnemigo (enemigo) {

    spanMascotaEnemigo.innerHTML = enemigo.nombre

    ataquesMokeponEnemigo = enemigo.ataques

}


function ataqueAleatorioEnemigo () {

    let ataqueAleatorio = aleatorio (0, ataquesMokeponEnemigo.length - 1)

    if (ataqueAleatorio == 0 || ataqueAleatorio == 1) {

        ataqueEnemigo.push ('FUEGO')

    } else if (ataqueAleatorio == 3 || ataqueAleatorio == 4) {

        ataqueEnemigo.push ('AGUA')

    } else {

        ataqueEnemigo.push ('TIERRA')

    }

    console.log(ataqueEnemigo)

    iniciarCombate ()

}


function iniciarCombate () {

    if (ataqueJugador.length === 5) {

        combate ()
    }

}

/*------------------------------------------------------------------------------
 * Desc:
 *
 * @param param1: jdjdjdjd
 * 
 * @return none
 */
function indexOponentes (jugador, enemigo) {
    //TODO: Verificar si es necesaria la funcion
    indexAtaqueJugador = ataqueJugador[jugador]
    indexAtaqueEnemigo = ataqueEnemigo[enemigo]

}


function combate () {

    clearInterval(intervalo)

    for (let index = 0; index < ataqueJugador.length; index++) {

        indexOponentes (index, index)

        if (ataqueJugador[index] === ataqueEnemigo[index]) {

            crearMensaje("Empate")

        } else if (ataqueJugador[index] === 'FUEGO' &&
                    ataqueEnemigo[index] === 'TIERRA'||

                   ataqueJugador[index] === 'AGUA' &&
                    ataqueEnemigo[index] === 'FUEGO' ||

                   ataqueJugador[index] === 'TIERRA' &&
                    ataqueEnemigo[index] === 'AGUA') {
            
            crearMensaje ("Ganaste")

            victoriasJugador++

            spanVictoriaJugador.innerHTML = victoriasJugador

        } else{

            crearMensaje ("Perdiste")

            victoriasEnemigo++

            spanVictoriaEnemigo.innerHTML = victoriasEnemigo

        }
        
        revisarVictorias ()

    }
}

function revisarVictorias () {

    if (victoriasJugador === victoriasEnemigo) {

        crearMensajeFinal ("EMPATE")

    } else if (victoriasJugador > victoriasEnemigo) {

        crearMensajeFinal ("GANASTE")

    } else {

        crearMensajeFinal ("PERDISTE")

    }

}


function crearMensaje (resultadoCombate) {

    let nuevoAtaqueJugador = document.createElement ('p')
    let nuevoAtaqueEnemigo = document.createElement ('p')

    sectionMensajes.innerHTML = resultadoCombate

    nuevoAtaqueJugador.innerHTML = indexAtaqueJugador
    nuevoAtaqueEnemigo.innerHTML = indexAtaqueEnemigo

    ataquesJugador.appendChild (nuevoAtaqueJugador)
    ataquesEnemigo.appendChild (nuevoAtaqueEnemigo)

}


function crearMensajeFinal (resultadoFinal) {

    sectionMensajes.innerHTML = resultadoFinal

    sectionReiniciar.style.display = 'block'

}

/*------------------------------------------------------------------------------
 * Desc:
 *
 * @param param1: jdjdjdjd
 * 
 * @return none
 */

function reiniciarJuego () {

    location.reload ()

}

window.addEventListener ('load', iniciarJuego)
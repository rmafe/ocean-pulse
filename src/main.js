import './style.css'

import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle } from '@capacitor/haptics'

import { escenarios } from './escenarios.js'
import { crearOceano } from './oceano.js'

import {
    guardarConfiguracion,
    recuperarConfiguracion
} from './almacenamiento.js'

const estado = {
    claveEscenario: 'calma',
    escenario: escenarios.calma,
    altura: escenarios.calma.altura,
    periodo: escenarios.calma.periodo
}

document.querySelector('#aplicacion').innerHTML = `
    <main class="aplicacion-oceano">

        <header class="cabecera">
            <div>
                <span class="cabecera__subtitulo">
                    EL PULSO DEL MAR
                </span>

                <h1>Ocean Pulse</h1>
            </div>

            <span class="cabecera__simbolo">≈</span>
        </header>

        <section class="vista-oceano">
            <div id="lienzo-oceano"></div>

            <div class="vista-oceano__etiqueta">
                <span class="indicador-estado"></span>
                <span id="nombre-escenario">Calma</span>
            </div>

            <span class="vista-oceano__ayuda">
                Toca el agua
            </span>
        </section>

        <section class="escenarios">
            <h2>Ambiente</h2>

            <div class="escenarios__opciones">

                <button class="boton-escenario activo"
                        data-escenario="calma">
                    <span>≈</span>
                    Calma
                </button>

                <button class="boton-escenario"
                        data-escenario="agitado">
                    <span>≋</span>
                    Agitado
                </button>

                <button class="boton-escenario"
                        data-escenario="atardecer">
                    <span>☀</span>
                    Atardecer
                </button>

                <button class="boton-escenario"
                        data-escenario="noche">
                    <span>☾</span>
                    Noche
                </button>

            </div>
        </section>

        <section class="controles">
            <h2>Personaliza el mar</h2>

            <div class="control">
                <div class="control__cabecera">

                    <label for="altura-olas">
                        Altura de las olas
                    </label>

                    <output id="valor-altura">0,8 m</output>

                </div>

                <input
                    type="range"
                    id="altura-olas"
                    min="0.2"
                    max="5"
                    step="0.1"
                    value="0.8"
                />

                <div class="control__limites">
                    <span>Suave</span>
                    <span>Intenso</span>
                </div>
            </div>

            <div class="control">
                <div class="control__cabecera">

                    <label for="periodo-olas">
                        Periodo de las olas
                    </label>

                    <output id="valor-periodo">10 s</output>

                </div>

                <input
                    type="range"
                    id="periodo-olas"
                    min="3"
                    max="18"
                    step="1"
                    value="10"
                />

                <div class="control__limites">
                    <span>Rápido</span>
                    <span>Lento</span>
                </div>
            </div>
        </section>

        <section class="configuracion">
            <h2>Mi configuración</h2>

            <p class="configuracion__descripcion">
                Guarda tu ambiente preferido para recuperarlo
                en cualquier momento.
            </p>

            <div class="configuracion__acciones">
                <button id="guardar-configuracion"
                        class="boton-configuracion">
                    Guardar
                </button>

                <button id="recuperar-configuracion"
                        class="boton-configuracion">
                    Recuperar
                </button>
            </div>

            <p id="mensaje-configuracion"
               class="configuracion__mensaje"
               role="status">
            </p>
        </section>

        <footer class="pie-aplicacion">
            Cada ola tiene su propio ritmo.
        </footer>

    </main>
`

// Elementos de la interfaz
const controlAltura = document.querySelector('#altura-olas')
const controlPeriodo = document.querySelector('#periodo-olas')

const valorAltura = document.querySelector('#valor-altura')
const valorPeriodo = document.querySelector('#valor-periodo')

const nombreEscenario = document.querySelector('#nombre-escenario')
const botonesEscenario = document.querySelectorAll('.boton-escenario')

const contenedorOceano = document.querySelector('#lienzo-oceano')

const botonGuardar = document.querySelector('#guardar-configuracion')
const botonRecuperar = document.querySelector('#recuperar-configuracion')
const mensajeConfiguracion = document.querySelector('#mensaje-configuracion')

const actualizarControles = () => {
    controlAltura.value = estado.altura
    controlPeriodo.value = estado.periodo

    valorAltura.textContent =
        `${estado.altura.toFixed(1).replace('.', ',')} m`

    valorPeriodo.textContent = `${estado.periodo} s`
}

const cambiarAltura = () => {
    estado.altura = Number(controlAltura.value)
    actualizarControles()
}

const cambiarPeriodo = () => {
    estado.periodo = Number(controlPeriodo.value)
    actualizarControles()
}

const cambiarEscenario = (claveEscenario) => {
    const escenario = escenarios[claveEscenario]

    if (!escenario) return

    estado.claveEscenario = claveEscenario
    estado.escenario = escenario
    estado.altura = escenario.altura
    estado.periodo = escenario.periodo

    nombreEscenario.textContent = escenario.nombre

    botonesEscenario.forEach(boton => {
        boton.classList.toggle(
            'activo',
            boton.dataset.escenario === claveEscenario
        )
    })

    actualizarControles()
}

// Vibración al tocar el agua
const vibrar = async () => {
    if (!Capacitor.isNativePlatform()) return

    try {
        await Haptics.impact({
            style: ImpactStyle.Light
        })
    } catch (error) {
        console.warn('No se ha podido activar la vibración', error)
    }
}

// Guardar los valores actuales
const guardar = () => {
    try {
        guardarConfiguracion({
            escenario: estado.claveEscenario,
            altura: estado.altura,
            periodo: estado.periodo
        })

        mensajeConfiguracion.textContent =
            'Configuración guardada correctamente.'

    } catch (error) {
        mensajeConfiguracion.textContent =
            'No se ha podido guardar la configuración.'
    }
}

// Recuperar los valores almacenados
const recuperar = () => {
    try {
        const configuracion = recuperarConfiguracion()

        if (!configuracion) {
            mensajeConfiguracion.textContent =
                'Todavía no tienes ninguna configuración guardada.'

            return
        }

        cambiarEscenario(configuracion.escenario)

        estado.altura = configuracion.altura
        estado.periodo = configuracion.periodo

        actualizarControles()

        mensajeConfiguracion.textContent =
            'Configuración recuperada correctamente.'

    } catch (error) {
        mensajeConfiguracion.textContent =
            'No se ha podido recuperar la configuración.'
    }
}

// Eventos
controlAltura.addEventListener('input', cambiarAltura)
controlPeriodo.addEventListener('input', cambiarPeriodo)

botonesEscenario.forEach(boton => {
    boton.addEventListener('click', () => {
        cambiarEscenario(boton.dataset.escenario)
    })
})

botonGuardar.addEventListener('click', guardar)
botonRecuperar.addEventListener('click', recuperar)

// Iniciar la aplicación
crearOceano(contenedorOceano, estado, vibrar)
actualizarControles()
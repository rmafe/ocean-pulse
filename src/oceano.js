import p5 from 'p5'

export const crearOceano = (contenedor, estado, alTocarAgua) => {
    return new p5((p) => {
        let tiempo = 0
        const estrellas = []
        let ondas = []

        p.setup = () => {
            const lienzo = p.createCanvas(
                contenedor.clientWidth,
                contenedor.clientHeight
            )

            lienzo.parent(contenedor)

            p.pixelDensity(1)
            p.frameRate(60)
            p.noStroke()

            for (let i = 0; i < 80; i++) {
                estrellas.push({
                    x: p.random(),
                    y: p.random(0, 0.48),
                    tamano: p.random(1, 2.5),
                    fase: p.random(p.TWO_PI)
                })
            }

            // Detectar pulsaciones sobre el lienzo
            lienzo.elt.addEventListener('pointerdown', evento => {
                const rectangulo = lienzo.elt.getBoundingClientRect()

                const x = evento.clientX - rectangulo.left
                const y = evento.clientY - rectangulo.top

                console.log('Pulsación detectada:', x, y)

                crearOnda(x, y)
            })

            console.log('Lienzo del océano inicializado')
        }

        p.draw = () => {
            const escenario = estado.escenario

            tiempo += Math.min(p.deltaTime, 50) / 1000

            dibujarCielo(escenario)
            dibujarEstrellas(escenario)
            dibujarSol(escenario)
            dibujarMar(escenario)
            dibujarOndas()
        }

        const dibujarCielo = (escenario) => {
            const colorSuperior = p.color(escenario.cielo[0])
            const colorInferior = p.color(escenario.cielo[1])

            for (let y = 0; y < p.height; y += 3) {
                const proporcion = y / p.height

                const color = p.lerpColor(
                    colorSuperior,
                    colorInferior,
                    proporcion
                )

                p.fill(color)
                p.rect(0, y, p.width, 3)
            }
        }

        const dibujarEstrellas = (escenario) => {
            if (!escenario.noche) return

            for (const estrella of estrellas) {
                const transparencia = p.map(
                    p.sin(tiempo + estrella.fase),
                    -1, 1, 80, 230
                )

                p.fill(230, 240, 255, transparencia)

                p.circle(
                    estrella.x * p.width,
                    estrella.y * p.height,
                    estrella.tamano
                )
            }
        }

        const dibujarSol = (escenario) => {
            if (!escenario.sol) return

            const x = p.width * 0.73
            const y = p.height * 0.27
            const tamano = Math.min(p.width, p.height) * 0.17

            const color = p.color(escenario.sol)

            // Resplandor del sol o de la luna
            for (let i = 8; i > 0; i--) {
                color.setAlpha(7)
                p.fill(color)
                p.circle(x, y, tamano + i * 10)
            }

            color.setAlpha(255)
            p.fill(color)
            p.circle(x, y, tamano)
        }

        const calcularOla = (x, capa) => {
            const capas = estado.escenario.olas.length
            const profundidad = capa / (capas - 1)

            const posicionY = p.height * (
                0.48 + profundidad * 0.45
            )

            const amplitud =
                p.height * 0.018 *
                estado.altura * (0.6 + profundidad)

            const longitudOnda =
                p.width * (0.8 - profundidad * 0.35)

            const velocidad = p.TWO_PI / estado.periodo
            const fase = x / longitudOnda * p.TWO_PI

            const ola =
                p.sin(
                    fase - tiempo * velocidad + capa * 1.7
                ) * amplitud

            const olaSecundaria =
                p.sin(
                    fase * 2.1 + tiempo * velocidad * 0.6
                ) * amplitud * 0.25

            const ruido =
                (p.noise(
                    x * 0.006,
                    tiempo * 0.15,
                    capa
                ) - 0.5) * amplitud

            return posicionY + ola + olaSecundaria + ruido
        }

        const dibujarMar = (escenario) => {
            const capas = escenario.olas.length

            for (let i = 0; i < capas; i++) {
                p.fill(escenario.olas[i])
                p.beginShape()

                p.vertex(-5, p.height + 5)

                for (let x = -5; x <= p.width + 5; x += 4) {
                    p.vertex(x, calcularOla(x, i))
                }

                p.vertex(p.width + 5, p.height + 5)
                p.endShape(p.CLOSE)
            }
        }

        // Crear una onda al pulsar sobre el agua
        const crearOnda = (x, y) => {
            const superficie = Math.min(
                ...estado.escenario.olas.map(
                    (_, capa) => calcularOla(x, capa)
                )
            )

            console.log('Posición:', y, 'Superficie:', superficie)

            // No generar ondas si se pulsa sobre el cielo
            if (y < superficie) {
                console.log('Pulsación fuera del agua')
                return
            }

            ondas.push({
                x: x,
                y: y,
                radio: 0,
                transparencia: 255
            })

            console.log('Onda creada:', ondas)

            if (typeof alTocarAgua === 'function') {
                alTocarAgua()
            }
        }

        const dibujarOndas = () => {
            const incremento = Math.min(p.deltaTime, 50) / 1000

            p.push()
            p.noFill()
            p.strokeWeight(2)

            for (const onda of ondas) {
                onda.radio += 65 * incremento
                onda.transparencia -= 110 * incremento

                // Dibujar tres ondas que se van expandiendo
                for (let i = 0; i < 3; i++) {
                    const radio = onda.radio - i * 14

                    if (radio <= 0) continue

                    p.stroke(
                        220,
                        245,
                        255,
                        Math.max(0, onda.transparencia)
                    )

                    p.ellipse(
                        onda.x,
                        onda.y,
                        radio * 2,
                        radio * 0.6
                    )
                }
            }

            // Eliminar las ondas cuando desaparecen
            ondas = ondas.filter(
                onda => onda.transparencia > 0
            )

            p.pop()
        }

        p.windowResized = () => {
            p.resizeCanvas(
                contenedor.clientWidth,
                contenedor.clientHeight
            )

            ondas = []
        }
    }, contenedor)
}
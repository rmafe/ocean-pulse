const clave = 'ocean-pulse-configuracion'

export const guardarConfiguracion = (configuracion) => {
    localStorage.setItem(
        clave,
        JSON.stringify(configuracion)
    )
}

export const recuperarConfiguracion = () => {
    const configuracion = localStorage.getItem(clave)

    if (!configuracion) return null

    return JSON.parse(configuracion)
}
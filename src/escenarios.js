export const escenarios = {
    calma: {
        nombre: 'Calma',
        altura: 0.8,
        periodo: 10,
        cielo: ['#12334c', '#9ac5cb'],
        olas: [
            '#689fae',
            '#458b9f',
            '#286d86',
            '#17536d',
            '#0b344e',
            '#08263c'
        ],
        sol: '#f5ead0',
        noche: false
    },

    agitado: {
        nombre: 'Agitado',
        altura: 3.5,
        periodo: 5,
        cielo: ['#202b39', '#657985'],
        olas: [
            '#627b87',
            '#486572',
            '#35515f',
            '#263f50',
            '#192f40',
            '#102333'
        ],
        sol: null,
        noche: false
    },

    atardecer: {
        nombre: 'Atardecer',
        altura: 1.2,
        periodo: 8,
        cielo: ['#59436d', '#f4aa79'],
        olas: [
            '#a37b91',
            '#80617e',
            '#594d70',
            '#394462',
            '#24364f',
            '#18283d'
        ],
        sol: '#ffdb9e',
        noche: false
    },

    noche: {
        nombre: 'Noche',
        altura: 0.6,
        periodo: 12,
        cielo: ['#060d20', '#263c59'],
        olas: [
            '#395775',
            '#294763',
            '#203b55',
            '#162e46',
            '#10243a',
            '#09192b'
        ],
        sol: '#e3eaf5',
        noche: true
    }
}
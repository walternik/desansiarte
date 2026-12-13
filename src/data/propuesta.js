import imagenPintura from '../assets/imagenes/pintura.webp'
import imagenCollage from '../assets/imagenes/collage.webp'
import imagenEscritura from '../assets/imagenes/escritura.webp'
import imagenMovimiento from '../assets/imagenes/movimiento.webp'

export const propuesta = {
  titulo: 'La propuesta',
  introduccion:
    'En Desansiarte el proceso creativo es el centro. No hace falta saber dibujar ni llegar con una obra pensada. Se combinan recursos expresivos para ampliar la mirada, explorar emociones y acompañar el desarrollo personal. Hay espacios orientados al bienestar emocional y a los estados de ánimo, también para quien convive con malestares físicos asociados al estrés o al dolor. Hay lugar para quien atraviesa un burnout, posee una enfermedad crónica y para los cuidadores familiares.',
}

export const recursos = [
  {
    id: 'pintura',
    titulo: 'Pintura',
    descripcion:
      'Color, trazo y mandalas para acercarte a lo que sentís, sin tener que explicarlo primero.',
    imagen: imagenPintura,
    alt: 'Caja de acuarelas usada, con pincel, sobre una tela manchada de color',
    credito: 'Michal Klajban',
    licencia: 'CC BY-SA 4.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.es',
    fuente: 'https://commons.wikimedia.org/wiki/File:Watercolors_with_a_brush.jpg',
  },
  {
    id: 'collage',
    titulo: 'Collage y modelado',
    descripcion:
      'Papeles, texturas y arcilla para dar forma a lo que todavía no se puede decir.',
    imagen: imagenCollage,
    alt: 'Tijeras sobre recortes de papel y cintas durante un collage',
    credito: 'Luovuksissa',
    licencia: 'CC BY-SA 4.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.es',
    fuente: 'https://commons.wikimedia.org/wiki/File:Making_a_paper_collage.jpg',
  },
  {
    id: 'escritura',
    titulo: 'Escritura',
    descripcion:
      'Una página en blanco para la memoria, el relato o lo que simplemente pide salir.',
    imagen: imagenEscritura,
    alt: 'Manos escribiendo en un cuaderno abierto',
    credito: 'Thought Catalog',
    licencia: 'CC0',
    licenciaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.es',
    fuente:
      'https://commons.wikimedia.org/wiki/File:Journaling_over_coffee_(Unsplash).jpg',
  },
  {
    id: 'movimiento',
    titulo: 'Música y movimiento',
    descripcion:
      'Sonido, gesto, títeres o máscaras. El cuerpo también expresa lo que las palabras no alcanzan.',
    imagen: imagenMovimiento,
    alt: 'Manos tocando las teclas de un piano',
    credito: 'Candeadly',
    licencia: 'CC BY 4.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by/4.0/deed.es',
    fuente: 'https://commons.wikimedia.org/wiki/File:Hands_playing_piano_keys.jpg',
  },
]

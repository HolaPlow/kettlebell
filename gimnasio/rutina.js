/* ============================================================
   RUTINA ACTUAL — este es el único archivo que cambia
   cuando el profe te da una rutina nueva.

   id:   identificador fijo del ejercicio. Si un ejercicio sigue
         en la rutina nueva, se le deja el mismo id y se conservan
         sus pesos, notas e historial.
   n:    nombre       maq: número de máquina ('' = libre)
   s:    series       r:   repeticiones
   c:    carga inicial en kg que indica el profe (opcional)
   tipo: qué es ese número si no es una máquina, ej. 'Banco' (opcional)
   paso: cuánto suben/bajan los botones + y − (opcional;
         por defecto 2,5 kg en máquina y 1 kg libre)
   ============================================================ */
window.RUTINA = {
  plan: 'Plan de Entrenamiento II',
  gimnasio: 'Gabriel Taborin',
  profesor: 'Adrián',
  inicio: '2026-12-15',
  vence: '2027-01-15',
  dias: [
    {
      id: 'd1',
      nombre: 'Día 1',
      foco: 'Pecho y bíceps',
      ejercicios: [
        { id: 'banco-plano',      n: 'Banco plano',         maq: '12',    s: 3, r: 10 },
        { id: 'apertura',         n: 'Apertura',            maq: '33',    s: 3, r: 10, tipo: 'Banco' },
        { id: 'vertical',         n: 'Vertical',            maq: '24',    s: 3, r: 10 },
        { id: 'biceps-alternado', n: 'Bíceps alternado',    maq: '',      s: 3, r: 10 },
        { id: 'biceps-parado',    n: 'Bíceps parado',       maq: '',      s: 3, r: 8  },
        { id: 'banco-scott',      n: 'Banco Scott',         maq: '26',    s: 3, r: 10 }
      ]
    },
    {
      id: 'd2',
      nombre: 'Día 2',
      foco: 'Espalda y tríceps',
      ejercicios: [
        { id: 'tiron-frente',     n: 'Tirón al frente',     maq: '14',    s: 3, r: 10 },
        { id: 'remo-bajo',        n: 'Remo bajo',           maq: '19',    s: 3, r: 12 },
        { id: 'remo-t',           n: 'Remo T con apoyo',    maq: '21',    s: 3, r: 10 },
        { id: 'polea-triceps',    n: 'Polea de tríceps',    maq: '30',    s: 3, r: 10 },
        { id: 'fondos',           n: 'Fondos',              maq: '44',    s: 3, r: 12 },
        { id: 'extension-polea',  n: 'Extensión en polea',  maq: '20/25', s: 3, r: 10 }
      ]
    },
    {
      id: 'd3',
      nombre: 'Día 3',
      foco: 'Hombros y piernas',
      ejercicios: [
        { id: 'hombros',          n: 'Hombros',             maq: '11',    s: 3, r: 10 },
        { id: 'frontales',        n: 'Frontales',           maq: '',      s: 3, r: 12 },
        { id: 'laterales',        n: 'Laterales',           maq: '',      s: 3, r: 10 },
        { id: 'peck-deck-post',   n: 'Posterior peck deck', maq: '22',    s: 3, r: 12 },
        { id: 'cuadriceps',       n: 'Cuádriceps',          maq: '8',     s: 3, r: 12 },
        { id: 'prensa-horizontal',n: 'Prensa horizontal',   maq: '38',    s: 3, r: 12 },
        { id: 'isquio-sentado',   n: 'Isquio sentado',      maq: '8',     s: 3, r: 12 },
        { id: 'gemelos-parado',   n: 'Gemelos parado',      maq: '29',    s: 3, r: 15 }
      ]
    }
  ]
};

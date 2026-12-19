import ambiental from './json/ambiental.json';
import civil from './json/civil.json';
import computation from './json/computacao.json';
import eletrica from './json/eletrica.json';
import mecanica from './json/mecanica.json';
import producao from './json/producao.json';

import artes_visuais from './json/artes_visuais.json';
import ciencias_sociais from './json/ciencias_sociais.json';
import computation1 from './json/computacao-novo-PPC.json';
import medicina_veterinaria from './json/medicina_veterinaria.json';

function countWorkTime(course) {
    let workTime = 0;

    course.components.forEach(semester => {
        semester.forEach(matter => {
            workTime += matter.workload;
        })
    })

    console.log(`Carga horária de ${course.name}: ${workTime} horas`);

    return workTime;
}
 
function makeCourse(data, ppc) {
    return {
        name: `${data.name} (${ppc})`,
        ppc,
        semesters: data.semesters,
        components: data.components,
        workTime: countWorkTime(data),
    };
}

// As chaves são os ids das rotas (/course/:id) e do progresso salvo no navegador:
// não renumerar.
const courses = {
    1: makeCourse(ambiental, 'PPC I'),
    2: makeCourse(civil, 'PPC I'),
    3: makeCourse(computation, 'PPC III'),
    4: makeCourse(eletrica, 'PPC I'),
    5: makeCourse(mecanica, 'PPC I'),
    6: makeCourse(producao, 'PPC I'),
    7: makeCourse(artes_visuais, 'PPC I'),
    8: makeCourse(ciencias_sociais, 'PPC I'),
    9: makeCourse(computation1, 'PPC IV'),
    10: makeCourse(medicina_veterinaria, 'PPC I'),
}

export { courses }
export default courses; 
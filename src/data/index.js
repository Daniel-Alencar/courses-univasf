// Dados dos cursos, organizados por campus, curso e PPC:
//   cursos/<campus>/<curso>/<ppc>/grade.json      disciplinas, semestres e requisitos
//   cursos/<campus>/<curso>/<ppc>/ementario.json  objetivos, ementa, bibliografia...
//   cursos/<campus>/<curso>/<ppc>/optativas.json  disciplinas optativas, por trilha
// Formato e como adicionar um curso: src/data/cursos/README.md

// Campus Juazeiro
import ambientalPpc1 from './cursos/juazeiro/engenharia-agricola-e-ambiental/ppc-i/grade.json';
import ambientalPpc1Ementario from './cursos/juazeiro/engenharia-agricola-e-ambiental/ppc-i/ementario.json';
import ambientalPpc1Optativas from './cursos/juazeiro/engenharia-agricola-e-ambiental/ppc-i/optativas.json';
import civilPpc1 from './cursos/juazeiro/engenharia-civil/ppc-i/grade.json';
import civilPpc1Ementario from './cursos/juazeiro/engenharia-civil/ppc-i/ementario.json';
import civilPpc1Optativas from './cursos/juazeiro/engenharia-civil/ppc-i/optativas.json';
import computacaoPpc3 from './cursos/juazeiro/engenharia-de-computacao/ppc-iii/grade.json';
import computacaoPpc3Ementario from './cursos/juazeiro/engenharia-de-computacao/ppc-iii/ementario.json';
import computacaoPpc3Optativas from './cursos/juazeiro/engenharia-de-computacao/ppc-iii/optativas.json';
import computacaoPpc4 from './cursos/juazeiro/engenharia-de-computacao/ppc-iv/grade.json';
import computacaoPpc4Ementario from './cursos/juazeiro/engenharia-de-computacao/ppc-iv/ementario.json';
import computacaoPpc4Optativas from './cursos/juazeiro/engenharia-de-computacao/ppc-iv/optativas.json';
import eletricaPpc1 from './cursos/juazeiro/engenharia-eletrica/ppc-i/grade.json';
import eletricaPpc1Ementario from './cursos/juazeiro/engenharia-eletrica/ppc-i/ementario.json';
import eletricaPpc1Optativas from './cursos/juazeiro/engenharia-eletrica/ppc-i/optativas.json';
import mecanicaPpc1 from './cursos/juazeiro/engenharia-mecanica/ppc-i/grade.json';
import mecanicaPpc1Ementario from './cursos/juazeiro/engenharia-mecanica/ppc-i/ementario.json';
import mecanicaPpc1Optativas from './cursos/juazeiro/engenharia-mecanica/ppc-i/optativas.json';
import producaoPpc1 from './cursos/juazeiro/engenharia-de-producao/ppc-i/grade.json';
import producaoPpc1Ementario from './cursos/juazeiro/engenharia-de-producao/ppc-i/ementario.json';
import producaoPpc1Optativas from './cursos/juazeiro/engenharia-de-producao/ppc-i/optativas.json';
import artesVisuaisPpc1 from './cursos/juazeiro/artes-visuais/ppc-i/grade.json';
import artesVisuaisPpc1Ementario from './cursos/juazeiro/artes-visuais/ppc-i/ementario.json';
import artesVisuaisPpc1Optativas from './cursos/juazeiro/artes-visuais/ppc-i/optativas.json';
import cienciasSociaisPpc1 from './cursos/juazeiro/ciencias-sociais/ppc-i/grade.json';
import cienciasSociaisPpc1Ementario from './cursos/juazeiro/ciencias-sociais/ppc-i/ementario.json';
import cienciasSociaisPpc1Optativas from './cursos/juazeiro/ciencias-sociais/ppc-i/optativas.json';

// Campus Ciências Agrárias
import veterinariaPpc1 from './cursos/ciencias-agrarias/medicina-veterinaria/ppc-i/grade.json';
import veterinariaPpc1Ementario from './cursos/ciencias-agrarias/medicina-veterinaria/ppc-i/ementario.json';
import veterinariaPpc1Optativas from './cursos/ciencias-agrarias/medicina-veterinaria/ppc-i/optativas.json';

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
 
function makeCourse(data, ppc, ementario, optativas) {
    return {
        name: `${data.name} (${ppc})`,
        ppc,
        semesters: data.semesters,
        components: data.components,
        workTime: countWorkTime(data),
        ementario,
        optativas,
    };
}

// As chaves são os ids das rotas (/course/:id) e do progresso salvo no navegador:
// não renumerar.
const courses = {
    // Campus Juazeiro
    1: makeCourse(ambientalPpc1, 'PPC I', ambientalPpc1Ementario, ambientalPpc1Optativas),
    2: makeCourse(civilPpc1, 'PPC I', civilPpc1Ementario, civilPpc1Optativas),
    3: makeCourse(computacaoPpc3, 'PPC III', computacaoPpc3Ementario, computacaoPpc3Optativas),
    4: makeCourse(eletricaPpc1, 'PPC I', eletricaPpc1Ementario, eletricaPpc1Optativas),
    5: makeCourse(mecanicaPpc1, 'PPC I', mecanicaPpc1Ementario, mecanicaPpc1Optativas),
    6: makeCourse(producaoPpc1, 'PPC I', producaoPpc1Ementario, producaoPpc1Optativas),
    7: makeCourse(artesVisuaisPpc1, 'PPC I', artesVisuaisPpc1Ementario, artesVisuaisPpc1Optativas),
    8: makeCourse(cienciasSociaisPpc1, 'PPC I', cienciasSociaisPpc1Ementario, cienciasSociaisPpc1Optativas),
    9: makeCourse(computacaoPpc4, 'PPC IV', computacaoPpc4Ementario, computacaoPpc4Optativas),

    // Campus Ciências Agrárias
    10: makeCourse(veterinariaPpc1, 'PPC I', veterinariaPpc1Ementario, veterinariaPpc1Optativas),
}

export { courses }
export default courses; 
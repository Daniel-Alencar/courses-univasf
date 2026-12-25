import React from 'react';
import Button from '@material-ui/core/Button';

// Leva as disciplinas marcadas aqui para o gradesunivasf (montador de grade),
// que já abre com elas marcadas e pede confirmação. Tudo fica no navegador do aluno:
// os dados vão depois do "#" no endereço e não passam por servidor nenhum.
// Vale para os cursos que o gradesunivasf já tem: as engenharias de Juazeiro (ids 1 a 6) e Computação PPC IV (9).
// O gradesunivasf lê o "curso" e abre direto no curso certo.
const DESTINO = 'https://lincolnarthur.github.io/gradesunivasf/';
const CURSOS = ['1', '2', '3', '4', '5', '6', '9'];

export default function MontarGrade({ id }) {
    if (!CURSOS.includes(String(id))) return null;

    const abrir = () => {
        const succeed = JSON.parse(localStorage.getItem(`succeed:${id}`) || 'null');
        const dados = JSON.stringify({ origem: 'courses-univasf', curso: Number(id), succeed });
        const b64 = btoa(unescape(encodeURIComponent(dados)))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        // ?curso=N vai sempre junto: o gradesunivasf abre no curso certo mesmo se o #importar se perder
        window.location.href = `${DESTINO}?curso=${id}#importar=${b64}`;
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0 16px' }}>
            <Button variant="contained" color="primary" onClick={abrir}>
                Montar minha grade
            </Button>
        </div>
    );
}

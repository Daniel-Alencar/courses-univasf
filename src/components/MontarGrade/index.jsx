import React from 'react';
import Button from '@material-ui/core/Button';

// Leva as disciplinas marcadas aqui para o gradesunivasf (montador de grade),
// que já abre com elas marcadas e pede confirmação. Tudo fica no navegador do aluno:
// os dados vão depois do "#" no endereço e não passam por servidor nenhum.
// Por enquanto só Eng. de Computação (PPC novo, curso 9), que é o curso do gradesunivasf.
const DESTINO = 'https://lincolnarthur.github.io/gradesunivasf/';

export default function MontarGrade({ id }) {
    if (String(id) !== '9') return null;

    const abrir = () => {
        const succeed = JSON.parse(localStorage.getItem(`succeed:${id}`) || 'null');
        const dados = JSON.stringify({ origem: 'courses-univasf', curso: Number(id), succeed });
        const b64 = btoa(unescape(encodeURIComponent(dados)))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        window.location.href = `${DESTINO}#importar=${b64}`;
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0 16px' }}>
            <Button variant="contained" color="primary" onClick={abrir}>
                Montar minha grade
            </Button>
        </div>
    );
}

# Dados dos cursos

Os dados de cada curso ficam numa pasta por campus, curso e PPC:

```
cursos/
  <campus>/
    <curso>/
      <ppc>/
        grade.json       disciplinas, semestres, carga horária e pré-requisitos
        ementario.json   objetivos, ementa, bibliografia...
        optativas.json   disciplinas optativas, por trilha
```

Os nomes das pastas são em minúsculas, sem acentos e com hífens. Os PPCs usam
algarismos romanos: `ppc-i`, `ppc-ii`, `ppc-iii`...

| Pasta | Curso | Id na rota |
| --- | --- | --- |
| `juazeiro/engenharia-agricola-e-ambiental/ppc-i` | Engenharia Agrícola e Ambiental (PPC I) | 1 |
| `juazeiro/engenharia-civil/ppc-i` | Engenharia Civil (PPC I) | 2 |
| `juazeiro/engenharia-de-computacao/ppc-iii` | Engenharia de Computação (PPC III) | 3 |
| `juazeiro/engenharia-de-computacao/ppc-iv` | Engenharia de Computação (PPC IV), **ementário e optativas preenchidos** | 9 |
| `juazeiro/engenharia-eletrica/ppc-i` | Engenharia Elétrica (PPC I) | 4 |
| `juazeiro/engenharia-mecanica/ppc-i` | Engenharia Mecânica (PPC I) | 5 |
| `juazeiro/engenharia-de-producao/ppc-i` | Engenharia de Produção (PPC I) | 6 |
| `juazeiro/artes-visuais/ppc-i` | Artes Visuais (PPC I) | 7 |
| `juazeiro/ciencias-sociais/ppc-i` | Ciências Sociais (PPC I) | 8 |
| `ciencias-agrarias/medicina-veterinaria/ppc-i` | Medicina Veterinária (PPC I) | 10 |

O id na rota (`/course/<id>`) também identifica o progresso que o aluno salvou no
navegador. Não renumere.

## Ementário

O ementário aparece quando o aluno clica com o botão direito num card de disciplina (ou
faz um toque longo no celular). Enquanto o arquivo estiver vazio, a janela mostra só o
semestre, a carga horária e os pré-requisitos (tirados da grade) e avisa que a ementa
ainda não está disponível. Não é preciso mexer em código para preencher: basta editar o
`ementario.json`.

```json
{
  "fonte": {
    "label": "PPC de Engenharia Civil (2019), seção 5 Ementário",
    "url": "https://exemplo.univasf.edu.br/ppc.pdf"
  },
  "disciplinas": {
    "Cálculo I": {
      "creditos": 4,
      "cargaHoraria": { "teorica": 60, "pratica": 0, "extensao": 0 },
      "preRequisitos": [],
      "coRequisitos": [],
      "objetivos": "Texto dos objetivos.",
      "ementa": "Texto da ementa.",
      "bibliografia": {
        "basica": ["AUTOR, A. Título. Editora, 2010."],
        "complementar": ["AUTOR, B. Título. Editora, 2015."]
      }
    }
  }
}
```

- **`fonte`**: de onde vieram os dados, mostrado como link no rodapé da janela. Pode ficar `null`.
- **Chave de cada disciplina**: o nome **exatamente** como está no card, ou seja, o campo
  `"name"` no `grade.json`, com as mesmas maiúsculas, abreviações e acentos.
  Outra opção é usar a sigla: adicione `"sigla": "CDI-I"` à disciplina no `grade.json` e use
  `"CDI-I"` como chave aqui. É o que o PPC IV de Computação faz.
- **Todos os campos da disciplina são opcionais.** O que faltar não aparece:
  - **`preRequisitos`**: se ficar de fora, a janela usa os pré-requisitos da grade.
  - **`cargaHoraria`**: a divisão só é exibida se a soma bater com a carga horária do card.
    O total vem sempre do `grade.json`.

Disciplinas sem entrada (Optativas, Eletivas, TCC...) simplesmente mostram o aviso de
ementa indisponível.

## Optativas

Quando o `optativas.json` tem pelo menos um grupo, a página da grade mostra o botão
**Disciplinas optativas**. Ele abre a lista por trilha, e clicar numa disciplina mostra as
informações dela, buscadas no `ementario.json` pela sigla ou pelo nome, como nos cards.
Com `"grupos": []`, o botão não aparece.

```json
{
  "descricao": "É preciso cursar 240 h em optativas, de qualquer trilha.",
  "grupos": [
    {
      "nome": "Engenharia de Software",
      "descricao": "Texto curto sobre a trilha (opcional).",
      "disciplinas": [
        {
          "name": "Fábrica de Software",
          "sigla": "FS",
          "workload": 60,
          "preRequisitos": ["Engenharia de Software II (ES-II)"],
          "coRequisitos": []
        }
      ]
    }
  ]
}
```

Só `nome` (do grupo) e `name` (da disciplina) são obrigatórios. Um curso sem trilhas
pode usar um único grupo, por exemplo `"nome": "Optativas"`.

## Novo curso ou novo PPC

1. Crie a pasta `cursos/<campus>/<curso>/<ppc>/` com o `grade.json`, o `ementario.json` e o
   `optativas.json`. Os dois últimos podem começar vazios:
   `{ "fonte": null, "disciplinas": {} }` e `{ "descricao": null, "grupos": [] }`.
2. Em `src/data/index.js`, importe os três arquivos e registre o curso com
   `makeCourse(grade, 'PPC X', ementario, optativas)` usando um id novo.
3. Em `src/pages/Courses/index.jsx`, adicione o curso à lista da página inicial ou, se for
   um novo PPC de um curso existente, coloque o id no início da lista `ppcs` dele.

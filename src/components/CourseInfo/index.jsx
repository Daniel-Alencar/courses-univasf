import React from 'react';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';
import Chip from '@material-ui/core/Chip';
import Link from '@material-ui/core/Link';
import Typography from '@material-ui/core/Typography';
import makeStyles from '@material-ui/styles/makeStyles';

const useStyles = makeStyles((theme) => ({
    chips: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: theme.spacing(1),
        marginBottom: theme.spacing(2),
    },
    section: {
        marginBottom: theme.spacing(2),
    },
    heading: {
        fontWeight: 600,
        marginBottom: theme.spacing(0.5),
    },
    list: {
        margin: 0,
        paddingLeft: theme.spacing(3),
    },
    source: {
        marginTop: theme.spacing(1),
    },
}));

function Section({ title, children }) {
    const classes = useStyles();
    return (
        <div className={classes.section}>
            <Typography variant="subtitle2" className={classes.heading}>
                {title}
            </Typography>
            {children}
        </div>
    );
}

function ItemList({ items }) {
    const classes = useStyles();
    return (
        <ul className={classes.list}>
            {items.map((item) => (
                <li key={item}>
                    <Typography variant="body2">{item}</Typography>
                </li>
            ))}
        </ul>
    );
}

function hours(value) {
    return `${value} h`;
}

// Procura a disciplina no ementário do curso: pela sigla (campo "sigla" no JSON da
// grade) ou, se não houver, pelo nome exatamente como aparece no card.
function findInfo(ementario, subject) {
    const disciplinas = (ementario && ementario.disciplinas) || {};
    return (subject.sigla && disciplinas[subject.sigla]) || disciplinas[subject.name] || null;
}

// Informações de uma disciplina: carga horária e requisitos sempre; objetivos,
// ementa e bibliografia quando estiverem no ementário do curso.
// Formato do ementário: src/data/cursos/README.md
export default function CourseInfo({ subject, course, onClose }) {
    const classes = useStyles();
    if (!subject) return null;

    const info = findInfo(course.ementario, subject);
    const source = course.ementario && course.ementario.fonte;
    const list = (value) => (Array.isArray(value) ? value : []);
    const { components } = course;

    // requisitos: do ementário quando houver (trazem os co-requisitos); senão, os da grade
    // disciplinas da grade têm "prerequisite" (posições na grade); optativas trazem
    // "preRequisitos"/"coRequisitos" já por extenso (optativas.json)
    const gridPrerequisites = subject.prerequisite
        ? subject.prerequisite.map(({ period, id }) => components[period][id].name)
        : list(subject.preRequisitos);
    const prerequisites = info && info.preRequisitos ? list(info.preRequisitos) : gridPrerequisites;
    const corequisites = info && info.coRequisitos ? list(info.coRequisitos) : list(subject.coRequisitos);

    // a divisão teórica/prática/extensão só aparece se bater com a carga horária da
    // grade (no PPC, Empreendedorismo tem 30 h na matriz e 60 h no ementário)
    const ch = info && info.cargaHoraria;
    const showSplit = Boolean(ch)
        && (ch.teorica || 0) + (ch.pratica || 0) + (ch.extensao || 0) === subject.workload;
    const bib = {
        basica: list(info && info.bibliografia && info.bibliografia.basica),
        complementar: list(info && info.bibliografia && info.bibliografia.complementar),
    };

    return (
        <Dialog open onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
            <DialogTitle>
                {subject.name}
                {subject.sigla && ` (${subject.sigla})`}
            </DialogTitle>
            <DialogContent dividers>
                <div className={classes.chips}>
                    <Chip
                        size="small"
                        label={subject.optativa ? 'Optativa' : `${subject.period + 1}º semestre`}
                    />
                    <Chip size="small" color="primary" label={`Carga horária: ${hours(subject.workload)}`} />
                    {showSplit && <Chip size="small" variant="outlined" label={`Teórica: ${hours(ch.teorica || 0)}`} />}
                    {showSplit && <Chip size="small" variant="outlined" label={`Prática: ${hours(ch.pratica || 0)}`} />}
                    {showSplit && ch.extensao > 0 && (
                        <Chip size="small" variant="outlined" label={`Extensão: ${hours(ch.extensao)}`} />
                    )}
                    {info && info.creditos && (
                        <Chip size="small" variant="outlined" label={`${info.creditos} créditos`} />
                    )}
                </div>

                <Section title="Pré-requisitos">
                    {prerequisites.length
                        ? <ItemList items={prerequisites} />
                        : <Typography variant="body2" color="textSecondary">Nenhum</Typography>}
                </Section>

                {corequisites.length > 0 && (
                    <Section title="Co-requisitos">
                        <ItemList items={corequisites} />
                    </Section>
                )}

                {info && info.objetivos && (
                    <Section title="Objetivos">
                        <Typography variant="body2">{info.objetivos}</Typography>
                    </Section>
                )}

                {info && info.ementa && (
                    <Section title="Ementa">
                        <Typography variant="body2">{info.ementa}</Typography>
                    </Section>
                )}

                {bib.basica.length > 0 && (
                    <Section title="Bibliografia básica">
                        <ItemList items={bib.basica} />
                    </Section>
                )}

                {bib.complementar.length > 0 && (
                    <Section title="Bibliografia complementar">
                        <ItemList items={bib.complementar} />
                    </Section>
                )}

                {!info && (
                    <Typography variant="body2" color="textSecondary">
                        Ementa ainda não disponível para esta disciplina.
                    </Typography>
                )}

                {info && source && source.url && (
                    <Typography variant="caption" color="textSecondary" component="p" className={classes.source}>
                        Fonte:{' '}
                        <Link href={source.url} target="_blank" rel="noopener noreferrer">
                            {source.label || source.url}
                        </Link>
                    </Typography>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">Fechar</Button>
            </DialogActions>
        </Dialog>
    );
}

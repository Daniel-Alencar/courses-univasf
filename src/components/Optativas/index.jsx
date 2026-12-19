import React, { useState } from 'react';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Typography from '@material-ui/core/Typography';
import makeStyles from '@material-ui/styles/makeStyles';

import CourseInfo from '../CourseInfo';

const useStyles = makeStyles((theme) => ({
    wrapper: {
        display: 'flex',
        justifyContent: 'center',
        margin: '4px 0 16px',
    },
    intro: {
        marginBottom: theme.spacing(2),
    },
    group: {
        marginBottom: theme.spacing(2),
    },
    groupTitle: {
        fontWeight: 600,
    },
    workload: {
        marginLeft: theme.spacing(2),
        whiteSpace: 'nowrap',
    },
}));

function requisitos(disciplina) {
    const partes = [];
    if (disciplina.preRequisitos && disciplina.preRequisitos.length) {
        partes.push(`Pré-requisitos: ${disciplina.preRequisitos.join(', ')}`);
    }
    if (disciplina.coRequisitos && disciplina.coRequisitos.length) {
        partes.push(`Co-requisitos: ${disciplina.coRequisitos.join(', ')}`);
    }
    return partes.length ? partes.join(' · ') : 'Sem pré-requisitos';
}

// Botão "Disciplinas optativas" na página da grade. Lista as optativas do PPC por
// trilha (course.optativas, de optativas.json); clicar numa abre as informações dela.
// Não aparece se o curso ainda não tiver optativas cadastradas.
export default function Optativas({ course }) {
    const classes = useStyles();
    const [open, setOpen] = useState(false);
    const [subject, setSubject] = useState(null);

    const optativas = course && course.optativas;
    const grupos = (optativas && optativas.grupos) || [];
    if (!grupos.length) return null;

    return (
        <div className={classes.wrapper}>
            <Button variant="outlined" color="primary" onClick={() => setOpen(true)}>
                Disciplinas optativas
            </Button>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth scroll="paper">
                <DialogTitle>Disciplinas optativas</DialogTitle>
                <DialogContent dividers>
                    {optativas.descricao && (
                        <Typography variant="body2" className={classes.intro}>
                            {optativas.descricao}
                        </Typography>
                    )}

                    {grupos.map((grupo) => (
                        <div key={grupo.nome} className={classes.group}>
                            <Typography variant="subtitle1" className={classes.groupTitle}>
                                {grupo.nome}
                            </Typography>
                            {grupo.descricao && (
                                <Typography variant="body2" color="textSecondary">
                                    {grupo.descricao}
                                </Typography>
                            )}
                            <List dense>
                                {grupo.disciplinas.map((disciplina) => (
                                    <ListItem
                                        button
                                        key={disciplina.sigla || disciplina.name}
                                        onClick={() => setSubject({ ...disciplina, optativa: true })}
                                    >
                                        <ListItemText
                                            primary={disciplina.sigla
                                                ? `${disciplina.name} (${disciplina.sigla})`
                                                : disciplina.name}
                                            secondary={requisitos(disciplina)}
                                        />
                                        {disciplina.workload && (
                                            <Typography
                                                variant="body2"
                                                color="textSecondary"
                                                className={classes.workload}
                                            >
                                                {disciplina.workload}h
                                            </Typography>
                                        )}
                                    </ListItem>
                                ))}
                            </List>
                        </div>
                    ))}

                    <Typography variant="caption" color="textSecondary">
                        Clique numa disciplina para ver a ementa.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} color="primary">Fechar</Button>
                </DialogActions>
            </Dialog>

            <CourseInfo subject={subject} course={course} onClose={() => setSubject(null)} />
        </div>
    );
}

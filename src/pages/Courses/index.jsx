import React, { useState } from "react";
import { useStyles } from "./styles";
import { useHistory } from "react-router";

import Card from "@material-ui/core/Card";
import CardActionArea from "@material-ui/core/CardActionArea";
import Chip from "@material-ui/core/Chip";
import Typography from "@material-ui/core/Typography";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemText from "@material-ui/core/ListItemText";

import Header from "../../components/Header";
import courseData from "../../data";
import Footer from "../../components/Footer";

// icons
import { BsFillCpuFill, BsFillGearFill, BsPeopleFill } from "react-icons/bs";
import { IoMdConstruct } from "react-icons/io";
import { GiThreeLeaves } from "react-icons/gi";
import { RiStickyNoteFill } from "react-icons/ri";
import { AiFillThunderbolt } from "react-icons/ai";
import { FaPaintBrush, FaPaw } from "react-icons/fa";

/* =========================
   Lista de cursos
   ppcs: ids (em src/data) dos PPCs do curso, do mais recente ao mais antigo.
   Com mais de um, o aluno escolhe qual abrir.
========================= */
const courses = [
  {
    id: 1,
    name: "Engenharia Agrícola e Ambiental",
    campus: "juazeiro",
    icon: <GiThreeLeaves />,
    ppcs: [1]
  },
  {
    id: 2,
    name: "Engenharia Civil",
    campus: "juazeiro",
    icon: <IoMdConstruct />,
    ppcs: [2]
  },
  {
    id: 3,
    name: "Engenharia de Computação",
    campus: "juazeiro",
    icon: <BsFillCpuFill />,
    ppcs: [9, 3]
  },
  {
    id: 4,
    name: "Engenharia Elétrica",
    campus: "juazeiro",
    icon: <AiFillThunderbolt />,
    ppcs: [4]
  },
  {
    id: 5,
    name: "Engenharia Mecânica",
    campus: "juazeiro",
    icon: <BsFillGearFill />,
    ppcs: [5]
  },
  {
    id: 6,
    name: "Engenharia de Produção",
    campus: "juazeiro",
    icon: <RiStickyNoteFill />,
    ppcs: [6]
  },
  {
    id: 7,
    name: "Artes Visuais",
    campus: "juazeiro",
    icon: <FaPaintBrush />,
    ppcs: [7]
  },
  {
    id: 8,
    name: "Ciências Sociais",
    campus: "juazeiro",
    icon: <BsPeopleFill />,
    ppcs: [8]
  },
  {
    id: 10,
    name: "Medicina Veterinária",
    campus: "ciências agrárias",
    icon: <FaPaw />,
    ppcs: [10]
  }
];

const CAMPUS_LABELS = {
  "juazeiro": "Campus Juazeiro",
  "ciências agrárias": "Campus Ciências Agrárias"
};

// "10 semestres · 3.630 h" a partir dos dados do PPC
function summary(ppcId) {
  const data = courseData[ppcId];
  const semesters = data.components.length;
  return `${semesters} semestres · ${data.workTime.toLocaleString("pt-BR")} h`;
}

function Courses({ paletteType, setPaletteType }) {
  const classes = useStyles();
  const history = useHistory();

  // campus selecionado
  const [campus, setCampus] = useState("juazeiro");

  // curso com mais de um PPC aguardando escolha
  const [ppcCourse, setPpcCourse] = useState(null);

  const openCourse = course => {
    if (course.ppcs.length > 1) setPpcCourse(course);
    else history.push(`/course/${course.ppcs[0]}`);
  };

  // filtra cursos pelo campus
  const filteredCourses = courses.filter(
    course => course.campus === campus
  );

  return (
    <div className={classes.root}>
      <Header
        paletteType={paletteType}
        setPaletteType={setPaletteType}
        campus={campus}
        setCampus={setCampus}
        showCampusSelect={true}
      />

      <main className={classes.body}>
        <div className={classes.intro}>
          <Typography variant="h5" component="h1" className={classes.title}>
            Escolha o seu curso
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {CAMPUS_LABELS[campus]} · {filteredCourses.length}{" "}
            {filteredCourses.length === 1 ? "curso" : "cursos"}. Marque as disciplinas
            que você já cursou e acompanhe o seu progresso.
          </Typography>
        </div>

        {filteredCourses.length === 0 ? (
          <Typography variant="body1" color="textSecondary" className={classes.empty}>
            Nenhum curso cadastrado para este campus ainda.
          </Typography>
        ) : (
          <div className={classes.grid}>
            {filteredCourses.map(course => (
              <Card key={course.id} className={classes.card} elevation={1}>
                <CardActionArea
                  className={classes.cardAction}
                  onClick={() => openCourse(course)}
                >
                  <span className={classes.icon}>{course.icon}</span>
                  <Typography variant="subtitle1" component="h2" className={classes.name}>
                    {course.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" className={classes.meta}>
                    {summary(course.ppcs[0])}
                  </Typography>
                  <div className={classes.chips}>
                    {course.ppcs.map((ppcId, index) => (
                      <Chip
                        key={ppcId}
                        size="small"
                        variant="outlined"
                        color={index === 0 ? "primary" : "default"}
                        label={course.ppcs.length > 1 && index === 0
                          ? `${courseData[ppcId].ppc} · atual`
                          : courseData[ppcId].ppc}
                      />
                    ))}
                  </div>
                </CardActionArea>
              </Card>
            ))}
          </div>
        )}

        <Dialog
          open={Boolean(ppcCourse)}
          onClose={() => setPpcCourse(null)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle disableTypography>
            <Typography variant="h6" component="h2">{ppcCourse?.name}</Typography>
            <Typography variant="body2" color="textSecondary">
              Escolha o PPC (projeto pedagógico) da sua matriz
            </Typography>
          </DialogTitle>
          <List>
            {ppcCourse?.ppcs.map((ppcId, index) => (
              <ListItem
                button
                key={ppcId}
                onClick={() => history.push(`/course/${ppcId}`)}
              >
                <ListItemText
                  primary={`${courseData[ppcId].ppc} · ${index === 0 ? "atual" : "anterior"}`}
                  secondary={summary(ppcId)}
                />
              </ListItem>
            ))}
          </List>
        </Dialog>
      </main>

      <Footer
        paletteType={paletteType}
        setPaletteType={setPaletteType}
      />
    </div>
  );
}

export default Courses;

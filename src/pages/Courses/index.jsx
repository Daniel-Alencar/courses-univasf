import React, { useState } from "react";
import { useStyles, ContainerGrid, ContainerBody } from "./styles";
import { useHistory } from "react-router";

import Button from "@material-ui/core/Button";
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

      <ContainerBody>
        {/* 
        
        <Typography
          className={classes.title}
          variant="h5"
          color="textSecondary"
        >
          Selecione o curso
        </Typography> 
        
        */}

        <ContainerGrid>
          {filteredCourses.map(course => (
            <Button
              key={course.id}
              startIcon={course.icon}
              className={classes.button}
              color="primary"
              variant="contained"
              onClick={() => openCourse(course)}
            >
              {course.name}
            </Button>
          ))}
        </ContainerGrid>

        <Dialog open={Boolean(ppcCourse)} onClose={() => setPpcCourse(null)}>
          <DialogTitle>{ppcCourse?.name}: escolha o PPC</DialogTitle>
          <List>
            {ppcCourse?.ppcs.map((ppcId, index) => (
              <ListItem
                button
                key={ppcId}
                onClick={() => history.push(`/course/${ppcId}`)}
              >
                <ListItemText
                  primary={courseData[ppcId].ppc}
                  secondary={index === 0 ? "Atual" : "Anterior"}
                />
              </ListItem>
            ))}
          </List>
        </Dialog>
      </ContainerBody>

      <Footer
        paletteType={paletteType}
        setPaletteType={setPaletteType}
      />
    </div>
  );
}

export default Courses;

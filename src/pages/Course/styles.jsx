import styled from "styled-components";

export const ContainerGrid = styled.div`
    padding-left: 10px;
    padding-right: 10px;

    width: 100vw;
    /* ocupa o espaço que sobra na página (o pai é uma coluna flex de 100vh), em vez de
       uma altura calculada à mão: assim a grade se ajusta quando há elementos extras
       acima dela (ex.: botões "Montar minha grade" / "Disciplinas optativas") */
    flex: 1 1 0;
    min-height: 0;
    /* espaço do rodapé, que é fixo na tela */
    margin-bottom: 40px;
    box-sizing: border-box;
    overflow-x: auto;
    overflow-y: auto;
    
    display: flex;

    // margin-bottom: 60px;

    &::-webkit-scrollbar {
        display: none;
    }
    
    /*
    &::-webkit-scrollbar-corner {
        border-radius: 50px;

        // border: 3px black solid;
    }
    &::-webkit-scrollbar-track {
        border-radius: 50px;

        // border: 3px green solid;
    }
    &::-webkit-scrollbar-thumb {
        background-color: #00000026;

        border-radius: 50px;

        // border: 3px black solid;
    }

    &::-webkit-scrollbar-track-piece {
        background-color: #00000026;

        // border: 3px yellow solid;
    }
    &::-webkit-scrollbar-button {
        // border: 3px green solid;

        display: block;
        height: 5px;
        width: 5px;
    }
    */
`
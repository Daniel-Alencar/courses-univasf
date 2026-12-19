import React, {useState, forwardRef, useImperativeHandle} from 'react'
import Button from '@material-ui/core/Button'
import makeStyles  from '@material-ui/styles/makeStyles';
import Typography  from '@material-ui/core/Typography'; 
import '../../index.css'


const useStyles = makeStyles((theme, available, active) => {
    return ({
        course: {
            width: 140, 
            height: 70, 
            padding: 2.5, 
            textTransform: 'none',
            margin: 4,  
        }, 
        text: {
            width: '95%',
            textAlign: 'left',
            fontSize: 12, 
        },
        workload: {
            position: 'absolute',
            right: 6,
            bottom: 2,
            fontSize: 10,
            lineHeight: 1.2,
            opacity: 0.75,
            pointerEvents: 'none',
        }
    });
})

const Course = forwardRef(({course, onChange, disable, status, onLegend, showWorkload, onInfo}, ref) => {
    
        
    const [active, setActive] = useState(status);
    const [available, setAvailable] = useState(disable); 

    useImperativeHandle(ref, () => ({ 
        setState(available, active) {
            setActive(active);
            setAvailable(available);
        }
    }));

    const handleToState = () => {
        if (onLegend) return; 
        const update = !active 
        if (!available) {
            setAvailable(true);
        }
        setActive(update);
        onChange(update, course);
    }

    const classes = useStyles(available, active);  

    // botão direito (ou toque longo no celular) abre as informações da disciplina
    const handleContextMenu = (event) => {
        if (!onInfo) return;
        event.preventDefault();
        onInfo(course);
    }

    return (
        <Button 
            className={classes.course}
            color={active? 'primary' : 'secondary' }
            onClick={() => handleToState()}
            onContextMenu={handleContextMenu}
            title={onInfo ? 'Botão direito: informações da disciplina' : undefined}
            variant={available? 'contained' : 'outlined' }
        >
            <Typography 
                className={classes.text} 
                variant='caption'
                align='left' 
                color={active? 'error' : 'inherit'}
            >
                {course.name} 
            </Typography>          
            {showWorkload && (
                <span className={classes.workload}>{course.workload}h</span>
            )}
        </Button>
    )
});

export default Course; 
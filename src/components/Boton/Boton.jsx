export const Boton = ({text, color, onclick}) => {

    // Estilos internos con mejor legibilidad y apariencia.
    const style = {
        // Estilos base
        padding: '10px 20px',
        margin: '5px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        transition: 'background-color 0.2s',
        color: 'white',
        backgroundColor: color,
        border: 'none'
    }

    return(
        <button onClick={onclick} style={style}>{text}</button>
    )
}
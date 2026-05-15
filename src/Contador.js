import React, { useState } from 'react';

const Contador = () => {
    const [contador, setContador] = useState(0);

    const incrementarContador = () => {
        setContador(contador + 1);
    };

    return (
        <div>
            <h1>Contador: {contador}</h1>
            <button onClick={incrementarContador}>Clique aqui</button>
        </div>
    );   
};

export default Contador;
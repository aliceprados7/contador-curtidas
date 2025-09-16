import React, { useState, useEffect } from 'react';

export function Contador(){
  const [contador, setContador] = useState(0);

  useEffect(() =>{
    console.log('Componente montado');
  },[]);
  useEffect(() =>{
    document.title = 'contagem de curtidas: ${contador}';
    console.log('Componente atualizado ou montado. Novo valor do contador: ', contador);
    return() =>{
      console.log('Função de limpeza executada. O contador será removido. ');
    };
  },[contador]);

  const incrementar = () => {
      setContador(contador + 1);
  };


  return (
    <div>
      <h2>Contador de curtidas</h2>
      <p>curtidas do post: {contador}</p>
      <button onClick={incrementar}>Curtidas</button>
    </div>
  );
}
import { useState } from 'react'
import './App.css'
import Card from './components/Card';

function App() {
  const [typeUser, setTypeUser] = useState(true);

  function switchTypeUser(typeUserParams: boolean) {
    setTypeUser(typeUserParams);
  }

  return (
    <main>
      <h1 id='title'> Status - Bip: Um Aplicativo Mobile Baseado em Agente Ensinável para o
        Desenvolvimento do Pensamento Computacional em Crianças de 5
        a 7 Anos. </h1>

      <div id='container-button'>
        <button className='btn btn-info' onClick={() => switchTypeUser(true)}> Sou visitante </button>
        <button className='btn btn-primary' onClick={() => switchTypeUser(false)}> Sou professor </button>        
      </div>

      <p id='option-chosen'> Opção escolhida: {typeUser ? "visitante" : "professor"}</p>

      <div id='container-cards'>
        <Card typeUser={typeUser}/>
      </div>
    </main>
  )
}

export default App

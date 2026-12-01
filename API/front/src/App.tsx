import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListarChamados from './Componentes/ListarChamados';
import CadastrarChamado from './Componentes/CadastrarChamado';
import ListarChamadosNaoResolvidos from './Componentes/ListarChamadosNaoResolvidos';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
          <nav>
              <ul>
                  <li>
                      <Link to="/">Lista de Chamados</Link>
                  </li>
                  <li>
                      <Link to="pages/chamado/cadastrar">Cadastro de Chamados</Link>
                  </li>
                  <li>
                    <Link to="pages/chamado/resolvidos">Chamados Resolvidos</Link>
                  </li>
              </ul>
          </nav>
          <Routes>
              <Route path="/" element={<ListarChamados />} />
              <Route path="pages/chamado/cadastrar" element={<CadastrarChamado />} />
              <Route path="pages/chamado/resolvidos" element={<ListarChamadosNaoResolvidos />} />
          </Routes>
      </div>
    </BrowserRouter>        
  );
}

export default App;
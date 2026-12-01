import axios from "axios";
import { useEffect, useState } from "react";
import Chamado from "../Modelos/Chamado";
import { Link } from "react-router-dom";


function ListarChamados(){

    const [Chamado, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarChamado();
    }, [])

    async function listarChamado(){
        try{
            const resposta = await axios.get<Chamado[]>("http://localhost:5000/api/chamado/listar");
            console.log(resposta);
            setChamados(resposta.data);
        } catch (error){
            console.log(error);
        }
    }

    return(
        <div>
            <h1>Listar Chamados</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Descricao</th>
                        <th>Status</th>
                        <th>CriadoEm</th>
                    </tr>
                </thead>
                <tbody>
                    {Chamado.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.status}</td>
                            <td>{chamado.criadoEm}</td>
                            <td>
                                <button>
                                    <Link to={`pages/chamado/alterar/${chamado.id}`}>Alterar</Link>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarChamados;
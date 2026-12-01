import { useState } from "react";
import axios from "axios";
import Chamado from "../Modelos/Chamado";

function CadastrarChamado(){
    const [descricao, setDescricao] = useState("");

    function submeterChamado(e: any){
        e.preventDefault();
        inviarChamadoAPI();
    }

    async function inviarChamadoAPI(){

        const chamado: Chamado = {
            descricao
        }

        try{
            const resposta = await axios.post("http://localhost:5000/api/chamado/cadastrar", chamado);
            console.log(resposta.data);
        }catch(error){
            console.log(error);
        }          
    }

    return(
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Cadastrar Chamado</h1>

                <div>
                    <label>Descrição</label>
                    <input type="text" onChange={(e) => setDescricao(e.target.value)} required />
                </div>

                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarChamado;
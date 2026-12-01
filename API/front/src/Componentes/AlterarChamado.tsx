import { useEffect, useState } from "react";
import axios from "axios";
import Chamado from "../Modelos/Chamado";
import { useParams } from "react-router-dom";

function AlterarChamado(){
    const [descricao, setDescricao] = useState("");
    const [status, setStatus] = useState("");
    const {id} = useParams();

    useEffect(() => {
        buscarChamadoAPI(Number(id));
    }, [])

    function submeterChamado(e: any){
        e.preventDefault();
        inviarChamadoAPI();
    }

        async function buscarChamadoAPI(id: number){
        try{
            const resposta = await axios.get<Chamado>(`http://localhost:5210/api/chamado/buscar/${id}`);
            setDescricao(resposta.data.descricao);
            setStatus(resposta.data.status!);
        }catch(error){
            console.log(error);
        }  
    }

    async function inviarChamadoAPI(){

        const chamado: Chamado = {
            descricao
        }

        try{
            const resposta = await axios.patch(`http://localhost:5000/api/chamado/alterar/${chamado.id}`, chamado);
            console.log(resposta.data);
        }catch(error){
            console.log(error);
        }          
    }

    return(
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Alterar Chamado</h1>

                <div>
                    <label>Descrição</label>
                    <input type="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
                </div>

                <div>
                    <label>Status Chamado</label>
                    <input type="checkbox" name="" id="" />
                </div>
                

                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default AlterarChamado;
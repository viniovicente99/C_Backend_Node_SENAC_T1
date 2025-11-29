import express from "express";

const app = express();

app.use(express.json()); //express ler em json

let frutas = ["Uva", "Carambola", "Melância", "Maracujá", "Morango"];

//rota que o cliente irá solicitar
//get com a rota / é a rota padrão
app.get("/", (req, res) =>{

    //retornando uma mensagem ao cliente
    res.send("Hello world");
})

//rota usuario/1
app.get("/usuario/:id", (req,res) => {
    let id = req.params.id;

    res.send(`O cliente deseja ver o usuário do id: ${id}`);
})

app.get("/aluno/:nome/:curso", (req,res) => {

    
    let novoAluno = {
        nome: req.params.nome,
        curso: req.params.curso
    }
    
     res.send(novoAluno)
})

app.post("/frutas", (req,res) => { //post para cadastrar

    let novaFruta = req.body.nome; //como vai cadastrar é pego no body

    frutas.push(novaFruta); //push para adicionar o que o usuário mandou pra lista frutas acima

    res.send("Fruta cadastrada com sucesso");

})

app.get("/frutas/" , (req,res) => { //pegar todas as frutas depois de cadastradas

    res.send(`${frutas}`);
})

app.put("/frutas/:posicao", (req,res) => { //atualizar um parametro especifico

    frutas[req.params.posicao] = req.body.nome

    res.send("Atualizado com sucesso.");

})

app.delete("/frutas/:posicao", (req,res) => { //deletar um parametro especifico

    const posicao = req.params.posicao;

    frutas.splice(posicao, 1); //posição 1, deletar somente 1

    res.send("Deletado com sucesso.");

})

//app listen precisa estar como última instrução
app.listen(3000, ()=>{
    console.log("Iniciando servidor")
})
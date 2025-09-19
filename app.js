const express = require('express')
const app = express()
const port = 3000

//interpretar JSON enviado no body
app.use(express.json())

let dadosAPI = [{

  "id":"1",
  "Nome": "Josias",
  "Idade": 46,
  "Casado":true,
  "Salario":3000,
  "Emprego":true
},
{
  "id":"2",
  "Nome": "Catia",
  "Idade": 46,
  "Casado":true,
  "Salario":3000,
  "Emprego":true
},{
  "id":"3",
  "Nome": "Josiane",
  "Idade": 46,
  "Casado":true,
  "Salario":3000,
  "Emprego":true
}
]
function obterDadosId(id){
  return dadosAPI.filter(dados => dados.id === id)
}



//Rota principal da API
app.get('/', (req, res) => {
  if(dadosAPI){
    res.status(200).send(dadosAPI)
  }else{
    res.send('Nenhum úsuario cadastrado!')
  }
})


//Rota post da API 
app.post('/',(req,res)=>{
  dadosAPI.push(req.body)
  res.status(201).send('Dados Recebido')
})


// Rota UPDATE da API
app.put('/:id', (req, res) => {
  const id = req.params.id;

  const index = dadosAPI.findIndex(dados => dados.id === id);

  if (index === -1) {
    return res.status(404).send('Usuário não encontrado!');
  }

  // atualiza os dados mantendo o id
  dadosAPI[index] = { ...dadosAPI[index], ...req.body, id };

  res.status(200).json({
    mensagem: 'Usuário atualizado com sucesso!',
    atualizado: dadosAPI[index]
  });
});


// Rota DELETE da API
app.delete('/:id', (req, res) => {
  const id = req.params.id;

  const index = dadosAPI.findIndex(dados => dados.id === id);

  if (index === -1) {
    return res.status(404).send('Usuário não encontrado!');
  }

  const itemRemovido = dadosAPI.splice(index, 1);

  res.status(200).json({
    mensagem: 'Usuário removido com sucesso!',
    removido: itemRemovido
  });
});






app.listen(port, () => {
  console.log(`Servidor App rodando na porta :  ${port}`)
})


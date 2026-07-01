const fs = require('fs')
const path = require('path')


//Criar pasta

/* fs.mkdir(path.join(__dirname, '/test'), (error) => {
  if (error){
    return console.log('Erro: ', error)
  }

  console.log('Pasta criada com Sucesso!')
})
  */

// Criar um arquivo
  fs.writeFile(path.join(__dirname, "/test", "test.txt"), 'Hello World!', (error) => {
    if (error){
      return console.log('Erro: ', error)
    }
    console.log('Arquivo criado com sucesso!')


    //Adicionar conteúdo a um arquivo
    fs.appendFile(path.join(__dirname, "/test", "test.txt"), '\n Estamos aprendendo NodeJS!', (error) => {
      if (error) {
        console.log('Error:', error);
      }

      console.log('Conteúdo adicionado com sucesso!')
    });

    //Ler arquivo
    fs.readFile(path.join(__dirname, "/test", "test.txt"), 'utf-8', (error, data) => {
      if (error) {
        console.log('Error:', error);
      } 
      
      console.log(data);
      
    });

  })


 
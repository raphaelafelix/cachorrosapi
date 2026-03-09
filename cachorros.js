
async function mostrarLista(){
   // 1 - Buscar todas as raças
   // Faz uma requisição para a API que lista todas as raças
   const racas = await fetch('https://dog.ceo/api/breeds/list/all')

   // Quando a reposta chegar, convertemos para JSON 
   .then(resposta => resposta.json());

   // 2 - Contar quantas raças existem
   const total = Object.keys(racas.message).length;
   // Object.keys pega todas as propriedades do objeto
   // Cada propriedade é uma raça de cachorro
   console.log('Total de raças de cachorro: ' , total )

   // 3 - Descobrir sub-raças 
   // Percorrer cada raça do objeto
   for (const raca in racas.message)
      /// racas.message[raca] é um array de sub-raças
      /// Se o array tiver o tamanho maior que 0,
      /// Significa que essa raça possui sub-raças
      if(racas.message[raca].length > 0 ){

         // Mostra no console quais são as sub-raças
         console.log('🙂 ', raca, ' tem ', racas.message[raca], ' sub-raças');
      }
}

mostrarLista();








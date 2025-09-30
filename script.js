// Lista de compras inicial
let listaCompras = [];

// Função para exibir a lista
function exibirLista() {
  console.log("🛒 Lista de Compras:");
  if (listaCompras.length === 0) {
    console.log("A lista está vazia.");
  } else {
    let i = 0;
    for (let item of listaCompras) {
      console.log(`${i}: ${item}`);
      i++;
    }
  }
  console.log("--------------------------");
}

// Loop principal
while (true) {
  let opcao = prompt(
    "Escolha uma opção:\n1 - Adicionar item\n2 - Remover item\n3 - Exibir lista\n4 - Atualizar item\n5 - Sair"
  );

  if (opcao === null || opcao === "5") {
    console.log("✅ Programa encerrado!");
    break;
  }

  switch (opcao) {
    case "1": // Adicionar item
      let novoItem = prompt("Digite o nome do item a ser adicionado:");
      if (novoItem) {
        listaCompras.push(novoItem);
        console.log(`➕ Item "${novoItem}" adicionado!`);
      }
      break;

    case "2": // Remover item
      exibirLista();
      let indiceRemover = parseInt(prompt("Digite o índice do item a remover:"));
      if (!isNaN(indiceRemover) && indiceRemover >= 0 && indiceRemover < listaCompras.length) {
        let removido = listaCompras.splice(indiceRemover, 1);
        console.log(`🗑️ Item "${removido}" removido!`);
      } else {
        console.log("⚠️ Índice inválido!");
      }
      break;

    case "3": // Exibir lista
      exibirLista();
      break;

    case "4": // Atualizar item
      exibirLista();
      let indiceAtualizar = parseInt(prompt("Digite o índice do item a atualizar:"));
      if (!isNaN(indiceAtualizar) && indiceAtualizar >= 0 && indiceAtualizar < listaCompras.length) {
        let novoValor = prompt("Digite o novo valor do item:");
        if (novoValor) {
          listaCompras[indiceAtualizar] = novoValor;
          console.log(`✏️ Item atualizado para "${novoValor}"!`);
        }
      } else {
        console.log("⚠️ Índice inválido!");
      }
      break;

    default:
      console.log("⚠️ Opção inválida, tente novamente!");
  }
}

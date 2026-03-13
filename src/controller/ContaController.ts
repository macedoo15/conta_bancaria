import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements ContaRepository {
  private listaContas: Array<Conta> = new Array<Conta>();

  numero: number = 0;

  procurarPorNumero(numero: number): void {
    let conta = this.buscarNaCollection(numero);

    if (conta != null) {
      conta.visualizar();
    } else {
      console.log("\nA Conta número: " + numero + " não foi encontrada!");
    }
  }

  listarTodas(): void {
    for (let conta of this.listaContas) {
      conta.visualizar();
    }
  }

  cadastrar(conta: Conta): void {
    this.listaContas.push(conta);
    console.log(
      colors.fg.green,
      "\nA conta Numero: " + conta.numero + " foi criada com sucesso!",
      colors.reset,
    );
  }

  atualizar(conta: Conta): void {
    let buscaConta = this.buscarNaCollection(conta.numero);

    if (buscaConta != null) {
      this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;

      console.log(
        "\nA Conta número: " + conta.numero + " foi atualizada com sucesso!",
      );
    } else {
      console.log("\nA Conta número: " + conta.numero + " não foi encontrada!");
    }
  }

  deletar(numero: number): void {
    let conta = this.buscarNaCollection(numero);

    if (conta != null) {
      this.listaContas.splice(this.listaContas.indexOf(conta), 1);

      console.log("\nA Conta número: " + numero + " foi deletada com sucesso!");
    } else {
      console.log("\nA Conta número: " + numero + " não foi encontrada!");
    }
  }

  sacar(numero: number, valor: number): void {
    let conta = this.buscarNaCollection(numero);

    if (conta != null) {
      if (conta.sacar(valor) == true) {
        console.log(
          "\nO Saque na Conta número: " + numero + " foi efetuado com sucesso!",
        );
      }
    } else {
      console.log("\nA Conta número: " + numero + " não foi encontrada!");
    }
  }

  depositar(numero: number, valor: number): void {
    let conta = this.buscarNaCollection(numero);

    if (conta != null) {
      conta.depositar(valor);
      console.log(
        "\nO Depósito na Conta número: " +
          numero +
          " foi efetuado com sucesso!",
      );
    } else {
      console.log("\nA Conta número: " + numero + " não foi encontrada!");
    }
  }

  transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
    let contaOrigem = this.buscarNaCollection(numeroOrigem);
    let contaDestino = this.buscarNaCollection(numeroDestino);

    if (contaOrigem != null && contaDestino != null) {
      if (contaOrigem.sacar(valor) == true) {
        contaDestino.depositar(valor);
        console.log("\nTransferência realizada com sucesso!");
      }
    } else {
      console.log("\nUma das contas não foi encontrada!");
    }
  }

  public gerarNumero(): number {
    return ++this.numero;
  }

  public buscarNaCollection(numero: number): Conta | null {
    for (let conta of this.listaContas) {
      if (conta.numero === numero) {
        return conta;
      }
    }

    return null;
  }
}

// =======================================
// TIPOS E CLASSES
// =======================================

type TipoCaixa = "alta" | "baixa";

class Telefone {
  private ddd: string;
  private numero: string;
  private tipo: string;

  constructor(ddd: string, numero: string, tipo: string) {
    this.ddd = ddd;
    this.numero = numero;
    this.tipo = tipo;
  }

  getDdd(): string { return this.ddd; }
  setDdd(ddd: string): void { this.ddd = ddd; }

  getNumero(): string { return this.numero; }
  setNumero(numero: string): void { this.numero = numero; }

  getTipo(): string { return this.tipo; }
  setTipo(tipo: string): void { this.tipo = tipo; }

  getDddCaixa(caixa: TipoCaixa): string { return caixa === "alta" ? this.ddd.toUpperCase() : this.ddd.toLowerCase(); }
  getNumeroCaixa(caixa: TipoCaixa): string { return caixa === "alta" ? this.numero.toUpperCase() : this.numero.toLowerCase(); }
  getTipoCaixa(caixa: TipoCaixa): string { return caixa === "alta" ? this.tipo.toUpperCase() : this.tipo.toLowerCase(); }

  getString(): string { return `(${this.ddd}) ${this.numero}`; }
}

// ========================================

class Endereco {
  private rua: string;
  private numero: string;
  private bairro: string;
  private cidade: string;
  private estado: string;
  private cep: string;

  constructor(rua: string, numero: string, bairro: string, cidade: string, estado: string, cep: string) {
    this.rua = rua;
    this.numero = numero;
    this.bairro = bairro;
    this.cidade = cidade;
    this.estado = estado;
    this.cep = cep;
  }

  getRua(): string {return this.rua;}
  setRua(rua: string): void { this.rua = rua;}

  getNumero(): string {return this.numero;}
  setNumero(numero: string): void {this.numero = numero;}

  getBairro(): string {return this.bairro;}
  setBairro(bairro: string): void {this.bairro = bairro;}

  getCidade(): string {return this.cidade; }
  setCidade(cidade: string): void {this.cidade = cidade;}

  getEstado(): string {return this.estado; }
  setEstado(estado: string): void {this.estado = estado;}

  getCep(): string {return this.cep;}
  setCep(cep: string): void {this.cep = cep;}

  getRuaCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.rua.toUpperCase() : this.rua.toLowerCase();}
  getNumeroCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.numero.toUpperCase() : this.numero.toLowerCase();}
  getBairroCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.bairro.toUpperCase() : this.bairro.toLowerCase();}
  getCidadeCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.cidade.toUpperCase() : this.cidade.toLowerCase();}
  getEstadoCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.estado.toUpperCase() : this.estado.toLowerCase();}
  getCepCaixa(caixa: TipoCaixa): string { return caixa === "alta" ? this.cep.toUpperCase() : this.cep.toLowerCase();}

  getString(): string { return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`; }
}

// =======================================

class Cliente {
  private nome: string;
  private telefone: Telefone;
  private email: string;
  private endereco: Endereco;

  constructor(nome: string, telefone: Telefone, email: string, endereco: Endereco) {
    this.nome = nome;
    this.telefone = telefone;
    this.email = email;
    this.endereco = endereco;
  }

  getNome(): string {return this.nome;}
  setNome(nome: string): void {this.nome = nome;}

  getTelefone(): Telefone {return this.telefone; }
  setTelefone(telefone: Telefone): void { this.telefone = telefone;}

  getEmail(): string {return this.email; }
  setEmail(email: string): void {this.email = email;}

  getEndereco(): Endereco {return this.endereco;}
  setEndereco(endereco: Endereco): void {this.endereco = endereco;}

  getNomeCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.nome.toUpperCase() : this.nome.toLowerCase();}
  getEmailCaixa(caixa: TipoCaixa): string {return caixa === "alta" ? this.email.toUpperCase() : this.email.toLowerCase();}

  getString(): string { 
    return `Cliente   : ${this.nome}\nE-mail    : ${this.email}\nTelefone  : ${this.telefone.getString()}\nEndereço  : ${this.endereco.getString()}`; 
  }
}

// =======================================
// FUNC AUX
// =======================================

function ordenarClientesPorNome(clientes: Cliente[]): Cliente[] {
  return [...clientes].sort((a, b) => {
    const nomeA = a.getNomeCaixa("baixa");
    const nomeB = b.getNomeCaixa("baixa");
    
    if (nomeA < nomeB) return -1;
    if (nomeA > nomeB) return 1;
    return 0;
  });
}

// =======================================
// TESTES
// =======================================

const tel1 = new Telefone("11", "91234-5678", "celular");
const end1 = new Endereco("Rua das Flores", "42", "Centro", "São Paulo", "SP", "0131064500");
const cliente1 = new Cliente("carlao", tel1, "carlos@email.com", end1);

const tel2 = new Telefone("21", "98765-4321", "fixo");
const end2 = new Endereco("Av. Atlântica", "100", "Copacabana", "Rio de Janeiro", "RJ", "2207054611");
const cliente2 = new Cliente("Ana", tel2, "ana@email.com", end2);

const tel3 = new Telefone("31", "99934560", "celular");
const end3 = new Endereco("Rua TANTO FAZ", "7", "Savassi", "Belo Horizonte", "MG", "30140356071");
const cliente3 = new Cliente("Bruno medeiro", tel3, "bruno@email.com", end3);

const tel4 = new Telefone("41", "97777-1111", "celular");
const end4 = new Endereco("Rua do pinhão", "3", "Batel", "Curitiba", "PR", "804435690");
const cliente4 = new Cliente("Fernanda lima", tel4, "fernanda@email.com", end4);

console.log("========== DADOS DA GALERA ==========\n");
console.log(cliente1.getString());
console.log("\n----------------------------------------\n");
console.log(cliente2.getString());

console.log("\n========== TESTANDO GETTER ==========");

console.log(`O nome do mano eh: ${cliente1.getNome()}`);
console.log(`A cidade da cliente 2 eh: ${cliente2.getEndereco().getCidade()}`);

console.log("\n========== TESTANDO CAIXA ALTA / BAIXA ==========");
console.log(`Nome gritando: ${cliente1.getNomeCaixa("alta")}`);
console.log(`Email: ${cliente1.getEmailCaixa("baixa")}`);

console.log("\n========== MUDANDO OS DADOS (SETTERS) ==========");
cliente1.setNome("Carlos Eduardo da silva massanori");
console.log(`Atualizei o nome, agr eh: ${cliente1.getNome()}`);

cliente2.getEndereco().setCidade("Niterói");
console.log(`Mudei a cidade tb, agr é: ${cliente2.getEndereco().getCidade()}`);

console.log("\n========== ORDENAÇÃO ==========");

const listaClientes: Cliente[] = [cliente1, cliente2, cliente3, cliente4];

console.log("--- Como tava antes ---");
for (const cliente of listaClientes) {
  console.log(cliente.getNome());
}

console.log("\n--- Tudo arrumadinho (ordem alfabetica) ---");

const listaOrdenada = ordenarClientesPorNome(listaClientes);
for (const cliente of listaOrdenada) {
  console.log(cliente.getNome());
}
# Automação de Testes - Loja EBAC

Este projeto consiste numa suite de testes automatizados para o e-commerce da **EBAC**, utilizando **WebdriverIO** e **TypeScript**. O objetivo é garantir a qualidade dos fluxos principais do site, como navegação, login e gestão de conta.

## 🚀 Estrutura do Projeto

O projeto segue uma arquitetura modular para facilitar a manutenção e leitura:

- **Elements**: Local onde os seletores (ID, CSS, XPath) são mapeados.

- **Interactions**: Comandos de baixo nível (click, setValue, getText).

- **Actions**: Agrupamento de interações que formam uma ação do utilizador.

- **Questions**: Camada de validação (Asserções) para verificar os resultados.

- **Interfaces**: Camada que comporta tipificação forte de parâmetros. Típico da linguagem **typescript** além de uma boa prática.

## 🛠️ Tecnologias Principais

- [Node.js](https://nodejs.org/)

- [TypeScript](https://www.typescriptlang.org/)

- [WebdriverIO](https://webdriver.io/)

## 🏁 Como Baixar e Executar Localmente

Siga estes passos para configurar o projeto na sua máquina:

### 1. Clonar o Repositório

```bash
git clone https://github.com/herosc/qa.ebac-store-wdio.git
```

``` bash
cd qa.ebac-store-wdio
```

### 2. Instalando Dependências

``` bash
npm install
```

### 3. Variáveis de Ambiente

Verifique se existe um arquivo `.env` ou se a `BASE_URL` está configurada corretamente. Para os testes da EBAC, a URL base deve apontar para:
`http://lojaebac.ebaconline.art.br/`

### 4. Executando os testes

Defina qual teste quer rodar em `wdio.conf.ts`. Por exemplo, para executar o teste `CT-01.test.ts` que valida a feature de **Login**:

```typescript

...
specs: [
    './tests/**/**/CT-01.test.ts'
],
...
```

E execute o comando abaixo no terminal:

```bash
npm run wdio
```

## 👤 Contato

- **Responsável**: Heros Carvalho Neto
- **Email**: heros.neto2@gmail.com

## 🔎 Cenários de Teste Contemplados

### [CT-01] - User should be able to Log in and view their Welcome message

- **Motivação:**

O Fluxo principal proposto para o desafio é o de **Compra e Checkout**, porém, para que o faça, precisamos garantir que a **Feature** de **Login** esteja funcionando corretamente, de outra maneira, a compra não seria possível.

### [CT-02] - Validate if the user can finish a purchase successfully

Fluxo proposto pelo desafio. O cliente loga, pesquisa um produto, o adiciona no carrinho, acessa o carrinho, aumenta a quantidade de produtos, vai para o checkout, escolhe a forma de pagamento e finaliza a compra com sucesso.

**Nesse fluxo, validamos ao final:**

- A mensagem indicando que a compra foi **bem sucedida**. Isso dá a certeza ao cliente de que seu pedido foi realizado com sucesso. 

- Se o método de pagamento está correto. Nos certificando que a escolha do cliente foi **atendida**.

- Se o nome e valor da compra estão corretos. Novamente, pontos cruciais para que o usuário final tenha a certeza de que sua compra foi **concluída com sucesso**. 

**Nesse fluxo, NÃO validamos ao final:**

- Endereço de Faturamento. Entendo que testes automatizados devem ser específicos. Por isso, um cenário que valide apenas a compreensão do endereço de faturamento deverá entrar na esteira para ser automatizado separadamente. Dessa forma, podemos criar fluxos de report desses problemas separadamente. Não comporta o comportamento de compra.

- Outros métodos de pagamento. Para que sejam validados separadamente em casos de teste específicos.

**Evidências**

**Vídeo**:  _tests\specs\purchase\evidence\ct-02.mp4_

**Spec Report**: _tests\specs\purchase\evidence\ct-02-report.png_

## 🔎 Desafio de Investigação

- **Situação:** _Às vezes, o cliente paga, mas o pedido não aparece na tela de ‘Meus Pedidos’._

**Limitações apresentadas:** Você não tem acesso ao código-fonte. Possui apenas acesso ao ambiente de produção, logs básicos e apoio dos times de Produto e Backend.

**Ações:**

- **Logs e Coincidências** - Pelo logs de venda e fluxos realizados pelos clientes, conseguimos ter uma boa ideia de por onde começarmos nossas hipóteses. À princípio, devemos tentar cruzar dados entre os clientes para entendermos se houve algum problema dentre os que seriam mais comuns. Podemos iniciar por: **Latência de conexão** (Uma coneção fraca no momento da compra pode resultar em falha no envio das informações de confirmação do pedido), **Produto comprado** (Menos provável, mas pode ser que algum dos produtos cadastrados estejam com algum problema cadastral), **Método de Pagamento** (Boletos tem até dois dias de compensação bancária. Nem sempre é um bug. :D), **Contato com PM responsável e com clientes que tiveram o problema** (É de suma importância entendermos melhor o que aconteceu, qual fluxo o cliente seguiu, onde ele clicou com o máximo de detalhes possível).

Após essa investigação inicial, precisamos simular os cenários de compra (mesmo em ambiente produtivo) para mitigar o problema. Muitas vezes times de **Sustentação** fazem refatorações em partes estratégicas do código para deixá-lo mais otimizado.

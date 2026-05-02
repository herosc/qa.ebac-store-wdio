# Automação de Testes - Loja EBAC

Este projeto consiste numa suite de testes automatizados para o e-commerce da **EBAC**, utilizando **WebdriverIO** e **TypeScript**. O objetivo é garantir a qualidade dos fluxos principais do site, como navegação, login e gestão de conta.

## 🚀 Estrutura do Projeto

O projeto segue uma arquitetura modular para facilitar a manutenção e leitura:

- **Elements**: Local onde os seletores (ID, CSS, XPath) são mapeados.

- **Interactions**: Comandos de baixo nível (click, setValue, getText).

- **Actions**: Agrupamento de interações que formam uma ação do utilizador.

- **Questions**: Camada de validação (Asserções) para verificar os resultados.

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
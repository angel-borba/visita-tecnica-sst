# 📋 Relatório de Visita Técnica - SST

Aplicação web desenvolvida para agilizar o levantamento de riscos ocupacionais em campo, substituindo pranchetas e formulários em papel por um fluxo digital rápido, organizado e pronto para emissão de relatórios.

🔗 **[Acesse o projeto online aqui](https://angel-borba.github.io/visita-tecnica-sst/)**

## 📸 Demonstração

<img width="886" height="937" alt="image" src="https://github.com/user-attachments/assets/13cce49a-803e-43e2-83d0-1a18fd6d1ff6" />

## 🚀 Funcionalidades
- **Cadastro dinâmico em campo:** Adição flexível de funções, atividades, riscos identificados, EPIs/EPCs e veículos inspecionados.
- **Salvamento automático (`LocalStorage`):** Mantém os dados salvos no navegador para evitar perda de informações durante vistorias em locais sem internet.
- **Assinatura digital na tela:** Coleta de assinatura diretamente pelo dispositivo móvel ou computador ao finalizar a inspeção.
- **Geração de relatório:** Formatação limpa dos dados coletados para documentação e envio.

## 🛠️ Tecnologias Utilizadas
- **HTML5:** Estruturação semântica do formulário.
- **CSS3:** Estilização responsiva adaptada para uso em celulares e tablets durante vistorias.
- **JavaScript (ES6+):** Lógica de cadastro dinâmico, manipulação do DOM e captura de assinatura (Canvas API).
- **LocalStorage:** Persistência local dos dados preenchidos.

## 💻 Como rodar localmente
1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão *Live Server* no VS Code).

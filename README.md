# 🔷 Sistema de Agendamento Online

Sistema moderno e responsivo para agendamento de serviços (barbearia, clínica ou salão de beleza).

## 📋 Características

- ✅ Design moderno e responsivo
- ✅ Animações suaves
- ✅ Menu fixo com scroll suave
- ✅ Formulário de agendamento completo
- ✅ Painel administrativo
- ✅ Armazenamento local (LocalStorage)
- ✅ Validação de horários
- ✅ Sistema de status (Pendente/Concluído/Cancelado)
- ✅ Botão voltar ao topo
- ✅ Modal de confirmação
- ✅ Máscara de telefone
- ✅ Mobile First

## 🚀 Como Executar

### Opção 1: Abrir diretamente no navegador

1. Navegue até a pasta do projeto
2. Clique duas vezes no arquivo `index.html`
3. O site abrirá automaticamente no seu navegador padrão

### Opção 2: Usar um servidor local

#### Com Python:
```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

#### Com Node.js (http-server):
```bash
# Instalar http-server globalmente
npm install -g http-server

# Executar na pasta do projeto
http-server

# Acesse: http://localhost:8080
```

#### Com VS Code (Live Server):
1. Instale a extensão "Live Server"
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

## 📁 Estrutura do Projeto

```
agendamento-online/
│
├── index.html          # Estrutura HTML do site
├── styles.css          # Estilos e design responsivo
├── script.js           # Funcionalidades JavaScript
└── README.md           # Documentação
```

## 🎨 Seções do Site

### 1. Hero (Início)
- Banner com imagem temática
- Título e subtítulo
- Botão de call-to-action

### 2. Sobre
- Descrição do negócio
- Proposta de valor

### 3. Serviços
- 6 cards de serviços
- Informações de duração e preço
- Botão de agendamento

### 4. Agendamento
- Formulário completo com validação
- Campos: Nome, Telefone, E-mail, Serviço, Profissional, Data, Horário
- Validação de horários ocupados
- Modal de confirmação

### 5. Contato
- WhatsApp
- Instagram
- Endereço

### 6. Painel Admin
- Visualizar todos os agendamentos
- Marcar como concluído
- Excluir agendamento
- Filtros por status

## 💾 Armazenamento de Dados

Os dados são armazenados no **LocalStorage** do navegador:

- **Chave:** `agendamentos`
- **Formato:** JSON Array
- **Persistência:** Os dados permanecem mesmo após fechar o navegador

### Estrutura de um agendamento:
```javascript
{
  id: 1234567890,
  nome: "João Silva",
  telefone: "(11) 98765-4321",
  email: "joao@email.com",
  servico: "Corte + Barba",
  profissional: "Carlos Silva",
  data: "2024-01-15",
  horario: "14:00",
  status: "pendente",
  dataCriacao: "15/01/2024 10:30:00"
}
```

## 🎯 Funcionalidades

### Cliente:
- Visualizar serviços disponíveis
- Agendar horário
- Receber confirmação visual
- Contatar via WhatsApp/Instagram

### Administrador:
- Visualizar todos os agendamentos
- Marcar agendamentos como concluídos
- Excluir/cancelar agendamentos
- Ver status em tempo real

## 🎨 Paleta de Cores

- **Primária:** #2563eb (Azul)
- **Secundária:** #1e40af (Azul escuro)
- **Destaque:** #f59e0b (Laranja)
- **Escuro:** #1f2937
- **Claro:** #f3f4f6
- **Sucesso:** #10b981
- **Erro:** #ef4444

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:

- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Telas grandes (1440px+)

## 🔧 Personalização

### Alterar nome do negócio:
Edite o arquivo `index.html` na linha do logo:
```html
<div class="logo">Seu Nome Aqui</div>
```

### Adicionar/remover serviços:
Edite a seção de serviços no `index.html` e no `<select>` do formulário.

### Alterar cores:
Edite as variáveis CSS no arquivo `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
    /* ... */
}
```

### Alterar horários disponíveis:
Edite o `<select id="horario">` no `index.html`.

### Alterar profissionais:
Edite o `<select id="profissional">` no `index.html`.

## 🌐 Navegadores Suportados

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📝 Notas Importantes

1. **LocalStorage:** Os dados são armazenados localmente no navegador. Se limpar o cache/dados do navegador, os agendamentos serão perdidos.

2. **Imagem Hero:** A imagem de fundo usa Unsplash. Para usar uma imagem local, substitua a URL no `styles.css`:
```css
.hero {
    background: url('caminho/para/sua/imagem.jpg') center/cover;
}
```

3. **Links de Contato:** Atualize os links do WhatsApp, Instagram e Google Maps no `index.html` com suas informações reais.

## 🚀 Melhorias Futuras (Opcional)

- Integração com backend (Node.js, PHP, etc.)
- Banco de dados real (MySQL, MongoDB, etc.)
- Sistema de autenticação
- Notificações por e-mail/SMS
- Integração com calendário
- Sistema de pagamento online
- Avaliações e comentários
- Galeria de fotos

## 📄 Licença

Este projeto é livre para uso pessoal e comercial.

## 👨‍💻 Suporte

Para dúvidas ou sugestões, entre em contato através dos canais disponíveis no site.

---

**Desenvolvido com ❤️ para facilitar o agendamento de serviços**

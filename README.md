# ⏱️ Gestor Tempo - Sistema de Controle de Atendimento

Sistema completo para gestores controlarem o tempo de atendimento com desenvolvedores, desenvolvido em React + TypeScript com armazenamento local.

## 🚀 Funcionalidades

- **Gestão de Desenvolvedores**: Adicionar, remover e gerenciar desenvolvedores
- **Timers Acumulativos**: Iniciar e parar timers que acumulam tempo por período
- **Controle por Períodos**: Contadores automáticos por dia, semana e mês
- **Reset Automático**: Mudança de período detectada automaticamente
- **Interface Responsiva**: Design moderno e adaptável a diferentes dispositivos
- **Persistência Local**: Dados salvos no localStorage do navegador

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca para interfaces de usuário
- **TypeScript** - Tipagem estática para JavaScript
- **CSS3** - Estilos modernos com gradientes e animações
- **LocalStorage** - Armazenamento local dos dados
- **Hooks Personalizados** - Lógica reutilizável e organizada

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🔧 Instalação

1. **Clone ou baixe o projeto**
   ```bash
   # Se estiver usando git
   git clone [url-do-repositorio]
   cd gestor-tempo-app
   
   # Ou simplesmente extraia os arquivos para uma pasta
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Inicie a aplicação**
   ```bash
   npm start
   # ou
   yarn start
   ```

4. **Acesse no navegador**
   ```
   http://localhost:3000
   ```

## 📱 Como Usar

### Adicionando Desenvolvedores
1. Digite o nome do desenvolvedor no campo de texto
2. Clique em "Adicionar"
3. O desenvolvedor aparecerá na lista com contadores zerados

### Controlando Timers
1. **Iniciar**: Clique no botão verde "Iniciar" para começar a contar o tempo
2. **Parar**: Clique no botão vermelho "Parar" para parar o timer
3. **Continuar**: Se já houver tempo acumulado, o botão mostrará "Continuar"

### Visualizando Relatórios
- **Hoje**: Tempo acumulado no dia atual
- **Semana**: Tempo acumulado na semana ISO atual
- **Mês**: Tempo acumulado no mês atual

### Excluindo Desenvolvedores
1. Clique no botão cinza "Excluir"
2. Confirme a exclusão na caixa de diálogo
3. O desenvolvedor será removido permanentemente

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes da interface
│   ├── AddDeveloperForm.tsx
│   ├── AddDeveloperForm.css
│   ├── DeveloperItem.tsx
│   ├── DeveloperItem.css
│   ├── DeveloperList.tsx
│   └── DeveloperList.css
├── hooks/              # Hooks personalizados
│   ├── useLocalStorage.ts
│   └── useTimer.ts
├── types/              # Definições de tipos TypeScript
│   └── index.ts
├── utils/              # Funções utilitárias
│   └── timeUtils.ts
├── App.tsx             # Componente principal
├── App.css             # Estilos principais
└── index.tsx           # Ponto de entrada
```

## 🔄 Lógica dos Timers

### Sistema Acumulativo
- Os timers são **acumulativos**, não resetam ao parar/iniciar
- Múltiplas sessões no mesmo período somam ao total
- Mudança de período (dia/semana/mês) reseta automaticamente o contador

### Detecção de Períodos
- **Dia**: Baseado no calendário (YYYY-MM-DD)
- **Semana**: Padrão ISO (segunda-feira como início)
- **Mês**: Baseado no calendário (YYYY-MM)

### Atualização em Tempo Real
- Interface atualiza a cada segundo quando timer está ativo
- Verificação de mudança de período a cada minuto
- Sincronização automática com localStorage

## 💾 Armazenamento de Dados

### Estrutura no LocalStorage
```typescript
interface Developer {
  id: string;           // ID único gerado automaticamente
  name: string;         // Nome do desenvolvedor
  timers: {
    day: number;        // Segundos acumulados hoje
    week: number;       // Segundos acumulados na semana
    month: number;      // Segundos acumulados no mês
  };
  isRunning: boolean;   // Se o timer está ativo
  startTime?: number;   // Timestamp de início (se ativo)
}
```

### Chave de Armazenamento
- **Chave**: `gestor-tempo-developers`
- **Formato**: Array JSON de desenvolvedores
- **Persistência**: Mantida mesmo após fechar o navegador

## 🎨 Características da Interface

### Design Responsivo
- Layout adaptável para desktop, tablet e mobile
- Grid flexível que se reorganiza automaticamente
- Botões e campos otimizados para toque

### Esquema de Cores
- **Verde**: Iniciar/Continuar timer
- **Vermelho**: Parar timer
- **Cinza**: Excluir desenvolvedor
- **Azul**: Gradiente de fundo e destaque

### Elementos Visuais
- Indicador de status animado para timers ativos
- Sombras e bordas arredondadas para modernidade
- Transições suaves para melhor experiência

## 🚀 Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
# ou
yarn build
```

Os arquivos serão gerados na pasta `build/` e podem ser hospedados em qualquer servidor web estático.

## 🔍 Solução de Problemas

### Timer não atualiza
- Verifique se o navegador suporta JavaScript ES6+
- Recarregue a página para reinicializar os hooks

### Dados não persistem
- Verifique se o localStorage está habilitado
- Confirme que não há modo privado/incógnito ativo

### Interface não responsiva
- Verifique se o viewport está configurado corretamente
- Teste em diferentes tamanhos de tela

## 📝 Licença

Este projeto é de uso livre para fins educacionais e comerciais.

## 🤝 Contribuições

Sugestões e melhorias são sempre bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Contribuir com código
- Melhorar a documentação

---

**Desenvolvido com ❤️ para facilitar o controle de tempo entre gestores e desenvolvedores.**

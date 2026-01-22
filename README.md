# Michel Marques - Currículo Online

Site de currículo pessoal desenvolvido com React, Vite, TypeScript e Tailwind CSS.

## 🚀 Tecnologias

- **React 18** - Biblioteca de UI
- **Vite** - Build tool rápido
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Framework de estilos utilitários
- **i18next** - Internacionalização (PT/EN/ES)
- **react-icons** - Ícones de tecnologias

## ✨ Funcionalidades

- **🌐 Multi-idioma** - Suporte a Português, Inglês e Espanhol com seletor de bandeiras
- **🌙 Modo Escuro** - Toggle de tema claro/escuro com detecção automática de preferência do sistema
- **📱 Responsivo** - Layout adaptável para mobile, tablet e desktop
- **📄 Download CV** - Botão para baixar currículo em PDF
- **🎯 Scroll Spy** - Menu destaca a seção atual durante navegação
- **⚡ Scroll Suave** - Navegação fluida entre seções

## 📦 Instalação

```bash
npm install
```

## 💻 Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

## 🔨 Build

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

## 🌐 Deploy no GitHub Pages

1. Instale o plugin de deploy:

```bash
npm install -D gh-pages
```

2. Adicione ao `package.json`:

```json
{
  "homepage": "https://michelmaarques.github.io",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. No `vite.config.ts`, adicione a base:

```ts
export default defineConfig({
  base: '/',
  // ... outras configs
})
```

4. Execute o deploy:

```bash
npm run deploy
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.tsx        # Navegação, seletor de idioma e toggle dark mode
│   ├── Hero.tsx          # Seção inicial com nome e links
│   ├── Experience.tsx    # Timeline de experiências
│   ├── Education.tsx     # Formação acadêmica
│   ├── Skills.tsx        # Competências técnicas com ícones
│   ├── Tools.tsx         # Ferramentas & DevOps
│   ├── SoftSkills.tsx    # Soft skills e metodologias
│   ├── Languages.tsx     # Idiomas falados
│   ├── Publications.tsx  # Publicações acadêmicas
│   └── Footer.tsx        # Contato e redes sociais
├── data/
│   └── resume.ts         # Dados do currículo tipados
├── i18n/
│   ├── config.ts         # Configuração do i18next
│   ├── pt.json           # Traduções em Português
│   ├── en.json           # Traduções em Inglês
│   └── es.json           # Traduções em Espanhol
├── App.tsx
├── main.tsx
└── index.css             # Tailwind + fonte customizada
```

## 📄 PDF do Currículo

Para funcionar o download do currículo, substitua o arquivo `public/curriculo.pdf` pelo seu currículo em PDF.

## 🌍 Idiomas do Site

O site suporta três idiomas com seletor visual de bandeiras:
- 🇧🇷 Português (padrão)
- 🇺🇸 English
- 🇪🇸 Español

Para editar as traduções, modifique os arquivos em `src/i18n/`.

## 🌙 Tema Escuro

O modo escuro:
- Pode ser ativado pelo botão no Header
- Salva a preferência no localStorage
- Detecta automaticamente a preferência do sistema operacional

## ✏️ Personalizando os Dados

Todos os dados do currículo estão em `src/data/resume.ts`. Edite este arquivo para atualizar:

- **Informações pessoais** - Nome, email, telefone, endereço
- **Links** - GitHub, LinkedIn
- **Experiências profissionais** - Empresas, cargos, tecnologias
- **Formação acadêmica** - Instituições, cursos, datas
- **Competências** - Linguagens e frameworks
- **Ferramentas** - DevOps, CI/CD, bancos de dados
- **Soft Skills** - Habilidades interpessoais e metodologias
- **Publicações** - Artigos e papers acadêmicos
- **Idiomas** - Idiomas falados e níveis

## 📝 Licença

MIT

# Party Hard

Experiência web imersiva, mobile-first.

## Desenvolvimento

Node 22.22.2 ou compatível com Vite 8; pnpm 10.2.1 via Corepack.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
corepack pnpm build
corepack pnpm lint
corepack pnpm preview
```

O build estático fica em `dist/`. A cena atual é apenas um smoke test técnico, não a identidade visual.
O HTML da interface é separado do chunk WebGL. O canvas usa renderização sob demanda, DPR limitado e fallback estático; movimento reduzido desativa a cena.

Base: [R3F Starter Kit](https://github.com/zackabrah/r3f-starter-kit/tree/d827a22e22196a5e3fab71083f47de8a04be8560), MIT (ver LICENSE).
Leia AGENTS.md para as skills e DESIGN.md para a direção visual. React Bits será usado por componente; GSAP e pipelines Blender/Oil Motion entram conforme as necessidades da experiência.

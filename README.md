# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Performance Comparison: Lazy Loading

The Agent Panel is loaded using React.lazy() and Suspense.
This reduces the need to include the Agent Panel code in the
main JavaScript bundle during the initial application load.

| Build | Main JavaScript Bundle Size | AgentPanel Chunk Size |
|---|---:|---:|
| Before Lazy Loading | 265.56 KB | Included in main bundle |
| After Lazy Loading | 264.93 KB | 2.62 KB |

### Result

- Before lazy loading, AgentPanel was included in the main JavaScript bundle.
- After lazy loading, AgentPanel was moved into a separate JavaScript chunk.
- The AgentPanel chunk is requested when the Agent Panel page is opened.
- React.lazy() and Suspense are used to implement lazy loading.

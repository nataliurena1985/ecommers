# ecommers — Heladería Tucán

E-commerce de **Heladería Tucán** (empresa familiar de Lugano, Capital Federal,
dedicada a helados artesanales, postres helados y tortas artesanales),
construido con **React + Vite**.

## Funcionalidades

- Listado de productos por categoría (cremas, leche, chocolates, frutales, postres)
- Detalle de producto
- Carrito de compras (contexto global)
- Checkout con formulario (Formik + Yup)
- Tema claro/oscuro
- Persistencia de productos en Firebase/Firestore

## Tecnologías

React 18 · Vite 4 · React Router · Bootstrap / MUI · Firebase · Formik + Yup · SweetAlert2

## Cómo correrlo

```bash
npm install
cp .env.example .env   # completar con las credenciales de Firebase
npm run dev
```

> El archivo `.env` **no** se sube al repositorio (está en `.gitignore`).

## Scripts

| Comando         | Descripción                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Servidor de desarrollo (Vite)                |
| `npm run build` | Build de producción                          |
| `npm run preview` | Vista previa del build                     |
| `npm run server`  | API mock con json-server (`src/api/db.json`) |

## Deploy

Configurado para Vercel (`vercel.json`): https://comision-432401.vercel.app/

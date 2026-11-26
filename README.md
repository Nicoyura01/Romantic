# Romantic 💌

Página romántica interactiva ("¿Quieres ser mi San Valentín?") convertida en plantilla: una sola web sirve para muchos regalos personalizados.

- `/`: la página original.
- `/?ejemplo=navidad` · `/?ejemplo=aniversario` · `/?ejemplo=anionuevo`: demos.
- `/?crear`: panel para generar el link de cada pedido. Da un link de vista previa con marca de agua y el link final. Los datos viajan codificados en el propio link (`?d=...`), sin base de datos.

Temas: San Valentín, Navidad, Aniversario y Año Nuevo. Opcionalmente: foto en el mensaje final y música (.mp3) que suena al tocar "Sí".

## Publicar gratis en Vercel

1. En GitHub, fusiona esta rama en `main`.
2. Entra a https://vercel.com con tu cuenta de GitHub.
3. Pulsa **Add New → Project**, elige `Romantic` y pulsa **Deploy**. Vite se detecta solo.
4. Listo: `https://<tu-proyecto>.vercel.app/?crear`

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

El plan para vender las páginas está en [`negocio/PLAN.md`](negocio/PLAN.md).

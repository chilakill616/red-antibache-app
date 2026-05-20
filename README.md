# Red AntiBache

App móvil de demostración (Expo + React Native) para reportar y gestionar baches, con arquitectura por capas en `src/`.

## Requisitos

- Node.js 20+
- npm o yarn
- Expo Go en dispositivo físico, o emulador Android/iOS

## Inicio rápido

```bash
npm install
npx expo start
```

En Linux (Arch u otras distros), los scripts de `package.json` usan comandos estándar de Expo compatibles con bash/zsh.

## Flujos

1. **Selección de rol** — pantalla inicial para elegir Ciudadano o Administrador.
2. **Ciudadano** — Landing → ubicación en mapa → cámara (solo captura en vivo, sin galería) → resumen. El reporte se agrega al estado global al mostrar el éxito.
3. **Administrador** — Login institucional (credenciales configuradas en backend/demo) → Panel → bitácora con miniaturas → mapa → detalle operativo con evidencia ampliada.

Los reportes ciudadanos aparecen de inmediato en el panel y mapa del administrador (estado global en memoria).

## Estructura

```
src/
  core/          # tema, servicios
  domain/        # modelos
  features/      # pantallas por rol
  navigation/    # stacks y tipos de rutas
```
"# red-antibache-app" 

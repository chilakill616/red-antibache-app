# Red AntiBache

App móvil (Expo + React Native) para reportar y gestionar baches en Puebla. Arquitectura por capas en `src/`.

**Repositorio:** https://github.com/chilakill616/red-antibache-app

## Descargar APK en tu celular (Android)

### Opción A — Desde GitHub Releases (recomendado)

1. Abre **[Releases](https://github.com/chilakill616/red-antibache-app/releases)** del repositorio.
2. Descarga el archivo **`red-antibache.apk`** de la última versión publicada.
3. En el teléfono, permite **“Instalar apps desconocidas”** para el navegador o gestor de archivos que uses.
4. Abre el APK descargado e instala.

> Si aún no hay un release con APK, un mantenedor debe generar uno (ver [Generar un nuevo APK](#generar-un-nuevo-apk) más abajo).

### Opción B — Compilar tú mismo con EAS (Expo)

```bash
npm install -g eas-cli
npm install
eas login
eas build --platform android --profile preview --non-interactive
```

Al terminar, EAS muestra un enlace para descargar el `.apk` en el navegador del celular.

---

## Requisitos para desarrollo

- Node.js 20+
- npm
- [Expo Go](https://expo.dev/go) (pruebas rápidas) o APK compilado (uso completo)

## Inicio rápido (desarrollo)

```bash
git clone https://github.com/chilakill616/red-antibache-app.git
cd red-antibache-app
npm install
npx expo start
```

En Linux (Arch u otras distros), los scripts son compatibles con bash/zsh.

## Flujos de la app

1. **Selección de rol** — Ciudadano o Administrador.
2. **Ciudadano** — Ubicación (búsqueda / GPS / mapa) → cámara en vivo → resumen. El reporte entra al estado global.
3. **Administrador** — Login institucional → panel → bitácora → mapa → detalle con evidencia y cambio de estatus.

## Generar un nuevo APK

### Con GitHub Actions (automático)

1. Crea una cuenta en [expo.dev](https://expo.dev) y vincula el proyecto (`projectId` ya está en `app.json`).
2. Genera un token: **Expo → Access Tokens**.
3. En GitHub: **Settings → Secrets and variables → Actions** → crea `EXPO_TOKEN` con ese valor.
4. En el repo, pestaña **Actions** → **Build Android APK** → **Run workflow**.
5. Cuando termine, descarga el APK desde **Artifacts** del workflow, o crea un tag para publicarlo en Releases:

```bash
git tag v1.0.1
git push origin v1.0.1
```

### Publicar release manual con APK local

```bash
eas build --platform android --profile preview --non-interactive --wait
eas build:download --platform android --latest --output red-antibache.apk
# Sube red-antibache.apk en GitHub → Releases → Draft new release
```

## Estructura

```
src/
  core/          # tema, store, auth, servicios
  domain/        # modelos
  features/      # pantallas por rol
  navigation/    # stacks y tipos
```

## Licencia

Proyecto de demostración institucional.

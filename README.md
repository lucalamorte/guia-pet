# Mip

Cronómetro paso a paso para leer PET-CT y tomografía oncológica. Una orden por pantalla, se toca el círculo al terminar.

Sitio: https://lucalamorte.github.io/guia-pet/

## Login con Google (opcional)

Sin configurar, la app funciona igual y guarda el historial solo en el dispositivo.
Para sincronizar el historial entre dispositivos:

1. Crear un proyecto en https://console.firebase.google.com
2. Authentication > Sign-in method > activar **Google**.
3. Authentication > Settings > Authorized domains > agregar `lucalamorte.github.io`.
4. Firestore Database > crear base > pestaña Rules > pegar el contenido de `firestore.rules` > Publish.
5. Configuración del proyecto > Tus apps > agregar app **Web** > copiar `apiKey`, `authDomain`, `projectId` y `appId`.
6. Pegarlos en `firebaseConfig` al final de `index.html`.

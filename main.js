// Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        const reg = await navigator.serviceWorker.register(
          "./service-worker.js"
        );
        console.log("Service Worker registrado com sucesso: ", reg.scope);

        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          console.log("Nova versão do service Worker sendo instalada...");
        });
      } catch (e) {
        console.error("Falha ao registrar service Work", e);
      }
    });
  } else {
    console.warn("Service Worker não é suportado neste Navegador");
  }

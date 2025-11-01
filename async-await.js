// async-await.js
function getData() {
  return new Promise((resolve, reject) => {
    console.log("Obteniendo datos (async/await)...");
    setTimeout(() => {
      const success = true;
      if (success) resolve({ nombre: "Kuro", edad: 22 });
      else reject(new Error("Error al obtener los datos"));
    }, 2000);
  });
}

async function mostrarDatos() {
  try {
    const resultado = await getData();
    console.log("Datos recibidos (async/await):", resultado);
  } catch (error) {
    console.error("Error (async/await):", error);
  }
}

mostrarDatos();

// promesa.js
function getData() {
  return new Promise((resolve, reject) => {
    console.log("Obteniendo datos (Promise)...");
    setTimeout(() => {
      const success = true;
      if (success) resolve({ nombre: "Kuro", edad: 22 });
      else reject(new Error("Error al obtener los datos"));
    }, 2000);
  });
}

getData()
  .then((resultado) => {
    console.log("Datos recibidos (Promise):", resultado);
  })
  .catch((error) => {
    console.error("Error (Promise):", error);
  });

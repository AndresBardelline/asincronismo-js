// callback.js
function getData(callback) {
  console.log("Obteniendo datos (callback)...");
  setTimeout(() => {
    const data = { nombre: "Kuro", edad: 22 };
    callback(null, data); // convención: (error, result)
  }, 2000);
}

getData((err, resultado) => {
  if (err) {
    console.error("Error:", err);
    return;
  }
  console.log("Datos recibidos (callback):", resultado);
});

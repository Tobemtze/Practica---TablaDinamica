var registro = "<tr><th>Nombre del Juego</th><th>Publisher</th><th>Consola</th><th>Estado</th><th>Fecha adquisición</th><th>Portada</th></tr>";
var estilo = 0;

function registrar() {
  // Validaciones
  const nombre = document.getElementById("nombre").value.trim();
  const pub = document.getElementById("pub").value.trim();
  const fecha = document.getElementById("fecha").value;
  const portadaInput = document.getElementById("portada");
  const archivo = portadaInput.files[0];
  const nombreArchivo = archivo ? archivo.name : "";

  const consolaSeleccionada =
    document.getElementById("SeriesX/S").checked ||
    document.getElementById("PlayStation").checked ||
    document.getElementById("Nintendo Switch").checked;

  const estadoSeleccionado =
    document.getElementById("nuevo").checked ||
    document.getElementById("usado").checked;

  if (!nombre || !pub || !consolaSeleccionada || !estadoSeleccionado || !fecha || !archivo) {
    alert("Debes llenar todos los campos antes de registrar.");
    return;
  }

  // Construcción de la fila
  if (estilo % 2 === 0) {
    registro += "<tr class='renglon1'>";
  } else {
    registro += "<tr class='renglon2'>";
  }

  // Nombre
  registro += `<td>${nombre}</td>`;

  // Publisher
  registro += `<td>${pub}</td>`;

  // Consola
  let consolas = [];
  if (document.getElementById("SeriesX/S").checked) consolas.push("SeriesX/S");
  if (document.getElementById("PlayStation").checked) consolas.push("PlayStation");
  if (document.getElementById("Nintendo Switch").checked) consolas.push("Nintendo Switch");
  registro += `<td>${consolas.join(", ")}</td>`;

  // Estado
  let estado = document.getElementById("nuevo").checked ? "Nuevo" : "Usado";
  registro += `<td>${estado}</td>`;

  // Fecha
  registro += `<td>${fecha}</td>`;

  // Portada (solo nombre del archivo)
  registro += `<td>${nombreArchivo}</td>`;
  registro += "</tr>";

  document.getElementById("consolas").innerHTML = registro;


  // Guardar en tabla

  const nuevoRegistro = {
    nombre: nombre,
    publisher: pub,
    consolas: consolas,
    estado: estado,
    fecha: fecha,
    portada: nombreArchivo
  };


  let registros = JSON.parse(localStorage.getItem("registrosVideojuegos")) || [];
  registros.push(nuevoRegistro);
  localStorage.setItem("registrosVideojuegos", JSON.stringify(registros));

  console.log("Registro guardado correctamente:", nuevoRegistro);
  document.getElementById("formulario").reset();
  estilo++;
}
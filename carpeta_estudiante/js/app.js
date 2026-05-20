// Semana 10 - Observación de resultados y salidas
// Este archivo tiene una versión inicial. Busca las marcas TODO-S10 para mejorar el sistema.

const objetivoSistema = "Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.";

const casosPrueba = [
  {
    id: 1,
    descripcion: "Datos normales",
    entrada: { dia: "Lunes", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "exito"
  },
  {
    id: 2,
    descripcion: "Campo obligatorio vacío",
    entrada: { dia: "", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "error"
  },
  {
    id: 3,
    descripcion: "Dato no numérico",
    entrada: { dia: "Martes", leche: "abc", maiz: "20", responsable: "Luis" },
    esperadoTipo: "error"
  },
  {
    id: 4,
    descripcion: "Cantidad negativa",
    entrada: { dia: "Miércoles", leche: "-5", maiz: "15", responsable: "Marta" },
    esperadoTipo: "error"
  },
  {
    id: 5,
    descripcion: "Cantidad en cero",
    entrada: { dia: "Jueves", leche: "0", maiz: "12", responsable: "Pedro" },
    esperadoTipo: "advertencia"
  },
  {
    id: 6,
    descripcion: "Producción baja",
    entrada: { dia: "Viernes", leche: "3", maiz: "8", responsable: "Sofía" },
    esperadoTipo: "advertencia"
  },
  {
    id: 7,
    descripcion: "Cantidad inusualmente alta",
    entrada: { dia: "Sábado", leche: "99999", maiz: "2000", responsable: "Elena" },
    esperadoTipo: "advertencia"
  }
];

const elementos = {
  dia: document.getElementById("dia"),
  leche: document.getElementById("leche"),
  maiz: document.getElementById("maiz"),
  responsable: document.getElementById("responsable"),
  salidaSistema: document.getElementById("salidaSistema"),
  interpretacion: document.getElementById("interpretacion"),
  validacionObjetivo: document.getElementById("validacionObjetivo"),
  tablaPruebas: document.getElementById("tablaPruebas"),
  btnValidar: document.getElementById("btnValidar"),
  btnCasos: document.getElementById("btnCasos"),
  btnLimpiar: document.getElementById("btnLimpiar")
};

function obtenerDatosFormulario() {
  return {
    dia: elementos.dia.value,
    leche: elementos.leche.value,
    maiz: elementos.maiz.value,
    responsable: elementos.responsable.value
  };
}

const nombresCampo = {
  dia: "dia o fecha",
  leche: "litros de leche",
  maiz: "kilos de maiz",
  responsable: "responsable"
};

function obtenerCamposVacios(datos) {
  return Object.keys(datos).filter((campo) => datos[campo].trim() === "");
}

function obtenerCantidades(datos) {
  return {
    leche: Number(datos.leche),
    maiz: Number(datos.maiz)
  };
}

function listarCampos(campos) {
  return campos.map((campo) => nombresCampo[campo]).join(", ");
}

// TODO-S10-JS-01: Esta función genera una salida inicial, pero todavía no valida bien.
// Problema intencional: suma textos y acepta datos inválidos como si fueran correctos.
function procesarRegistro(datos) {
  const camposVacios = obtenerCamposVacios(datos);

  if (camposVacios.length > 0) {
    return {
      tipo: "error",
      codigo: "campo_vacio",
      mensaje: `Error: completa los campos obligatorios: ${listarCampos(camposVacios)}.`,
      entrada: datos,
      campos: camposVacios,
      total: null
    };
  }

  const cantidades = obtenerCantidades(datos);
  const camposNoNumericos = Object.keys(cantidades).filter((campo) => Number.isNaN(cantidades[campo]));

  if (camposNoNumericos.length > 0) {
    return {
      tipo: "error",
      codigo: "cantidad_no_numerica",
      mensaje: `Error: ${listarCampos(camposNoNumericos)} debe contener solo numeros validos.`,
      entrada: datos,
      campos: camposNoNumericos,
      total: null
    };
  }

  const camposNegativos = Object.keys(cantidades).filter((campo) => cantidades[campo] < 0);

  if (camposNegativos.length > 0) {
    return {
      tipo: "error",
      codigo: "cantidad_negativa",
      mensaje: `Error: ${listarCampos(camposNegativos)} no puede ser negativo.`,
      entrada: datos,
      campos: camposNegativos,
      total: null
    };
  }

  const total = cantidades.leche + cantidades.maiz;
  const camposEnCero = Object.keys(cantidades).filter((campo) => cantidades[campo] === 0);

  if (camposEnCero.length > 0) {
    return {
      tipo: "advertencia",
      codigo: "cantidad_cero",
      mensaje: `Advertencia: ${listarCampos(camposEnCero)} esta en cero. Total reportado: ${total}.`,
      entrada: datos,
      campos: camposEnCero,
      total
    };
  }

  const camposBajos = Object.keys(cantidades).filter((campo) => cantidades[campo] > 0 && cantidades[campo] < 5);

  if (camposBajos.length > 0) {
    return {
      tipo: "advertencia",
      codigo: "produccion_baja",
      mensaje: `Advertencia: ${listarCampos(camposBajos)} registra una produccion baja. Total reportado: ${total}.`,
      entrada: datos,
      campos: camposBajos,
      total
    };
  }

  const camposAltos = Object.keys(cantidades).filter((campo) => cantidades[campo] > 1000);

  if (camposAltos.length > 0) {
    return {
      tipo: "advertencia",
      codigo: "cantidad_alta",
      mensaje: `Advertencia: ${listarCampos(camposAltos)} parece inusualmente alto. Total reportado: ${total}.`,
      entrada: datos,
      campos: camposAltos,
      total
    };
  }

  return {
    tipo: "exito",
    codigo: "registro_valido",
    mensaje: `Exito: registro procesado para ${datos.dia}. Total reportado: ${total}.`,
    entrada: datos,
    total
  };
}

// TODO-S10-JS-02: Mejora esta función para explicar el tipo de mensaje generado.
function interpretarMensaje(resultado) {
  switch (resultado.codigo) {
    case "campo_vacio":
      return `El sistema detecto informacion incompleta en ${listarCampos(resultado.campos)}; debe pedir esos datos antes de procesar.`;
    case "cantidad_no_numerica":
      return `El sistema rechazo ${listarCampos(resultado.campos)} porque no se puede calcular con letras o simbolos no numericos.`;
    case "cantidad_negativa":
      return `El sistema bloqueo ${listarCampos(resultado.campos)} porque una produccion negativa no es valida.`;
    case "cantidad_cero":
      return `El sistema acepta el registro, pero alerta que ${listarCampos(resultado.campos)} esta en cero y conviene revisar si hubo produccion real.`;
    case "produccion_baja":
      return `El sistema acepta el registro con cuidado: ${listarCampos(resultado.campos)} es una cantidad muy baja frente al rango esperado.`;
    case "cantidad_alta":
      return `El sistema pide revisar ${listarCampos(resultado.campos)} porque el valor es demasiado alto y puede ser un error de digitacion.`;
    case "registro_valido":
      return `El registro es coherente: los campos estan completos, las cantidades son numericas y el total calculado es ${resultado.total}.`;
    default:
      return "No hay una interpretacion definida para este resultado.";
  }
}

// TODO-S10-JS-03: Mejora esta función para comparar esperado vs. obtenido.
function validarObjetivo(resultado, esperadoTipo) {
  const cumple = resultado.tipo === esperadoTipo;

  return {
    cumple,
    detalle: cumple
      ? `Cumple: se esperaba ${esperadoTipo} y el sistema obtuvo ${resultado.tipo}.`
      : `No cumple: se esperaba ${esperadoTipo}, pero el sistema obtuvo ${resultado.tipo}.`
  };
}

function mostrarSalida(resultado, esperadoTipo = null) {
  elementos.salidaSistema.textContent = resultado.mensaje;
  elementos.salidaSistema.className = `salida ${resultado.tipo}`;
  elementos.interpretacion.textContent = interpretarMensaje(resultado);

  if (esperadoTipo) {
    const validacion = validarObjetivo(resultado, esperadoTipo);
    elementos.validacionObjetivo.textContent = validacion.detalle;
  } else {
    elementos.validacionObjetivo.textContent = "Validación pendiente: ejecuta un caso de prueba o compara con un objetivo esperado.";
  }

  console.log("Salida generada:", resultado);
}

function validarFormulario() {
  const datos = obtenerDatosFormulario();
  const resultado = procesarRegistro(datos);
  mostrarSalida(resultado);
}

// TODO-S10-JS-04: Revisa cómo se construye la tabla y mejora la interpretación de cada caso.
function ejecutarCasosPrueba() {
  elementos.tablaPruebas.innerHTML = "";

  casosPrueba.forEach((caso) => {
    const resultado = procesarRegistro(caso.entrada);
    const validacion = validarObjetivo(resultado, caso.esperadoTipo);
    const interpretacion = interpretarMensaje(resultado);

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${caso.id}. ${caso.descripcion}</td>
      <td>Día: ${caso.entrada.dia || "(vacío)"}<br>Leche: ${caso.entrada.leche}<br>Maíz: ${caso.entrada.maiz}<br>Responsable: ${caso.entrada.responsable}</td>
      <td>${caso.esperadoTipo}</td>
      <td>${resultado.tipo}</td>
      <td>${validacion.cumple ? "Si" : "No"}</td>
      <td>${interpretacion}</td>
    `;
    elementos.tablaPruebas.appendChild(fila);
  });
}

function limpiar() {
  elementos.dia.value = "";
  elementos.leche.value = "";
  elementos.maiz.value = "";
  elementos.responsable.value = "";
  elementos.salidaSistema.textContent = "Aún no se ha ejecutado ninguna prueba.";
  elementos.salidaSistema.className = "salida";
  elementos.interpretacion.textContent = "Pendiente por analizar.";
  elementos.validacionObjetivo.textContent = "Pendiente por validar.";
  elementos.tablaPruebas.innerHTML = '<tr><td colspan="6">Sin pruebas ejecutadas.</td></tr>';
}

elementos.btnValidar.addEventListener("click", validarFormulario);
elementos.btnCasos.addEventListener("click", ejecutarCasosPrueba);
elementos.btnLimpiar.addEventListener("click", limpiar);

console.info("Validador de Salidas Rurales iniciado. Revisa las marcas TODO-S10 en js/app.js.");

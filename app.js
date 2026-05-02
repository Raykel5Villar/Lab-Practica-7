let currentStep = 0;

let data = {
  personales: {},
  familiares: [],
  condiciones: [],
  internamientos: []
};

let registros = JSON.parse(localStorage.getItem("registros")) || [];

function showStep() {
  const steps = document.querySelectorAll(".step");
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === currentStep);
  });
}

function nextStep() {
  if (currentStep < 4) {
    currentStep++;
    if (currentStep === 4) mostrarResumen();
    showStep();
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    showStep();
  }
}

function addFamiliar() {
  const nombre = document.getElementById("fam_nombre").value;
  const parentesco = document.getElementById("fam_parentesco").value;
  const edad = document.getElementById("fam_edad").value;

  data.familiares.push({ nombre, parentesco, edad });
  renderFamiliares();
}

function renderFamiliares() {
  const lista = document.getElementById("listaFamiliares");
  lista.innerHTML = data.familiares.map(f =>
    `<li>${f.nombre} - ${f.parentesco} - ${f.edad}</li>`
  ).join("");
}

function addCondicion() {
  const enfermedad = document.getElementById("condicion").value;
  const tiempo = document.getElementById("tiempo").value;

  data.condiciones.push({ enfermedad, tiempo });
  renderCondiciones();
}

function renderCondiciones() {
  const lista = document.getElementById("listaCondiciones");
  lista.innerHTML = data.condiciones.map(c =>
    `<li>${c.enfermedad} - ${c.tiempo}</li>`
  ).join("");
}

function addInternamiento() {
  const fecha = document.getElementById("fecha").value;
  const centro = document.getElementById("centro").value;
  const diagnostico = document.getElementById("diagnostico").value;

  data.internamientos.push({ fecha, centro, diagnostico });
  renderInternamientos();
}

function renderInternamientos() {
  const lista = document.getElementById("listaInternamientos");
  lista.innerHTML = data.internamientos.map(i =>
    `<li>${i.fecha} - ${i.centro} - ${i.diagnostico}</li>`
  ).join("");
}

function mostrarResumen() {
  data.personales = {
    nombre: document.getElementById("nombre").value,
    edad: document.getElementById("edad").value,
    cedula: document.getElementById("cedula").value
  };

  document.getElementById("resultado").textContent =
    JSON.stringify(data, null, 2);
}

function guardar() {
  registros.push({ ...data, id: Date.now() });
  localStorage.setItem("registros", JSON.stringify(registros));

  alert("Guardado correctamente");
  renderRegistros();
}

function renderRegistros() {
  const lista = document.getElementById("registros");

  lista.innerHTML = registros.map(r =>
    `<li>
      ${r.personales.nombre}
      <button onclick="editar(${r.id})">Editar</button>
    </li>`
  ).join("");
}

function editar(id) {
  const registro = registros.find(r => r.id === id);
  data = registro;

  document.getElementById("nombre").value = registro.personales.nombre;
  document.getElementById("edad").value = registro.personales.edad;
  document.getElementById("cedula").value = registro.personales.cedula;

  renderFamiliares();
  renderCondiciones();
  renderInternamientos();

  currentStep = 0;
  showStep();
}

// INIT
showStep();
renderRegistros();
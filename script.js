// Planning Bitácora Script (auto atraso)
const productos = ['MRC.UFT.Administration.Strategic', 'MRC.ATMex.Treasury.TransferOrders', 'MRC.ATMex.Administration.Vehicles', 'MRC.RUA.HumanResources.IntelexionPensionPlans', 'MRC.UFV.Students.SocialService', 'MRC.DTI.Administration.ChargeBack', 'MRC.ATMex.Treasury.TIPFiles', 'MRC.ATMex.Apostolados.CashManagement', 'MRC.ATMex.HumanResources.LegalFiles', 'MRC.OGS.Caja.Cobranza', 'MRC.DTI.Finance.BankCommunications', 'MRC.SSTI.Administration.ADProcesses', 'MRC.UFVSpain.IT.AgoraDebtors', 'MRC.DTI.ActiveDirectory.ACG', 'MRC.DTI.ArchitectureDevelopment.SAPIncidents', 'MRC.DTI.HumanResources.SuccessFactors', 'MRC.LCRC.Administration.CardsControl', 'MRC.AG.SistemasAdministrativos', 'MRC.AG.Finance.BudgetReportAdjustments', 'MRC.CRC.SG.SecretarialProcedures', 'MRC.DTI.Administration.BDP', 'MRC.AT-Mexico.Management.ATServicios', 'MRC.ATMex.Administration.BankReconciliation', 'MRC.ATChileArgentina.HumanResources.SelectionProcesses', 'MRC.DTI.Infrastructure.Monitor', 'MRC.DTI.Administration.LandingPage', 'MRC.DTI.HumanResources.Positions', 'MRC.DTI.Finance.Sat', 'MRC.ORSColVen.Schools.RiskManagement', 'MRC.DTI.AzureAD.StorageUsage', 'MRC.LC.DGLC.DGContacts', 'MRC.ATMex.Legal.ElectronicSignature', 'MRC.AG.Administration.Debt', 'MRC.DTI.ITSecurity.CaptivePortal', 'MRC.ORSChilArg.Schools.Assessments', 'MRC.ATMex.Eduexperts.SAPAccounting', 'MRC.ATMex.HumanResources.IntelexionIncidents', 'MRC.RUA.Payments.ElectronicPayments', 'MRC.DTI.SAP.Tools', 'MRC.DTI.ActiveDirectory.Security', 'MRC.DTI.Finance.SapIntegration', 'MRC.SSTI.Administration.Tickets', 'MRC.SG.Administration.SisecMember', 'MRC.DTI.ActiveDirectory.ACC', 'MRC.ATMex.Audit.FinanceData', 'MRC.AG.Administration.CentralizedPayments', 'MRC.ATMex.Administration.BankReconciliationReports', 'MRC.AG.Administration.BIFinanzas', 'MRC.AG.Finance.ActivityControl', 'MRC.ORSColVen.Schools.Assessments', 'MRC.AGOC.CE.GlobalStudentPopulation', 'MRC.DTI.Budget.WFBudgetChanges', 'MRC.ATMex.Legal.SignaturesControl', 'MRC.DTI.HumanResources.Badges', 'MRC.ATMex.Administration.Ark', 'MRC.AG.Budget.DataLoaderControl', 'MRC.DTI.ArchitectureDevelopment.DevOpsAdmins', 'MRC.AT-Mexico.ContinousImprovement.InnovationMailbox', 'MRC.ORSSpain.Administration.SharepointSites', 'MRC.ATMex.Apostolados.RCSections', 'MRC.Colegios.Alumnado.BI', 'MRC.ORSColVen.Schools.BudgetReportAdjustments', 'MRC.ATMex.Comptroller.TaxNotes', 'MRC.DTI.Graph.Tools', 'MRC.SG.Administration.Protocolos', 'MRC.SG.Administration.SisecBI', 'MRC.DTI.HumanResources.Payroll', 'MRC.AT-CHILE.Administration.FinancialIntegrationBUK', 'MRC.ATChile.Administration.Buk', 'MRC.DTI.ArchitectureDevelopment.OperationalSupport', 'MRC.DTI.Dev.Tools', 'MRC.ATMex.Comptroller.IncomeTaxReturn', 'MRC.DTI.Dev.Utilities', 'MRC.DTI.HumanResources.PayrollReceipts', 'MRC.DTI.HumanResources.PayrollCfdiReconciliation', 'MRC.SG.Administration.Sisec4', 'MRC.OGSSEG.Administration.AccountReconciliation', 'MRC.UFT.Payments.Expenses', 'MRC.ATMex.Finance.Treasury', 'MRC.DTI.M365.Tools', 'SisecWellArchitectedSecurity', 'MRC.LCRC.Administration.OneCardReports', 'MRC.SG.Administration.BIRP4', 'MRC.UFT.Administration.Financial', 'MRC.ATMex.Administration.Communities', 'MRC.DTI.HumanResources.H2HPayroll', 'MRC.AG.Administration.PurchaseCards', 'MRC.RCSA.Finance.Reports', 'MRC.AT-Mexico.ContinousImprovement.TransformATAlerts', 'MRC.RCSA.Budget.ConfigTasks', 'MRC.DTI.Finance.BankFiles', 'MRC.DTI.SuccessFactors.Budget', 'MRC.DTI.Finance.Payroll', 'Capacitación_SAP_Basis', 'MRC.FRC.Nmex.Sensus', 'MRC.ATMex.Treasury.BankAccounts', 'MRC.ATMex.Apostolados.ApostolicWorks', 'MRC.OGSSEG.Legal.ElectronicSignature', 'MRC.Universidades.RUA.BI', 'MRC.UFT.Administration.Academic', 'MRC.ATItaly.Finance.ExpensesControl', 'MRC.ATMex.Administration.Suppliers', 'MRC.RUA.Payments.Expenses', 'MRC.SSTI.Administration.PW', 'MRC.DTI.LC.Surveys', 'ZeroTrustAssessment', 'MRC.DTI.Administration.Collection', 'MRC.DTI.SAP.CentralProcessManager', 'MRC.IIFF.ArchivoHistorico.SIAH', 'MRC.ATMex.Administration.Sicat', 'MRC.SG.Administration.Sisec', 'MRC.AG.Finance.PayrollRecord', 'MRC.ATEsp.Treasury.FundsTransfer', 'MRC.DTI.RegnumChristi.Candidates', 'MRC.ATChile.Comptroller.AlexiaAccounting', 'MRC.AT-Mexico.Legal.ColdFileMexico', 'MRC.AG.Administration.PettyCash', 'MRC.DTI.AdministrativeServices.SAPFinance', 'MRC.AT-NorteAmerica.FoundRaising.ADGroupTypeChange', 'MRC.AT-Mexico.HumanCapital.EmployeeRelations', 'MRC.DTI.Administration.TravelExpenses', 'MRC.AG.Administration.PrepaidCards', 'MRC.DTI.Utilities'];
const poList = ['Samuel Borjas Ortiz', 'Marco Antonio Castillo Niño', 'Juan Alberto Estrada Pequeño', 'Alfonso Gonzalez Chavez', 'Joel Gutiérrez Sifuentes', 'Hector Jose Montalvo Herrera', 'Javier Rodriguez Alarcon', 'Ricardo Cancino González Alonso Huerta Fany Vianey', 'Díaz Serrano Violeta Berenice', 'Hernández Hernández Estrella Guadalupe', 'Triana Colunga Kely Yesenia', 'Zúñiga Montes Marcela', 'Hernandez Canizales Hali', 'Jiménez Jiménez Claudia', 'Moreno Cárdenas Cinthya', 'Pineda Rodríguez Sandra Yadira', 'Terreros Espinosa Miriam', 'Victoria García Mariana'];
const devList = ['Ángel Perez Luis', 'Clemente Carrillo Moreno', 'Antonio Cruz Cortés', 'Marco Antonio Flores Torres', 'Carlos Heredia Goitia', 'Alberto Honorato Mejía', 'Alberto Antonio López González', 'Francisco Lozada Badillo', 'Oscar Javier Lozano Velázquez', 'Roberto Valentín Martínez Delgado', 'Hector Jose Montalvo Herrera', 'Carlos Avelino Morales', 'Juan Jose Ortigoza Jimenez', 'Daniel Peña', 'Ignacio Ramírez Osorio', 'Juan Carlos Velázquez López', 'Alejandra Dorantes Martínez', 'Sara López Luévano', 'Ana Karina Pacheco Luna', 'Lisbeth Peña Pacheco', 'Yesenia Reséndiz Vázquez'];

// utilidades
function formatearFecha(fecha) {
  if (!fecha) return "";
  const [a,m,d] = fecha.split("-");
  return `${d}/${m}/${a}`;
}

function calcularAtraso(inicioStr, finStr) {
  if (!inicioStr || !finStr) return "";
  const [di, mi, ai] = inicioStr.split("/");
  const [df, mf, af] = finStr.split("/");
  const inicio = new Date(`${ai}-${mi}-${di}`);
  const fin = new Date(`${af}-${mf}-${df}`);
  const hoy = new Date();

  if (hoy < inicio) {
    return "No iniciado";
  } else if (hoy >= inicio && hoy <= fin) {
    const transcurridos = Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24));
    const total = Math.floor((fin - inicio) / (1000 * 60 * 60 * 24));
    return `En proceso (${transcurridos} de ${total} días)`;
  } else {
    const retraso = Math.floor((hoy - fin) / (1000 * 60 * 60 * 24));
    return `Con retraso (${retraso} días)`;
  }
}

function llenarDatalist(id, data) {
  const dl = document.getElementById(id);
  if (!dl) return;
  data.forEach(item => {
    let opt = document.createElement("option");
    opt.value = item;
    dl.appendChild(opt);
  });
}

llenarDatalist("listaProductos", productos);
llenarDatalist("listaPO", poList);
llenarDatalist("listaDEV", devList);

const form = document.getElementById("planningForm");
const history = document.getElementById("history");
const searchInput = document.getElementById("searchInput");
const exportBtn = document.getElementById("exportExcel");
const importBtn = document.getElementById("importExcel");
const fileInput = document.getElementById("fileInput");

let records = JSON.parse(localStorage.getItem("planningBitacora")) || [];

function guardar() {
  localStorage.setItem("planningBitacora", JSON.stringify(records));
}

function render() {
  history.innerHTML = "";
  records.forEach((rec, idx) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <p><strong>Fecha:</strong> ${rec["Fecha"] || ""}</p>
      <p><strong>Atraso o en proceso:</strong> ${rec["Atraso o en proceso"] || ""}</p>
      <p><strong>Producto:</strong> ${rec["Producto"] || ""}</p>
      <p><strong>Tipo deReunion:</strong> ${rec["Tipo deReunion"] || ""}</p>
      <p><strong>PO:</strong> ${rec["PO"] || ""}</p>
      <p><strong>DevTeam:</strong> ${rec["DevTeam"] || ""}</p>
      <p><strong>SM:</strong> ${rec["SM"] || ""}</p>
      <p><strong>Objetivo de la reunion:</strong> ${rec["Objetivo de la reunion"] || ""}</p>
      <p><strong>Comentarios importantes:</strong> ${rec["Comentarios importantes"] || ""}</p>
      <button class="delete-btn" data-idx="${idx}">🗑 Eliminar</button>
    `;
    history.appendChild(card);
  });
}

function leerRegistroDesdeFormulario() {
  const inicioVal = document.getElementById("inicio_de_sprint").value;
  const finVal = document.getElementById("fin_de_sprint").value;
  const inicioFmt = inicioVal ? formatearFecha(inicioVal) : "";
  const finFmt = finVal ? formatearFecha(finVal) : "";

  return {
    "Fecha": document.getElementById("fecha").value ? formatearFecha(document.getElementById("fecha").value) : "",
    "Atraso o en proceso": calcularAtraso(inicioFmt, finFmt),
    "Status": document.getElementById("status").value,
    "Objetivo de la reunion": document.getElementById("objetivo_de_la_reunion").value,
    "Producto": document.getElementById("producto").value,
    "Sprint": document.getElementById("sprint").value,
    "Inicio de sprint": inicioFmt,
    "Fin de sprint": finFmt,
    "Tipo deReunion": document.getElementById("tipo_dereunion").value,
    "PO": document.getElementById("po").value,
    "DevTeam": document.getElementById("devteam").value,
    "SM": document.getElementById("sm").value,
    "Comentarios importantes": document.getElementById("comentarios_importantes").value
  };
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const rec = leerRegistroDesdeFormulario();
  records.push(rec);
  guardar();
  render();
  form.reset();
});

history.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const idx = e.target.getAttribute("data-idx");
    records.splice(idx, 1);
    guardar();
    render();
  }
});

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(term) ? "block" : "none";
  });
});

// Exportar Excel
exportBtn.addEventListener("click", () => {
  const headers = ["Fecha","Atraso o en proceso","Status","Objetivo de la reunion","Producto","Sprint","Inicio de sprint","Fin de sprint","Tipo deReunion","PO","DevTeam","SM","Comentarios importantes"];
  const data = [headers, ...records.map(r => headers.map(h => r[h] || ""))];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, "Planning");
  XLSX.writeFile(wb, "planning_export.xlsx");
});

// Importar Excel
importBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", e => {
  const f = e.target.files[0];
  const reader = new FileReader();
  reader.onload = ev => {
    const data = new Uint8Array(ev.target.result);
    const wb = XLSX.read(data, {type:"array"});
    const first = wb.SheetNames[0];
    const aoa = XLSX.utils.sheet_to_json(wb.Sheets[first], {header:1});
    const headers = aoa[0];
    const rows = aoa.slice(1);
    rows.forEach(r => {
      const obj = {};
      headers.forEach((h,i) => obj[h] = r[i] || "");
      records.push(obj);
    });
    guardar();
    render();
  };
  reader.readAsArrayBuffer(f);
});

render();

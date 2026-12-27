// Temporary testing frontend script connected directly to the Express REST APIs.

const API_BASE = '/api';

const state = {
  students: [],
  sessions: [],
  sessionAttendanceMap: new Map(), // studentId -> attendance record for selected session
};

// DOM references
const apiStatusEl = document.getElementById('api-status');
const csvUploadForm = document.getElementById('csv-upload-form');
const csvFileInput = document.getElementById('csv-file-input');
const csvStatusEl = document.getElementById('csv-status');
const csvSummaryEl = document.getElementById('csv-summary');
const csvIssuesEl = document.getElementById('csv-issues');
const studentsCountEl = document.getElementById('students-count');
const studentsTableBody = document.getElementById('students-table-body');
const refreshStudentsBtn = document.getElementById('refresh-students-btn');

const createSessionForm = document.getElementById('create-session-form');
const sessionNameInput = document.getElementById('session-name-input');
const sessionDateInput = document.getElementById('session-date-input');
const sessionStartInput = document.getElementById('session-start-input');
const sessionEndInput = document.getElementById('session-end-input');
const sessionStatusEl = document.getElementById('session-status');
const refreshSessionsBtn = document.getElementById('refresh-sessions-btn');

const attendanceSessionSelect = document.getElementById('attendance-session-select');
const attendanceStatusEl = document.getElementById('attendance-status');
const attendanceTableBody = document.getElementById('attendance-table-body');
const markAllPresentBtn = document.getElementById('mark-all-present-btn');
const markAllAbsentBtn = document.getElementById('mark-all-absent-btn');
const saveBulkAttendanceBtn = document.getElementById('save-bulk-attendance-btn');

const historySearchForm = document.getElementById('history-search-form');
const historyRegNoInput = document.getElementById('history-regno-input');
const historyStatusEl = document.getElementById('history-status');
const historyStudentInfoEl = document.getElementById('history-student-info');
const historySummaryEl = document.getElementById('history-summary');
const historyTableBody = document.getElementById('history-table-body');

const reportSessionSelect = document.getElementById('report-session-select');
const loadReportBtn = document.getElementById('load-report-btn');
const reportStatusEl = document.getElementById('report-status');
const reportSummaryEl = document.getElementById('report-summary');
const reportTableBody = document.getElementById('report-table-body');

// ---------- Helpers ----------

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, options);
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Unexpected server response (HTTP ${response.status}).`);
  }

  if (!response.ok || payload.success === false) {
    const error = new Error(payload.message || `Request failed (HTTP ${response.status}).`);
    error.details = payload.details || null;
    error.status = response.status;
    throw error;
  }

  return payload;
}

function showMessage(element, text, type = 'success') {
  element.textContent = text;
  element.className = `message-box message-${type}`;
}

function clearMessage(element) {
  element.textContent = '';
  element.className = 'message-box hidden';
}

function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString();
}

function createCell(text, className = '') {
  const td = document.createElement('td');
  td.textContent = text;
  if (className) td.className = className;
  return td;
}

function createStatusBadge(status) {
  const span = document.createElement('span');
  if (status === 'PRESENT') {
    span.className = 'badge badge-present';
    span.textContent = 'PRESENT';
  } else if (status === 'ABSENT') {
    span.className = 'badge badge-absent';
    span.textContent = 'ABSENT';
  } else {
    span.className = 'badge badge-unmarked';
    span.textContent = 'UNMARKED';
  }
  return span;
}

function renderEmptyRow(tbody, colSpan, message) {
  tbody.innerHTML = '';
  const tr = document.createElement('tr');
  const td = createCell(message, 'empty-cell');
  td.colSpan = colSpan;
  tr.appendChild(td);
  tbody.appendChild(tr);
}

// ---------- Health Check ----------

async function checkApiHealth() {
  try {
    await apiRequest('/health');
    apiStatusEl.textContent = 'API Online';
    apiStatusEl.className = 'status-pill status-online';
  } catch {
    apiStatusEl.textContent = 'API Unreachable';
    apiStatusEl.className = 'status-pill status-offline';
  }
}

// ---------- Section 1: Students & CSV Upload ----------

async function fetchStudents() {
  try {
    const result = await apiRequest('/students');
    state.students = result.data || [];
    renderStudentsTable(state.students);
    renderAttendanceTable();
  } catch (err) {
    renderEmptyRow(studentsTableBody, 4, `Could not load students: ${err.message}`);
    studentsCountEl.textContent = '0';
  }
}

function renderStudentsTable(students) {
  studentsCountEl.textContent = String(students.length);

  if (!students.length) {
    renderEmptyRow(studentsTableBody, 4, 'No students in database yet. Upload a CSV to import.');
    return;
  }

  studentsTableBody.innerHTML = '';
  students.forEach((student) => {
    const tr = document.createElement('tr');
    tr.appendChild(createCell(String(student.id)));
    tr.appendChild(createCell(student.registrationNumber));
    tr.appendChild(createCell(student.name));
    tr.appendChild(createCell(student.email));
    studentsTableBody.appendChild(tr);
  });
}

function renderCsvSummary(summary) {
  csvSummaryEl.innerHTML = '';
  const items = [
    ['Total Rows', summary.totalRows],
    ['Valid Rows', summary.validRows],
    ['Newly Imported', summary.insertedCount],
    ['Already Existed', summary.alreadyExistingCount],
    ['Duplicate in CSV', summary.duplicateInFileCount],
    ['Invalid Rows', summary.invalidRowCount],
  ];

  items.forEach(([label, value]) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    const labelEl = document.createElement('span');
    labelEl.className = 'stat-label';
    labelEl.textContent = label;
    const valEl = document.createElement('strong');
    valEl.textContent = String(value);
    card.appendChild(labelEl);
    card.appendChild(valEl);
    csvSummaryEl.appendChild(card);
  });

  csvSummaryEl.classList.remove('hidden');
}

function renderCsvIssues(invalidRows = [], duplicateInFile = []) {
  if (!invalidRows.length && !duplicateInFile.length) {
    csvIssuesEl.classList.add('hidden');
    csvIssuesEl.innerHTML = '';
    return;
  }

  csvIssuesEl.innerHTML = '';
  const title = document.createElement('strong');
  title.textContent = 'Skipped rows details:';
  csvIssuesEl.appendChild(title);

  const list = document.createElement('ul');
  invalidRows.forEach((row) => {
    const li = document.createElement('li');
    li.textContent = `Row ${row.rowNumber}: ${row.errors.join('; ')}`;
    list.appendChild(li);
  });

  duplicateInFile.forEach((dup) => {
    const li = document.createElement('li');
    li.textContent = `Row ${dup.rowNumber} (${dup.registrationNumber}): ${dup.reason}`;
    list.appendChild(li);
  });

  csvIssuesEl.appendChild(list);
  csvIssuesEl.classList.remove('hidden');
}

csvUploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage(csvStatusEl);
  csvSummaryEl.classList.add('hidden');
  csvIssuesEl.classList.add('hidden');

  const file = csvFileInput.files[0];
  if (!file) {
    showMessage(csvStatusEl, 'Please choose a CSV file first.', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('file', file);

  const submitBtn = document.getElementById('upload-csv-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Uploading...';

  try {
    const result = await apiRequest('/students/upload', {
      method: 'POST',
      body: formData,
    });

    showMessage(csvStatusEl, result.message, 'success');
    renderCsvSummary(result.data.summary);
    renderCsvIssues(result.data.invalidRows, result.data.duplicateInFile);
    csvFileInput.value = '';

    // Refresh student table from DB so all persisted records are displayed
    await fetchStudents();
  } catch (err) {
    let msg = err.message;
    if (err.details?.missingColumns) {
      msg += ` Missing: ${err.details.missingColumns.join(', ')}.`;
    }
    showMessage(csvStatusEl, msg, 'error');
    if (err.details?.invalidRows || err.details?.duplicateInFile) {
      renderCsvIssues(err.details.invalidRows || [], err.details.duplicateInFile || []);
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Upload CSV';
  }
});

refreshStudentsBtn.addEventListener('click', fetchStudents);

// ---------- Section 2: Sessions & Attendance Management ----------

async function fetchSessions() {
  try {
    const result = await apiRequest('/sessions');
    state.sessions = result.data || [];
    populateSessionSelects();
  } catch (err) {
    showMessage(sessionStatusEl, `Could not load sessions: ${err.message}`, 'error');
  }
}

function populateSessionSelects() {
  const prevAttendanceVal = attendanceSessionSelect.value;
  const prevReportVal = reportSessionSelect.value;

  [attendanceSessionSelect, reportSessionSelect].forEach((selectEl) => {
    selectEl.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = state.sessions.length ? '-- Choose a session --' : '-- No sessions created yet --';
    selectEl.appendChild(defaultOpt);

    state.sessions.forEach((session) => {
      const opt = document.createElement('option');
      opt.value = String(session.id);
      opt.textContent = `${session.sessionName} (${session.date} | ${session.startTime}–${session.endTime})`;
      selectEl.appendChild(opt);
    });
  });

  if (prevAttendanceVal && state.sessions.some((s) => String(s.id) === prevAttendanceVal)) {
    attendanceSessionSelect.value = prevAttendanceVal;
  }
  if (prevReportVal && state.sessions.some((s) => String(s.id) === prevReportVal)) {
    reportSessionSelect.value = prevReportVal;
  }
}

createSessionForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage(sessionStatusEl);

  const payload = {
    sessionName: sessionNameInput.value.trim(),
    date: sessionDateInput.value,
    startTime: sessionStartInput.value,
    endTime: sessionEndInput.value,
  };

  try {
    const result = await apiRequest('/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    showMessage(
      sessionStatusEl,
      `Session "${result.data.sessionName}" created (ID: ${result.data.id}).`,
      'success'
    );
    createSessionForm.reset();
    await fetchSessions();

    // Auto-select newly created session for convenience
    attendanceSessionSelect.value = String(result.data.id);
    reportSessionSelect.value = String(result.data.id);
    await loadSessionAttendanceForMarking(result.data.id);
  } catch (err) {
    showMessage(sessionStatusEl, err.message, 'error');
  }
});

refreshSessionsBtn.addEventListener('click', fetchSessions);

async function loadSessionAttendanceForMarking(sessionId) {
  state.sessionAttendanceMap = new Map();
  if (!sessionId) {
    renderAttendanceTable();
    return;
  }

  try {
    const result = await apiRequest(`/attendance/session/${sessionId}`);
    (result.data.records || []).forEach((rec) => {
      state.sessionAttendanceMap.set(rec.studentId, rec);
    });
    renderAttendanceTable();
  } catch (err) {
    showMessage(attendanceStatusEl, `Failed to load session attendance: ${err.message}`, 'error');
  }
}

attendanceSessionSelect.addEventListener('change', async () => {
  clearMessage(attendanceStatusEl);
  await loadSessionAttendanceForMarking(attendanceSessionSelect.value);
});

function renderAttendanceTable() {
  const sessionId = attendanceSessionSelect.value;
  if (!sessionId) {
    renderEmptyRow(attendanceTableBody, 5, 'Select a session to manage attendance.');
    return;
  }

  if (!state.students.length) {
    renderEmptyRow(attendanceTableBody, 5, 'No students found. Upload a CSV file first.');
    return;
  }

  attendanceTableBody.innerHTML = '';
  state.students.forEach((student) => {
    const record = state.sessionAttendanceMap.get(student.id);
    const currentStatus = record ? record.status : 'PRESENT';

    const tr = document.createElement('tr');
    tr.dataset.studentId = String(student.id);

    tr.appendChild(createCell(student.registrationNumber));
    tr.appendChild(createCell(student.name));

    // Bulk status radio group
    const statusTd = document.createElement('td');
    const radioGroup = document.createElement('div');
    radioGroup.className = 'radio-group';

    ['PRESENT', 'ABSENT'].forEach((statusOption) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `status-${student.id}`;
      radio.value = statusOption;
      radio.checked = currentStatus === statusOption;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(statusOption === 'PRESENT' ? 'Present' : 'Absent'));
      radioGroup.appendChild(label);
    });

    if (!record) {
      const hint = document.createElement('span');
      hint.className = 'badge badge-unmarked';
      hint.textContent = 'Not saved';
      radioGroup.appendChild(hint);
    }

    statusTd.appendChild(radioGroup);
    tr.appendChild(statusTd);

    // Check-in / Check-out timestamps
    const timeTd = document.createElement('td');
    const timeDiv = document.createElement('div');
    timeDiv.className = 'time-meta';
    timeDiv.textContent = record
      ? `In: ${formatDateTime(record.checkInTime)} | Out: ${formatDateTime(record.checkOutTime)}`
      : 'No record yet';
    timeTd.appendChild(timeDiv);
    tr.appendChild(timeTd);

    // Individual action buttons
    const actionsTd = document.createElement('td');
    const actionGroup = document.createElement('div');
    actionGroup.className = 'action-group';

    const markBtn = document.createElement('button');
    markBtn.type = 'button';
    markBtn.className = 'btn btn-secondary btn-sm';
    markBtn.textContent = 'Save One';
    markBtn.addEventListener('click', () => handleSingleMark(student.id));

    const checkInBtn = document.createElement('button');
    checkInBtn.type = 'button';
    checkInBtn.className = 'btn btn-secondary btn-sm';
    checkInBtn.textContent = 'Check In';
    checkInBtn.addEventListener('click', () => handleCheckInOut(student.id, 'check-in'));

    const checkOutBtn = document.createElement('button');
    checkOutBtn.type = 'button';
    checkOutBtn.className = 'btn btn-secondary btn-sm';
    checkOutBtn.textContent = 'Check Out';
    checkOutBtn.addEventListener('click', () => handleCheckInOut(student.id, 'check-out'));

    actionGroup.appendChild(markBtn);
    actionGroup.appendChild(checkInBtn);
    actionGroup.appendChild(checkOutBtn);
    actionsTd.appendChild(actionGroup);
    tr.appendChild(actionsTd);

    attendanceTableBody.appendChild(tr);
  });
}

function getSelectedRowStatus(studentId) {
  const checked = attendanceTableBody.querySelector(`input[name="status-${studentId}"]:checked`);
  return checked ? checked.value : 'PRESENT';
}

function setAllStatuses(statusValue) {
  state.students.forEach((student) => {
    const input = attendanceTableBody.querySelector(
      `input[name="status-${student.id}"][value="${statusValue}"]`
    );
    if (input) input.checked = true;
  });
}

markAllPresentBtn.addEventListener('click', () => setAllStatuses('PRESENT'));
markAllAbsentBtn.addEventListener('click', () => setAllStatuses('ABSENT'));

async function handleSingleMark(studentId) {
  const sessionId = Number(attendanceSessionSelect.value);
  if (!sessionId) {
    showMessage(attendanceStatusEl, 'Please select a session first.', 'error');
    return;
  }

  const status = getSelectedRowStatus(studentId);
  try {
    const result = await apiRequest('/attendance/mark', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, sessionId, status }),
    });
    showMessage(attendanceStatusEl, result.message, 'success');
    await loadSessionAttendanceForMarking(sessionId);
  } catch (err) {
    showMessage(attendanceStatusEl, err.message, 'error');
  }
}

async function handleCheckInOut(studentId, action) {
  const sessionId = Number(attendanceSessionSelect.value);
  if (!sessionId) {
    showMessage(attendanceStatusEl, 'Please select a session first.', 'error');
    return;
  }

  try {
    const result = await apiRequest(`/attendance/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, sessionId }),
    });
    showMessage(attendanceStatusEl, result.message, 'success');
    await loadSessionAttendanceForMarking(sessionId);
  } catch (err) {
    showMessage(attendanceStatusEl, err.message, 'error');
  }
}

saveBulkAttendanceBtn.addEventListener('click', async () => {
  const sessionId = Number(attendanceSessionSelect.value);
  if (!sessionId) {
    showMessage(attendanceStatusEl, 'Please select a session before saving attendance.', 'error');
    return;
  }

  if (!state.students.length) {
    showMessage(attendanceStatusEl, 'No students available to mark.', 'error');
    return;
  }

  const records = state.students.map((student) => ({
    studentId: student.id,
    status: getSelectedRowStatus(student.id),
  }));

  saveBulkAttendanceBtn.disabled = true;
  saveBulkAttendanceBtn.textContent = 'Saving...';

  try {
    const result = await apiRequest('/attendance/bulk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, records }),
    });

    showMessage(attendanceStatusEl, result.message, 'success');
    await loadSessionAttendanceForMarking(sessionId);
  } catch (err) {
    showMessage(attendanceStatusEl, err.message, 'error');
  } finally {
    saveBulkAttendanceBtn.disabled = false;
    saveBulkAttendanceBtn.textContent = 'Save Attendance';
  }
});

// ---------- Section 3: Attendance History ----------

historySearchForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage(historyStatusEl);
  historyStudentInfoEl.classList.add('hidden');
  historySummaryEl.classList.add('hidden');

  const regNo = historyRegNoInput.value.trim();
  if (!regNo) {
    showMessage(historyStatusEl, 'Please enter a registration number.', 'error');
    return;
  }

  try {
    const result = await apiRequest(
      `/attendance/student/reg/${encodeURIComponent(regNo)}`
    );
    const { student, summary, records } = result.data;

    historyStudentInfoEl.textContent =
      `Student: ${student.name} | Reg. No.: ${student.registrationNumber} | Email: ${student.email}`;
    historyStudentInfoEl.classList.remove('hidden');

    historySummaryEl.innerHTML = '';
    const stats = [
      ['Recorded Sessions', summary.totalSessionsRecorded, ''],
      ['Total Present', summary.totalPresent, 'stat-present'],
      ['Total Absent', summary.totalAbsent, 'stat-absent'],
      ['Attendance %', `${summary.attendancePercentage}%`, 'stat-accent'],
    ];

    stats.forEach(([label, value, extraClass]) => {
      const card = document.createElement('div');
      card.className = `stat-card ${extraClass}`.trim();
      const labelEl = document.createElement('span');
      labelEl.className = 'stat-label';
      labelEl.textContent = label;
      const valEl = document.createElement('strong');
      valEl.textContent = String(value);
      card.appendChild(labelEl);
      card.appendChild(valEl);
      historySummaryEl.appendChild(card);
    });
    historySummaryEl.classList.remove('hidden');

    if (!records.length) {
      renderEmptyRow(historyTableBody, 6, 'No attendance records found for this student.');
      showMessage(historyStatusEl, 'Student found, but no attendance has been recorded yet.', 'warn');
      return;
    }

    historyTableBody.innerHTML = '';
    records.forEach((rec) => {
      const tr = document.createElement('tr');
      tr.appendChild(createCell(rec.session ? rec.session.sessionName : `Session #${rec.sessionId}`));
      tr.appendChild(createCell(rec.session ? rec.session.date : '—'));
      tr.appendChild(
        createCell(rec.session ? `${rec.session.startTime}–${rec.session.endTime}` : '—')
      );
      const statusTd = document.createElement('td');
      statusTd.appendChild(createStatusBadge(rec.status));
      tr.appendChild(statusTd);
      tr.appendChild(createCell(formatDateTime(rec.checkInTime)));
      tr.appendChild(createCell(formatDateTime(rec.checkOutTime)));
      historyTableBody.appendChild(tr);
    });
  } catch (err) {
    renderEmptyRow(historyTableBody, 6, 'No history to display.');
    showMessage(historyStatusEl, err.message, 'error');
  }
});

// ---------- Section 4: Attendance Reports ----------

async function loadSessionReport() {
  clearMessage(reportStatusEl);
  const sessionId = reportSessionSelect.value;
  if (!sessionId) {
    showMessage(reportStatusEl, 'Please select a session to generate a report.', 'error');
    return;
  }

  try {
    const result = await apiRequest(`/attendance/report/${sessionId}`);
    const { summary, records } = result.data;

    document.getElementById('report-total-students').textContent = String(summary.totalStudents);
    document.getElementById('report-total-marked').textContent = String(summary.totalMarked);
    document.getElementById('report-present').textContent = String(summary.presentCount);
    document.getElementById('report-absent').textContent = String(summary.absentCount);
    document.getElementById('report-unmarked').textContent = String(summary.unmarkedCount);
    document.getElementById('report-percentage').textContent = `${summary.attendancePercentage}%`;
    reportSummaryEl.classList.remove('hidden');

    if (!records.length) {
      renderEmptyRow(reportTableBody, 6, 'No attendance records exist for this session yet.');
      showMessage(reportStatusEl, 'Report loaded: no attendance has been marked for this session yet.', 'warn');
      return;
    }

    reportTableBody.innerHTML = '';
    records.forEach((rec) => {
      const tr = document.createElement('tr');
      tr.appendChild(createCell(rec.student ? rec.student.registrationNumber : '—'));
      tr.appendChild(createCell(rec.student ? rec.student.name : '—'));
      tr.appendChild(createCell(rec.student ? rec.student.email : '—'));
      const statusTd = document.createElement('td');
      statusTd.appendChild(createStatusBadge(rec.status));
      tr.appendChild(statusTd);
      tr.appendChild(createCell(formatDateTime(rec.checkInTime)));
      tr.appendChild(createCell(formatDateTime(rec.checkOutTime)));
      reportTableBody.appendChild(tr);
    });

    showMessage(reportStatusEl, 'Session report loaded successfully.', 'success');
  } catch (err) {
    reportSummaryEl.classList.add('hidden');
    renderEmptyRow(reportTableBody, 6, 'Failed to load report.');
    showMessage(reportStatusEl, err.message, 'error');
  }
}

loadReportBtn.addEventListener('click', loadSessionReport);

// ---------- Initialization ----------

async function init() {
  await checkApiHealth();
  await Promise.all([fetchStudents(), fetchSessions()]);
}

init();

(function () {
  "use strict";

  const demoApp = document.getElementById("demo-app");
  const recordDialog = document.getElementById("record-dialog");
  const deleteDialog = document.getElementById("delete-confirm-dialog");
  const recordForm = document.getElementById("record-form");
  const recordFields = document.getElementById("record-fields");
  const toast = document.querySelector(".demo-toast");
  const collectionByType = {
    patient: "patients",
    doctor: "doctors",
    appointment: "appointments",
    bill: "bills",
    prescription: "prescriptions"
  };
  const typeLabels = {
    patient: "Patient",
    doctor: "Doctor",
    appointment: "Appointment",
    bill: "Billing record",
    prescription: "Prescription"
  };
  let toastTimer;
  let recordType = "";
  let editingRecordId = null;
  let pendingDelete = null;
  let nextPatientId;
  let nextDoctorId;
  let nextAppointmentId;
  let nextBillId;
  let nextPrescriptionId;
  let state;
  let currentRole = "admin";

  function localDate(offsetDays) {
    const date = new Date();
    date.setDate(date.getDate() + (offsetDays || 0));
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function makeInitialState() {
    nextPatientId = 3;
    nextDoctorId = 3;
    nextAppointmentId = 1004;
    nextBillId = 2003;
    nextPrescriptionId = 3002;

    return {
      patients: [
        {
          id: "PAT-1001",
          name: "Demo Patient One",
          dob: "1991-05-04",
          gender: "Prefer not to say",
          bloodGroup: "Unknown",
          address: "Demo Street 1",
          email: "patient.one@example.test",
          contact: "000-000-0001",
          registrationDate: localDate(-5)
        },
        {
          id: "PAT-1002",
          name: "Demo Patient Two",
          dob: "1998-09-12",
          gender: "Prefer not to say",
          bloodGroup: "Unknown",
          address: "Demo Street 2",
          email: "patient.two@example.test",
          contact: "000-000-0002",
          registrationDate: localDate(-2)
        }
      ],
      doctors: [
        {
          id: "DOC-001",
          name: "Dr. Demo One",
          specialization: "General Medicine",
          experience: 12,
          consultationFee: 1200,
          available: true,
          age: 42,
          visa: "Not specified"
        },
        {
          id: "DOC-002",
          name: "Dr. Demo Two",
          specialization: "Pediatrics",
          experience: 8,
          consultationFee: 900,
          available: true,
          age: 38,
          visa: "Not specified"
        }
      ],
      appointments: [
        {
          id: "APT-1003",
          patientId: "PAT-1001",
          doctorId: "DOC-001",
          name: "APT-1003",
          date: localDate(0),
          time: "09:30",
          status: "Completed",
          reason: "Routine check-up",
          consultationFee: 1200
        },
        {
          id: "APT-1002",
          patientId: "PAT-1002",
          doctorId: "DOC-002",
          name: "APT-1002",
          date: localDate(0),
          time: "11:00",
          status: "Scheduled",
          reason: "General consultation",
          consultationFee: 900
        },
        {
          id: "APT-1001",
          patientId: "PAT-1002",
          doctorId: "DOC-001",
          name: "APT-1001",
          date: localDate(-1),
          time: "14:00",
          status: "Completed",
          reason: "Follow-up",
          consultationFee: 900
        }
      ],
      bills: [
        {
          id: "BILL-2002",
          name: "BILL-2002",
          appointmentId: "APT-1003",
          consultationFee: 1200,
          medicineCharges: 100,
          otherCharges: 0,
          paymentDate: "",
          paymentStatus: "Pending"
        },
        {
          id: "BILL-2001",
          name: "BILL-2001",
          appointmentId: "APT-1001",
          consultationFee: 900,
          medicineCharges: 0,
          otherCharges: 100,
          paymentDate: localDate(-1),
          paymentStatus: "Paid"
        }
      ],
      prescriptions: [
        {
          id: "RX-3001",
          appointmentId: "APT-1003",
          medicineName: "Training sample only",
          dosage: "Demo dosage",
          duration: "Demo duration",
          instructions: "Placeholder only — not for medical use.",
          date: localDate(0)
        }
      ],
      recycleBin: []
    };
  }

  function findById(collection, id) {
    return state[collection].find(function (record) {
      return record.id === id;
    });
  }

  function getAppointmentPatient(appointment) {
    return appointment ? findById("patients", appointment.patientId) : null;
  }

  function getAppointmentDoctor(appointment) {
    return appointment ? findById("doctors", appointment.doctorId) : null;
  }

  function patientName(id) {
    const patient = findById("patients", id);
    return patient ? patient.name : "Patient record unavailable";
  }

  function doctorName(id) {
    const doctor = findById("doctors", id);
    return doctor ? doctor.name : "Doctor record unavailable";
  }

  function patientAge(dob) {
    if (!dob) {
      return "—";
    }

    const parts = dob.split("-").map(Number);
    const today = new Date();
    let age = today.getFullYear() - parts[0];
    if (today.getMonth() + 1 < parts[1] ||
        (today.getMonth() + 1 === parts[1] && today.getDate() < parts[2])) {
      age -= 1;
    }
    return age >= 0 ? age : "—";
  }

  function billTotal(bill) {
    return Number(bill.consultationFee || 0) +
      Number(bill.medicineCharges || 0) +
      Number(bill.otherCharges || 0);
  }

  function formatDate(value) {
    if (!value) {
      return "—";
    }
    const parts = value.split("-").map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function formatAmount(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(Number(amount) || 0);
  }

  function appendCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value == null ? "" : String(value);
    row.appendChild(cell);
    return cell;
  }

  function appendStatus(cell, status) {
    const badge = document.createElement("span");
    const className = status.toLowerCase().replace(/\s+/g, "-");
    badge.className = "demo-status demo-status--" + className;
    badge.textContent = status;
    cell.appendChild(badge);
  }

  function appendAction(cell, label, action, type, id) {
    const button = document.createElement("button");
    button.className = "demo-row-action";
    button.type = "button";
    button.textContent = label;
    button.dataset.action = action;
    button.dataset.recordType = type;
    button.dataset.recordId = id;
    cell.appendChild(button);
  }

  function appendRecordActions(cell, type, record, staffCanEdit) {
    if (currentRole === "admin" || staffCanEdit) {
      appendAction(cell, "Edit", "edit-record", type, record.id);
    }
    if (currentRole === "admin") {
      appendAction(cell, "Delete", "delete-record", type, record.id);
    }
  }

  function appendEmptyRow(body, columnCount, message) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.className = "demo-empty-cell";
    cell.colSpan = columnCount;
    cell.textContent = message;
    row.appendChild(cell);
    body.appendChild(row);
  }

  function fillTable(bodyId, records, columnCount, renderRow, emptyMessage) {
    const body = document.getElementById(bodyId);
    body.replaceChildren();
    if (records.length === 0) {
      appendEmptyRow(body, columnCount, emptyMessage);
      return;
    }

    records.forEach(function (record) {
      const row = document.createElement("tr");
      renderRow(row, record);
      body.appendChild(row);
    });
  }

  function renderPatients() {
    fillTable("patient-rows", state.patients, 11, function (row, patient) {
      appendCell(row, patient.name);
      appendCell(row, patientAge(patient.dob));
      appendCell(row, formatDate(patient.dob));
      appendCell(row, patient.gender);
      appendCell(row, patient.bloodGroup);
      appendCell(row, patient.address);
      appendCell(row, patient.email);
      appendCell(row, patient.contact);
      appendCell(row, formatDate(patient.registrationDate));
      appendCell(row, patient.id);
      const actions = appendCell(row, "");
      appendRecordActions(actions, "patient", patient, true);
    }, "No demo patients yet. Create a fictional patient to begin.");
  }

  function renderDoctors() {
    fillTable("doctor-rows", state.doctors, 9, function (row, doctor) {
      appendCell(row, doctor.name);
      appendCell(row, doctor.specialization);
      appendCell(row, doctor.experience + " years");
      appendCell(row, formatAmount(doctor.consultationFee));
      appendCell(row, doctor.age);
      appendCell(row, doctor.visa);
      const availability = appendCell(row, "");
      appendStatus(availability, doctor.available ? "Available" : "Not Available");
      appendCell(row, doctor.id);
      const actions = appendCell(row, "");
      appendRecordActions(actions, "doctor", doctor, false);
    }, "No demo doctors yet.");
  }

  function renderAppointments() {
    fillTable("appointment-rows", state.appointments, 9, function (row, appointment) {
      appendCell(row, appointment.name || appointment.id);
      appendCell(row, patientName(appointment.patientId));
      appendCell(row, doctorName(appointment.doctorId));
      appendCell(row, formatDate(appointment.date));
      appendCell(row, appointment.time);
      const status = appendCell(row, "");
      appendStatus(status, appointment.status);
      appendCell(row, appointment.reason);
      appendCell(row, formatAmount(appointment.consultationFee));
      const actions = appendCell(row, "");
      appendRecordActions(actions, "appointment", appointment, true);
      if (appointment.status === "Scheduled") {
        appendAction(actions, "Complete visit", "complete-appointment", "appointment", appointment.id);
      }
    }, "No appointments yet. Book a demo appointment to begin.");
  }

  function renderBills() {
    fillTable("billing-rows", state.bills, 9, function (row, bill) {
      const appointment = findById("appointments", bill.appointmentId);
      appendCell(row, bill.name || bill.id);
      appendCell(row, appointment ? appointment.name || appointment.id : "Appointment unavailable");
      appendCell(row, formatAmount(bill.consultationFee));
      appendCell(row, formatAmount(bill.medicineCharges));
      appendCell(row, formatAmount(bill.otherCharges));
      appendCell(row, formatDate(bill.paymentDate));
      const status = appendCell(row, "");
      appendStatus(status, bill.paymentStatus);
      appendCell(row, formatAmount(billTotal(bill)));
      const actions = appendCell(row, "");
      if (currentRole === "admin") {
        appendRecordActions(actions, "bill", bill, false);
      } else if (bill.paymentStatus === "Pending") {
        appendAction(actions, "Mark Paid", "pay-bill", "bill", bill.id);
      }
    }, "No demo bills yet. Complete an appointment to generate one.");
  }

  function renderPrescriptions() {
    fillTable("prescription-rows", state.prescriptions, 9, function (row, prescription) {
      const appointment = findById("appointments", prescription.appointmentId);
      appendCell(row, appointment ? appointment.name || appointment.id : "Appointment unavailable");
      appendCell(row, appointment ? patientName(appointment.patientId) : "Appointment unavailable");
      appendCell(row, appointment ? doctorName(appointment.doctorId) : "Appointment unavailable");
      appendCell(row, prescription.medicineName);
      appendCell(row, prescription.dosage);
      appendCell(row, prescription.duration);
      appendCell(row, prescription.instructions);
      appendCell(row, formatDate(prescription.date));
      const actions = appendCell(row, "");
      appendRecordActions(actions, "prescription", prescription, false);
    }, "No demo prescriptions yet.");
  }

  function renderDashboardAppointments() {
    fillTable("dashboard-appointments", state.appointments.slice(0, 4), 5, function (row, appointment) {
      appendCell(row, appointment.name || appointment.id);
      appendCell(row, patientName(appointment.patientId));
      appendCell(row, doctorName(appointment.doctorId));
      appendCell(row, formatDate(appointment.date));
      const status = appendCell(row, "");
      appendStatus(status, appointment.status);
    }, "No demo appointments yet.");
  }

  function renderDashboardBills() {
    fillTable("dashboard-bills", state.bills.slice(0, 4), 4, function (row, bill) {
      const appointment = findById("appointments", bill.appointmentId);
      appendCell(row, bill.name || bill.id);
      appendCell(row, appointment ? appointment.name || appointment.id : "Appointment unavailable");
      appendCell(row, formatAmount(billTotal(bill)));
      const status = appendCell(row, "");
      appendStatus(status, bill.paymentStatus);
    }, "No demo bills yet.");
  }

  function renderDashboardPrescriptions() {
    fillTable("dashboard-prescriptions", state.prescriptions.slice(0, 4), 3, function (row, prescription) {
      const appointment = findById("appointments", prescription.appointmentId);
      appendCell(row, appointment ? patientName(appointment.patientId) : "Appointment unavailable");
      appendCell(row, prescription.medicineName);
      appendCell(row, formatDate(prescription.date));
    }, "No demo prescriptions yet.");
  }

  function recordDisplayName(entry) {
    const record = entry.record;
    if (entry.type === "patient" || entry.type === "doctor") {
      return record.name;
    }
    if (entry.type === "appointment") {
      return (record.name || record.id) + " — " + patientName(record.patientId);
    }
    if (entry.type === "bill") {
      return record.name || record.id;
    }
    return record.medicineName + " (" + record.id + ")";
  }

  function renderRecycleBin() {
    fillTable("recycle-rows", state.recycleBin, 4, function (row, entry) {
      appendCell(row, typeLabels[entry.type]);
      appendCell(row, recordDisplayName(entry));
      appendCell(row, formatDate(entry.deletedAt));
      const action = appendCell(row, "");
      appendAction(action, "Restore", "restore-record", entry.type, entry.id);
    }, "Recycle Bin is empty.");
  }

  function renderDashboardMetrics() {
    const setMetric = function (name, value) {
      document.querySelector('[data-metric="' + name + '"]').textContent = String(value);
    };
    const today = localDate(0);
    setMetric("patients", state.patients.length);
    setMetric("doctors", state.doctors.length);
    setMetric("today", state.appointments.filter(function (appointment) {
      return appointment.date === today;
    }).length);
    setMetric("appointments", state.appointments.length);
    setMetric("pendingAppointments", state.appointments.filter(function (appointment) {
      return appointment.status === "Scheduled";
    }).length);
    setMetric("completedAppointments", state.appointments.filter(function (appointment) {
      return appointment.status === "Completed";
    }).length);
    setMetric("pending", state.bills.filter(function (bill) {
      return bill.paymentStatus === "Pending";
    }).length);
    setMetric("paid", state.bills.filter(function (bill) {
      return bill.paymentStatus === "Paid";
    }).length);
    const revenue = state.bills.reduce(function (total, bill) {
      return total + (bill.paymentStatus === "Paid" ? billTotal(bill) : 0);
    }, 0);
    setMetric("revenue", formatAmount(revenue));
  }

  function render() {
    renderDashboardMetrics();
    renderPatients();
    renderDoctors();
    renderAppointments();
    renderBills();
    renderPrescriptions();
    renderDashboardAppointments();
    renderDashboardBills();
    renderDashboardPrescriptions();
    renderRecycleBin();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 4000);
  }

  function isAdminOnlyTab(tabName) {
    return tabName === "admin" || tabName === "recycle" || tabName === "prescriptions";
  }

  function switchTab(tabName, focusTab) {
    if (currentRole === "staff" && isAdminOnlyTab(tabName)) {
      showToast("This section is not available in the Staff preview.");
      return;
    }

    document.querySelectorAll("[data-tab]").forEach(function (tab) {
      const selected = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) {
        tab.focus();
      }
    });

    document.querySelectorAll("[data-panel]").forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== tabName;
    });
  }

  function applyRole(role) {
    currentRole = role;
    document.querySelectorAll("[data-role]").forEach(function (button) {
      const selected = button.dataset.role === role;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll("[data-admin-only]").forEach(function (element) {
      element.hidden = role !== "admin";
    });

    document.getElementById("demo-role-summary").textContent = role === "admin"
      ? "Admin preview: full object controls, configuration, dashboard reports and Recycle Bin."
      : "Staff preview: create/edit patients and appointments, read doctors and bills, and mark pending bills paid.";

    const activeTab = document.querySelector('[data-tab][aria-selected="true"]');
    if (role === "staff" && activeTab && isAdminOnlyTab(activeTab.dataset.tab)) {
      switchTab("dashboard", false);
    }
  }

  function fieldElement(spec) {
    const wrapper = document.createElement("div");
    wrapper.className = "demo-field";
    const label = document.createElement("label");
    const id = "demo-field-" + spec.name;
    label.htmlFor = id;
    label.textContent = spec.label;

    let control;
    if (spec.type === "select") {
      control = document.createElement("select");
      spec.options.forEach(function (optionData) {
        const option = document.createElement("option");
        option.value = optionData.value;
        option.textContent = optionData.label;
        control.appendChild(option);
      });
    } else if (spec.type === "textarea") {
      control = document.createElement("textarea");
      control.placeholder = spec.placeholder || "";
      control.maxLength = spec.maxLength || 240;
    } else {
      control = document.createElement("input");
      control.type = spec.type || "text";
      if (spec.min != null) {
        control.min = String(spec.min);
      }
      if (spec.max != null) {
        control.max = String(spec.max);
      }
      if (spec.step != null) {
        control.step = String(spec.step);
      }
      if (spec.placeholder) {
        control.placeholder = spec.placeholder;
      }
    }

    control.id = id;
    control.name = spec.name;
    control.required = spec.type === "checkbox" ? spec.required === true : spec.required !== false;
    if (spec.type === "checkbox") {
      control.checked = Boolean(spec.value);
    } else if (spec.value != null) {
      control.value = String(spec.value);
    }
    if (spec.type === "date" && spec.minDate) {
      control.min = spec.minDate;
    }
    if (spec.type === "date" && spec.maxDate) {
      control.max = spec.maxDate;
    }
    wrapper.appendChild(label);
    if (spec.apiName) {
      const apiName = document.createElement("small");
      apiName.className = "demo-api-name";
      apiName.textContent = spec.apiName;
      wrapper.appendChild(apiName);
    }
    wrapper.appendChild(control);
    return wrapper;
  }

  function selectOptions(records, labelFor, selectedId) {
    const options = [{ value: "", label: "Choose one..." }];
    records.forEach(function (record) {
      options.push({ value: record.id, label: labelFor(record) });
    });
    if (selectedId && !records.some(function (record) { return record.id === selectedId; })) {
      options.push({ value: selectedId, label: "Linked record in Recycle Bin" });
    }
    return options;
  }

  function patientFields(record) {
    return [
      { name: "name", label: "Patient name", apiName: "Name", value: record && record.name, placeholder: "Use a fictional demo name" },
      {
        name: "dob",
        label: "Date of birth",
        apiName: "DOB__c",
        type: "date",
        value: record && record.dob,
        maxDate: localDate(0)
      },
      {
        name: "gender",
        label: "Gender",
        apiName: "Gender__c",
        type: "select",
        value: record && record.gender,
        options: [
          { value: "", label: "Choose one..." },
          { value: "Female", label: "Female" },
          { value: "Male", label: "Male" },
          { value: "Other", label: "Other" },
          { value: "Prefer not to say", label: "Prefer not to say" }
        ]
      },
      {
        name: "bloodGroup",
        label: "Blood group",
        apiName: "Blood_Group__c",
        type: "select",
        value: record && record.bloodGroup,
        options: [
          { value: "", label: "Choose one..." },
          { value: "A+", label: "A+" }, { value: "A-", label: "A-" },
          { value: "B+", label: "B+" }, { value: "B-", label: "B-" },
          { value: "AB+", label: "AB+" }, { value: "AB-", label: "AB-" },
          { value: "O+", label: "O+" }, { value: "O-", label: "O-" },
          { value: "Unknown", label: "Unknown" }
        ]
      },
      { name: "address", label: "Address", apiName: "Address__c", value: record && record.address, placeholder: "Fictional demo address" },
      { name: "email", label: "Email", apiName: "Email__c", type: "email", value: record && record.email, placeholder: "patient@example.test" },
      { name: "contact", label: "Phone number", apiName: "Phone_Number__c", type: "tel", value: record && record.contact, placeholder: "Use a dummy number, e.g. 000-000-0000" },
      { name: "registrationDate", label: "Registration date", apiName: "Registration_Date__c", type: "date", value: record && record.registrationDate || localDate(0), maxDate: localDate(0) }
    ];
  }

  function doctorFields(record) {
    return [
      { name: "name", label: "Doctor name", apiName: "Name", value: record && record.name, placeholder: "e.g. Dr. Demo Three" },
      { name: "specialization", label: "Specialization", apiName: "Specialization__c", value: record && record.specialization, placeholder: "e.g. General Medicine" },
      { name: "experience", label: "Experience (years)", apiName: "Experience__c", type: "number", min: 0, max: 80, value: record && record.experience },
      { name: "consultationFee", label: "Consultation fee (INR)", apiName: "Consultation_Fee__c", type: "number", min: 0, step: 0.01, value: record && record.consultationFee },
      { name: "age", label: "Age", apiName: "Age__c", type: "number", min: 18, max: 120, value: record && record.age },
      { name: "visa", label: "VISA value", apiName: "VISA__c", value: record && record.visa, placeholder: "Enter the demo field value" },
      { name: "available", label: "Available for appointments", apiName: "Available__c", type: "checkbox", value: record ? record.available : true }
    ];
  }

  function appointmentFields(record) {
    const doctors = state.doctors.filter(function (doctor) {
      return doctor.available || (record && doctor.id === record.doctorId);
    });
    const selectedDoctorId = record && record.doctorId ||
      (doctors[0] && doctors[0].id);
    const selectedDoctor = findById("doctors", selectedDoctorId);
    const minDate = record && record.date < localDate(0) ? record.date : localDate(0);
    return [
      { name: "name", label: "Appointment name", apiName: "Name", value: record && record.name || record && record.id || "APT-" + nextAppointmentId },
      {
        name: "patientId",
        label: "Patient",
        apiName: "Patient__c",
        type: "select",
        value: record && record.patientId,
        options: selectOptions(state.patients, function (patient) { return patient.name; }, record && record.patientId)
      },
      {
        name: "doctorId",
        label: "Available doctor",
        apiName: "Doctor__c",
        type: "select",
        value: record && record.doctorId,
        options: selectOptions(doctors, function (doctor) {
          return doctor.name + " — " + doctor.specialization;
        }, record && record.doctorId)
      },
      { name: "date", label: "Appointment date", apiName: "Appointment_Date__c", type: "date", value: record && record.date || localDate(1), minDate: minDate },
      { name: "time", label: "Appointment time", apiName: "Appointment_Time__c", type: "time", value: record && record.time || "10:00" },
      {
        name: "status",
        label: "Status",
        apiName: "Status__c",
        type: "select",
        value: record && record.status || "Scheduled",
        options: [
          { value: "Scheduled", label: "Scheduled" },
          { value: "Completed", label: "Completed" },
          { value: "Cancelled", label: "Cancelled" }
        ]
      },
      { name: "reason", label: "Reason", apiName: "Reason__c", value: record && record.reason, placeholder: "Fictional demo appointment reason" },
      { name: "consultationFee", label: "Consultation fee (INR)", apiName: "Consultation_Fee__c", type: "number", min: 0, step: 0.01, value: record ? record.consultationFee : selectedDoctor && selectedDoctor.consultationFee }
    ];
  }

  function billFields(record) {
    const eligibleAppointments = state.appointments.filter(function (appointment) {
      const alreadyBilled = state.bills.some(function (bill) {
        return bill.appointmentId === appointment.id && (!record || bill.id !== record.id);
      });
      return appointment.status === "Completed" && (!alreadyBilled || (record && record.appointmentId === appointment.id));
    });
    const selectedAppointmentId = record && record.appointmentId ||
      (eligibleAppointments[0] && eligibleAppointments[0].id);
    const selectedAppointment = findById("appointments", selectedAppointmentId);
    const selectedDoctor = getAppointmentDoctor(selectedAppointment);
    const consultationFee = record
      ? record.consultationFee
      : selectedAppointment && selectedAppointment.consultationFee != null
        ? selectedAppointment.consultationFee
        : selectedDoctor && selectedDoctor.consultationFee;

    return [
      { name: "name", label: "Billing record name", apiName: "Name", value: record && record.name || record && record.id || "BILL-" + nextBillId },
      {
        name: "appointmentId",
        label: "Completed appointment",
        apiName: "Appointment__c",
        type: "select",
        value: selectedAppointmentId,
        options: selectOptions(eligibleAppointments, function (appointment) {
          return (appointment.name || appointment.id) + " — " + patientName(appointment.patientId);
        }, record && record.appointmentId)
      },
      { name: "consultationFee", label: "Consultation fee (INR)", apiName: "Consultation_Fee__c", type: "number", min: 0, step: 0.01, value: consultationFee },
      { name: "medicineCharges", label: "Medicine charges (INR)", apiName: "Medicine_Charges__c", type: "number", min: 0, step: 0.01, value: record ? record.medicineCharges : 0 },
      { name: "otherCharges", label: "Other charges (INR)", apiName: "Other_Charges__c", type: "number", min: 0, step: 0.01, value: record ? record.otherCharges : 0 },
      { name: "paymentDate", label: "Payment date", apiName: "Payment_Date__c", type: "date", required: false, value: record && record.paymentDate || "" },
      {
        name: "paymentStatus",
        label: "Payment status",
        apiName: "Payment_Status__c",
        type: "select",
        value: record && record.paymentStatus || "Pending",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "Paid", label: "Paid" }
        ]
      }
    ];
  }

  function prescriptionFields(record) {
    return [
      {
        name: "appointmentId",
        label: "Appointment",
        apiName: "Appointments__c",
        type: "select",
        value: record && record.appointmentId,
        options: selectOptions(state.appointments, function (appointment) {
          return (appointment.name || appointment.id) + " — " + patientName(appointment.patientId);
        }, record && record.appointmentId)
      },
      { name: "date", label: "Prescription date", apiName: "Prescription_Date__c", type: "date", value: record && record.date || localDate(0) },
      { name: "medicineName", label: "Medicine name (training placeholder)", apiName: "Medicine_Name__c", value: record && record.medicineName, placeholder: "Demo medicine only" },
      { name: "dosage", label: "Dosage", apiName: "Dosage__c", value: record && record.dosage, placeholder: "Demo dosage only" },
      { name: "duration", label: "Duration", apiName: "Duration__c", value: record && record.duration, placeholder: "Demo duration only" },
      { name: "instructions", label: "Instructions", apiName: "Instructions__c", type: "textarea", value: record && record.instructions, placeholder: "Training placeholder only — not for medical use.", maxLength: 240 }
    ];
  }

  function formSchema(type, record) {
    const schemas = {
      patient: { title: record ? "Edit patient" : "Register demo patient", fields: patientFields(record) },
      doctor: { title: record ? "Edit doctor" : "Add demo doctor", fields: doctorFields(record) },
      appointment: { title: record ? "Edit appointment" : "Book demo appointment", fields: appointmentFields(record) },
      bill: { title: record ? "Edit billing record" : "Create billing record", fields: billFields(record) },
      prescription: { title: record ? "Edit prescription" : "Create demo prescription", fields: prescriptionFields(record) }
    };
    return schemas[type];
  }

  function canCreate(type) {
    if (currentRole === "admin") {
      return true;
    }
    return type === "patient" || type === "appointment";
  }

  function canEdit(type) {
    if (currentRole === "admin") {
      return true;
    }
    return type === "patient" || type === "appointment";
  }

  function openRecordDialog(type, recordId) {
    if (recordId && !canEdit(type)) {
      showToast("Your Staff preview cannot edit this record type.");
      return;
    }
    if (!recordId && !canCreate(type)) {
      showToast("This record can only be created in the Admin preview.");
      return;
    }

    const record = recordId ? findById(collectionByType[type], recordId) : null;
    if (recordId && !record) {
      showToast("That record is no longer available.");
      return;
    }
    if (type === "appointment" && state.patients.length === 0) {
      showToast("Create a fictional patient record first.");
      return;
    }
    if (type === "appointment" && !state.doctors.some(function (doctor) {
      return doctor.available || (record && doctor.id === record.doctorId);
    })) {
      showToast("Add or mark a demo doctor as available first.");
      return;
    }
    if (type === "bill" && !record && !state.appointments.some(function (appointment) {
      return appointment.status === "Completed" && !state.bills.some(function (bill) {
        return bill.appointmentId === appointment.id;
      });
    })) {
      showToast("No completed appointment without a bill is available.");
      return;
    }
    if (type === "prescription" && state.appointments.length === 0) {
      showToast("Create an appointment first.");
      return;
    }

    editingRecordId = recordId || null;
    recordType = type;
    const schema = formSchema(type, record);
    document.getElementById("dialog-title").textContent = schema.title;
    document.getElementById("form-description").textContent =
      "Use fictional training data only. This record exists only in this browser demo.";
    document.getElementById("save-record-button").textContent = record ? "Save changes" : "Save demo record";
    document.getElementById("bill-total-preview").hidden = type !== "bill";
    recordFields.replaceChildren();
    schema.fields.forEach(function (spec) {
      recordFields.appendChild(fieldElement(spec));
    });
    updateBillPreview();
    recordDialog.showModal();
  }

  function updateBillPreview() {
    if (recordType !== "bill") {
      return;
    }
    const amount = function (name) {
      const field = recordFields.querySelector('[name="' + name + '"]');
      return field ? Number(field.value) || 0 : 0;
    };
    const total = amount("consultationFee") + amount("medicineCharges") + amount("otherCharges");
    document.getElementById("bill-total-value").textContent = formatAmount(total);
  }

  function nextId(prefix, counterName, padding) {
    const value = window[counterName];
    window[counterName] = value + 1;
    return prefix + String(value).padStart(padding || 0, "0");
  }

  function allocateId(type) {
    if (type === "patient") {
      return "PAT-" + String(1000 + nextPatientId++);
    }
    if (type === "doctor") {
      return "DOC-" + String(nextDoctorId++).padStart(3, "0");
    }
    if (type === "appointment") {
      return "APT-" + String(nextAppointmentId++);
    }
    if (type === "bill") {
      return "BILL-" + String(nextBillId++);
    }
    return "RX-" + String(nextPrescriptionId++);
  }

  function createBillForAppointment(appointment) {
    if (state.bills.some(function (bill) { return bill.appointmentId === appointment.id; })) {
      return false;
    }
    const doctor = getAppointmentDoctor(appointment);
    const billId = allocateId("bill");
    state.bills.unshift({
      id: billId,
      name: billId,
      appointmentId: appointment.id,
      consultationFee: appointment.consultationFee == null
        ? (doctor ? Number(doctor.consultationFee) : 0)
        : Number(appointment.consultationFee),
      medicineCharges: 0,
      otherCharges: 0,
      paymentDate: "",
      paymentStatus: "Pending"
    });
    return true;
  }

  function formValues(formData) {
    const values = {};
    formData.forEach(function (value, key) {
      values[key] = typeof value === "string" ? value.trim() : value;
    });
    return values;
  }

  function valuesToRecord(type, values, existing) {
    const record = existing || { id: allocateId(type) };
    if (type === "patient") {
      Object.assign(record, {
        name: values.name,
        dob: values.dob,
        gender: values.gender,
        bloodGroup: values.bloodGroup,
        address: values.address,
        email: values.email,
        contact: values.contact,
        registrationDate: values.registrationDate
      });
    } else if (type === "doctor") {
      Object.assign(record, {
        name: values.name,
        specialization: values.specialization,
        experience: Number(values.experience),
        consultationFee: Number(values.consultationFee),
        age: Number(values.age),
        visa: values.visa,
        available: Boolean(values.available)
      });
    } else if (type === "appointment") {
      Object.assign(record, {
        name: values.name,
        patientId: values.patientId,
        doctorId: values.doctorId,
        date: values.date,
        time: values.time,
        status: values.status,
        reason: values.reason,
        consultationFee: Number(values.consultationFee)
      });
    } else if (type === "bill") {
      Object.assign(record, {
        name: values.name,
        appointmentId: values.appointmentId,
        consultationFee: Number(values.consultationFee),
        medicineCharges: Number(values.medicineCharges),
        otherCharges: Number(values.otherCharges),
        paymentDate: values.paymentDate || (values.paymentStatus === "Paid" ? localDate(0) : ""),
        paymentStatus: values.paymentStatus
      });
    } else {
      Object.assign(record, {
        appointmentId: values.appointmentId,
        date: values.date,
        medicineName: values.medicineName,
        dosage: values.dosage,
        duration: values.duration,
        instructions: values.instructions
      });
    }
    return record;
  }

  function validateAppointmentDate(values, existing) {
    if (values.date < localDate(0) && (!existing || values.date !== existing.date)) {
      const dateField = recordFields.querySelector('[name="date"]');
      dateField.setCustomValidity("Past appointment dates are not allowed.");
      dateField.reportValidity();
      dateField.addEventListener("input", function clearDateError() {
        dateField.setCustomValidity("");
        dateField.removeEventListener("input", clearDateError);
      }, { once: true });
      return false;
    }
    return true;
  }

  function saveRecord(formData) {
    const values = formValues(formData);
    const collection = collectionByType[recordType];
    const existing = editingRecordId ? findById(collection, editingRecordId) : null;
    if (recordType === "appointment" && !validateAppointmentDate(values, existing)) {
      return;
    }
    if (recordType === "bill") {
      const duplicate = state.bills.some(function (bill) {
        return bill.appointmentId === values.appointmentId && bill.id !== editingRecordId;
      });
      if (duplicate) {
        showToast("This appointment already has a billing record.");
        return;
      }
    }

    const previousStatus = existing && existing.status;
    const record = valuesToRecord(recordType, values, existing);
    if (!existing) {
      state[collection].unshift(record);
    }

    if (recordType === "appointment" && record.status === "Completed" && previousStatus !== "Completed") {
      createBillForAppointment(record);
    }

    const savedType = recordType;
    recordDialog.close();
    render();
    if (savedType === "appointment" && !existing && record.status === "Scheduled") {
      showToast("Appointment saved. A demo confirmation flow was triggered.");
    } else {
      showToast(typeLabels[savedType] + (existing ? " updated." : " created.") + " Demo changes are temporary.");
    }
  }

  function completeAppointment(appointmentId) {
    if (currentRole !== "admin" && currentRole !== "staff") {
      showToast("This action is not available.");
      return;
    }
    const appointment = findById("appointments", appointmentId);
    if (!appointment || appointment.status !== "Scheduled") {
      showToast("That appointment is no longer scheduled.");
      return;
    }

    appointment.status = "Completed";
    const billCreated = createBillForAppointment(appointment);
    render();
    showToast(billCreated
      ? "Visit completed. A sample bill was generated automatically."
      : "Visit completed. Its billing record already exists.");
  }

  function recordPayment(billId) {
    if (currentRole !== "staff") {
      showToast("Use Edit in the Admin preview to change payment status.");
      return;
    }
    const bill = findById("bills", billId);
    if (!bill || bill.paymentStatus !== "Pending") {
      showToast("Only a pending demo bill can be marked paid.");
      return;
    }

    bill.paymentStatus = "Paid";
    bill.paymentDate = localDate(0);
    render();
    showToast("Demo payment recorded. No real payment was taken.");
  }

  function displayRecordName(type, record) {
    if (type === "patient" || type === "doctor") {
      return record.name;
    }
    if (type === "appointment") {
      return record.name || record.id;
    }
    if (type === "bill") {
      return record.name || record.id;
    }
    return record.medicineName;
  }

  function deleteBlockMessage(type, record) {
    if (type === "patient" && state.appointments.some(function (item) { return item.patientId === record.id; })) {
      return "This patient has appointments. Remove linked appointments first.";
    }
    if (type === "doctor" && state.appointments.some(function (item) { return item.doctorId === record.id; })) {
      return "This doctor has appointments. Remove linked appointments first.";
    }
    if (type === "appointment" && (
      state.bills.some(function (item) { return item.appointmentId === record.id; }) ||
      state.prescriptions.some(function (item) { return item.appointmentId === record.id; })
    )) {
      return "This appointment has linked bills or prescriptions. Remove those records first.";
    }
    return "";
  }

  function requestDelete(type, id) {
    if (currentRole !== "admin") {
      showToast("Delete access is restricted to Admin.");
      return;
    }
    const record = findById(collectionByType[type], id);
    if (!record) {
      showToast("That record is no longer available.");
      return;
    }
    const blocked = deleteBlockMessage(type, record);
    if (blocked) {
      showToast(blocked);
      return;
    }

    pendingDelete = { type: type, id: id };
    document.getElementById("delete-dialog-message").textContent =
      "Move " + typeLabels[type].toLowerCase() + " “" + displayRecordName(type, record) +
      "” to the Recycle Bin? Admin can restore it later.";
    deleteDialog.showModal();
  }

  function confirmDelete() {
    if (currentRole !== "admin" || !pendingDelete) {
      deleteDialog.close();
      return;
    }
    const entry = pendingDelete;
    const collection = collectionByType[entry.type];
    const record = findById(collection, entry.id);
    if (!record) {
      deleteDialog.close();
      pendingDelete = null;
      showToast("That record is no longer available.");
      return;
    }

    const blocked = deleteBlockMessage(entry.type, record);
    if (blocked) {
      deleteDialog.close();
      pendingDelete = null;
      showToast(blocked);
      return;
    }

    state[collection] = state[collection].filter(function (item) {
      return item.id !== record.id;
    });
    state.recycleBin.unshift({
      id: record.id,
      type: entry.type,
      record: record,
      deletedAt: localDate(0)
    });
    deleteDialog.close();
    pendingDelete = null;
    render();
    showToast(typeLabels[entry.type] + " moved to the Admin Recycle Bin.");
  }

  function restoreRecord(type, id) {
    if (currentRole !== "admin") {
      showToast("Only Admin can restore deleted records.");
      return;
    }
    const entry = state.recycleBin.find(function (item) {
      return item.id === id && item.type === type;
    });
    if (!entry) {
      showToast("That Recycle Bin record is no longer available.");
      return;
    }

    const record = entry.record;
    if (type === "appointment" && (
      !findById("patients", record.patientId) || !findById("doctors", record.doctorId)
    )) {
      showToast("Restore the linked patient and doctor before restoring this appointment.");
      return;
    }
    if ((type === "bill" || type === "prescription") && !findById("appointments", record.appointmentId)) {
      showToast("Restore the linked appointment before restoring this record.");
      return;
    }

    state[collectionByType[type]].unshift(record);
    state.recycleBin = state.recycleBin.filter(function (item) {
      return !(item.id === id && item.type === type);
    });
    render();
    showToast(typeLabels[type] + " restored from Recycle Bin.");
  }

  demoApp.addEventListener("click", function (event) {
    const roleButton = event.target.closest("[data-role]");
    if (roleButton) {
      applyRole(roleButton.dataset.role);
      render();
      return;
    }

    const tab = event.target.closest("[data-tab]");
    if (tab) {
      switchTab(tab.dataset.tab, false);
      return;
    }

    const tabLink = event.target.closest("[data-tab-link]");
    if (tabLink) {
      switchTab(tabLink.dataset.tabLink, false);
      const targetTab = document.querySelector('[data-tab="' + tabLink.dataset.tabLink + '"]');
      if (targetTab && !targetTab.hidden) {
        targetTab.focus();
      }
      return;
    }

    const createButton = event.target.closest("[data-create]");
    if (createButton) {
      openRecordDialog(createButton.dataset.create);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) {
      return;
    }
    const type = actionButton.dataset.recordType;
    const id = actionButton.dataset.recordId;
    if (actionButton.dataset.action === "edit-record") {
      openRecordDialog(type, id);
    } else if (actionButton.dataset.action === "delete-record") {
      requestDelete(type, id);
    } else if (actionButton.dataset.action === "complete-appointment") {
      completeAppointment(id);
    } else if (actionButton.dataset.action === "pay-bill") {
      recordPayment(id);
    } else if (actionButton.dataset.action === "restore-record") {
      restoreRecord(type, id);
    }
  });

  document.querySelectorAll("[data-tab]").forEach(function (tab) {
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }
      const tabs = Array.from(document.querySelectorAll("[data-tab]")).filter(function (item) {
        return !item.hidden;
      });
      const currentIndex = tabs.indexOf(tab);
      if (currentIndex < 0) {
        return;
      }
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
      switchTab(tabs[nextIndex].dataset.tab, true);
    });
  });

  recordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!recordForm.reportValidity()) {
      return;
    }
    saveRecord(new FormData(recordForm));
  });

  recordFields.addEventListener("input", updateBillPreview);
  recordFields.addEventListener("change", function (event) {
    if (recordType === "bill" && event.target.name === "appointmentId" && !editingRecordId) {
      const appointment = findById("appointments", event.target.value);
      const doctor = getAppointmentDoctor(appointment);
      const fee = recordFields.querySelector('[name="consultationFee"]');
      if (fee && appointment) {
        fee.value = String(appointment.consultationFee != null
          ? appointment.consultationFee
          : doctor ? doctor.consultationFee : 0);
      }
      updateBillPreview();
    }
    if (recordType === "bill" && event.target.name === "paymentStatus" && event.target.value === "Paid") {
      const paymentDate = recordFields.querySelector('[name="paymentDate"]');
      if (paymentDate && !paymentDate.value) {
        paymentDate.value = localDate(0);
      }
    }
    if (recordType === "appointment" && event.target.name === "doctorId") {
      const doctor = findById("doctors", event.target.value);
      const fee = recordFields.querySelector('[name="consultationFee"]');
      if (doctor && fee) {
        fee.value = String(doctor.consultationFee);
      }
    }
  });

  document.querySelectorAll("[data-close-dialog]").forEach(function (button) {
    button.addEventListener("click", function () {
      recordDialog.close();
    });
  });

  recordDialog.addEventListener("click", function (event) {
    if (event.target === recordDialog) {
      recordDialog.close();
    }
  });

  document.querySelectorAll("[data-cancel-delete]").forEach(function (button) {
    button.addEventListener("click", function () {
      pendingDelete = null;
      deleteDialog.close();
    });
  });

  document.querySelector("[data-confirm-delete]").addEventListener("click", confirmDelete);

  deleteDialog.addEventListener("click", function (event) {
    if (event.target === deleteDialog) {
      pendingDelete = null;
      deleteDialog.close();
    }
  });

  document.querySelector("[data-reset-demo]").addEventListener("click", function () {
    state = makeInitialState();
    applyRole("admin");
    switchTab("dashboard", false);
    render();
    showToast("Demo reset to the original fictional sample records.");
  });

  state = makeInitialState();
  applyRole("admin");
  render();
})();

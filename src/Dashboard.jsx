import { useEffect, useState } from "react";

function Dashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [billing, setBilling] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [staff, setStaff] = useState([]);
  const [patientName, setPatientName] = useState("");
const [patientAge, setPatientAge] = useState("");
const [patientDisease, setPatientDisease] = useState("");
const [editingPatientId, setEditingPatientId] = useState(null);
const [editName, setEditName] = useState("");
const [editAge, setEditAge] = useState("");
const [editDisease, setEditDisease] = useState("");
const [doctorName, setDoctorName] = useState("");
const [doctorSpecialization, setDoctorSpecialization] = useState("");
const [doctorExperience, setDoctorExperience] = useState("");
const [doctorPhone, setDoctorPhone] = useState("");

const [editingDoctorId, setEditingDoctorId] = useState(null);
const [editDoctorName, setEditDoctorName] = useState("");
const [editDoctorSpecialization, setEditDoctorSpecialization] = useState("");
const [editDoctorExperience, setEditDoctorExperience] = useState("");
const [editDoctorPhone, setEditDoctorPhone] = useState("");
const [appointmentPatientName, setAppointmentPatientName] = useState("");
const [appointmentDoctorName, setAppointmentDoctorName] = useState("");
const [appointmentDate, setAppointmentDate] = useState("");
const [appointmentStatus, setAppointmentStatus] = useState("");

const [editingAppointmentId, setEditingAppointmentId] = useState(null);
const [editAppointmentPatientName, setEditAppointmentPatientName] = useState("");
const [editAppointmentDoctorName, setEditAppointmentDoctorName] = useState("");
const [editAppointmentDate, setEditAppointmentDate] = useState("");
const [editAppointmentStatus, setEditAppointmentStatus] = useState("");

const [billingPatientName, setBillingPatientName] = useState("");
const [billingAmount, setBillingAmount] = useState("");
const [billingPaymentStatus, setBillingPaymentStatus] = useState("");

const [editingBillingId, setEditingBillingId] = useState(null);
const [editBillingPatientName, setEditBillingPatientName] = useState("");
const [editBillingAmount, setEditBillingAmount] = useState("");
const [editBillingPaymentStatus, setEditBillingPaymentStatus] = useState("");
const [medicineName, setMedicineName] = useState("");
const [medicineStock, setMedicineStock] = useState("");
const [medicinePrice, setMedicinePrice] = useState("");

const [editingMedicineId, setEditingMedicineId] = useState(null);
const [editMedicineName, setEditMedicineName] = useState("");
const [editMedicineStock, setEditMedicineStock] = useState("");
const [editMedicinePrice, setEditMedicinePrice] = useState("");

const [departmentName, setDepartmentName] = useState("");

const [editingDepartmentId, setEditingDepartmentId] = useState(null);
const [editDepartmentName, setEditDepartmentName] = useState("");
  const [dashboardData, setDashboardData] = useState({
  patients: 0,
  doctors: 0,
  appointments: 0,
  billing: 0,
  medicines: 0,
  departments: 0,
  prescriptions: 0,
  rooms: 0,
  staff: 0,
});
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setDashboardData(data);
    })
    .catch((error) => {
      console.log("Dashboard Error:", error);
    });
}, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/patients", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setPatients(data);
    })
    .catch((error) => {
      console.log("Patients Error:", error);
    });
}, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/doctors", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setDoctors(data);
    })
    .catch((error) => {
      console.log("Doctors Error:", error);
    });
}, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/appointments", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setAppointments(data);
    })
    .catch((error) => {
      console.log("Appointments Error:", error);
    });
}, []);
  useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/billing", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setBilling(data);
    })
    .catch((error) => {
      console.log("Billing Error:", error);
    });
}, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/medicines", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setMedicines(data);
    })
    .catch((error) => {
      console.log("Medicines Error:", error);
    });
}, []);
   useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/departments", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setDepartments(data);
    })
    .catch((error) => {
      console.log("Departments Error:", error);
    });
}, []);
  useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/prescriptions", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setPrescriptions(data);
    })
    .catch((error) => {
      console.log("Prescriptions Error:", error);
    });
}, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/rooms", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setRooms(data);
    })
    .catch((error) => {
      console.log("Rooms Error:", error);
    });
}, []);
   useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/staff", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      setStaff(data);
    })
    .catch((error) => {
      console.log("Staff Error:", error);
    });
}, []);
const handleAddPatient = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/patients", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
      body: JSON.stringify({
        name: patientName,
        age: patientAge,
        disease: patientDisease,
      }),
    });

    const data = await response.json();
    if (response.ok) {
  alert("Patient Added Successfully");
  const patientResponse = await fetch("http://localhost:5000/patients", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});
  const patientData = await patientResponse.json();
  setPatients(patientData);

  setPatientName("");
  setPatientAge("");
  setPatientDisease("");
} else {
      alert(data.message || "Patient Add Failed");
    }
  } catch (error) {
    console.log("Add Patient Error:", error);
  }
};
const handleDeletePatient = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/patients/${id}`,
      {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
      }
    );

    if (response.ok) {
      alert("Patient Deleted Successfully");

      setPatients(
        patients.filter((patient) => patient.id !== id)
      );
    } else {
      alert("Patient Delete Failed");
    }
  } catch (error) {
    console.log("Delete Patient Error:", error);
  }
};
const handleEditPatient = (patient) => {
  setEditingPatientId(patient.id);
  setEditName(patient.name);
  setEditAge(patient.age);
  setEditDisease(patient.disease);
};
const handleUpdatePatient = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/patients/${id}`,
      {
        method: "PUT",
  headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
        body: JSON.stringify({
          name: editName,
          age: editAge,
          disease: editDisease,
        }),
      }
    );

    if (response.ok) {
      alert("Patient Updated Successfully");

      setPatients(
        patients.map((patient) =>
          patient.id === id
            ? {
                ...patient,
                name: editName,
                age: editAge,
                disease: editDisease,
              }
            : patient
        )
      );

      setEditingPatientId(null);
    } else {
      alert("Patient Update Failed");
    }
  } catch (error) {
    console.log("Update Patient Error:", error);
  }
};
const handleAddDoctor = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/doctors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        name: doctorName,
        specialization: doctorSpecialization,
        experience: doctorExperience,
        phone: doctorPhone,
      }),
    });

    if (response.ok) {
      alert("Doctor Added Successfully");

      const doctorResponse = await fetch("http://localhost:5000/doctors", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const doctorData = await doctorResponse.json();
      setDoctors(doctorData);

      setDoctorName("");
      setDoctorSpecialization("");
      setDoctorExperience("");
      setDoctorPhone("");
    } else {
      alert("Doctor Add Failed");
    }
  } catch (error) {
    console.log("Add Doctor Error:", error);
  }
};
const handleEditDoctor = (doctor) => {
  setEditingDoctorId(doctor.id);
  setEditDoctorName(doctor.name);
  setEditDoctorSpecialization(doctor.specialization);
  setEditDoctorExperience(doctor.experience);
  setEditDoctorPhone(doctor.phone);
};
const handleUpdateDoctor = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/doctors/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: editDoctorName,
          specialization: editDoctorSpecialization,
          experience: editDoctorExperience,
          phone: editDoctorPhone,
        }),
      }
    );

    if (response.ok) {
      alert("Doctor Updated Successfully");

      setDoctors(
        doctors.map((doctor) =>
          doctor.id === id
            ? {
                ...doctor,
                name: editDoctorName,
                specialization: editDoctorSpecialization,
                experience: editDoctorExperience,
                phone: editDoctorPhone,
              }
            : doctor
        )
      );

      setEditingDoctorId(null);
    } else {
      alert("Doctor Update Failed");
    }
  } catch (error) {
    console.log("Update Doctor Error:", error);
  }
};
const handleDeleteDoctor = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/doctors/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      alert("Doctor Deleted Successfully");

      setDoctors(
        doctors.filter((doctor) => doctor.id !== id)
      );
    } else {
      alert("Doctor Delete Failed");
    }
  } catch (error) {
    console.log("Delete Doctor Error:", error);
  }
};
const handleAddAppointment = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        patient_name: appointmentPatientName,
        doctor_name: appointmentDoctorName,
        appointment_date: appointmentDate,
        status: appointmentStatus,
      }),
    });

    if (response.ok) {
      alert("Appointment Added Successfully");

      const appointmentResponse = await fetch(
        "http://localhost:5000/appointments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const appointmentData = await appointmentResponse.json();
      setAppointments(appointmentData);

      setAppointmentPatientName("");
      setAppointmentDoctorName("");
      setAppointmentDate("");
      setAppointmentStatus("");
    } else {
      alert("Appointment Add Failed");
    }
  } catch (error) {
    console.log("Add Appointment Error:", error);
  }
};
const handleEditAppointment = (appointment) => {
  setEditingAppointmentId(appointment.id);
  setEditAppointmentPatientName(appointment.patient_name);
  setEditAppointmentDoctorName(appointment.doctor_name);
  setEditAppointmentDate(
    appointment.appointment_date
      ? appointment.appointment_date.split("T")[0]
      : ""
  );
  setEditAppointmentStatus(appointment.status);
};

const handleUpdateAppointment = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/appointments/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          patient_name: editAppointmentPatientName,
          doctor_name: editAppointmentDoctorName,
          appointment_date: editAppointmentDate,
          status: editAppointmentStatus,
        }),
      }
    );

    if (response.ok) {
      alert("Appointment Updated Successfully");

      const appointmentResponse = await fetch(
        "http://localhost:5000/appointments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const appointmentData = await appointmentResponse.json();
      setAppointments(appointmentData);
      setEditingAppointmentId(null);
    } else {
      alert("Appointment Update Failed");
    }
  } catch (error) {
    console.log("Update Appointment Error:", error);
  }
};

const handleDeleteAppointment = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/appointments/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      alert("Appointment Deleted Successfully");

      setAppointments(
        appointments.filter((appointment) => appointment.id !== id)
      );
    } else {
      alert("Appointment Delete Failed");
    }
  } catch (error) {
    console.log("Delete Appointment Error:", error);
  }
};
const handleAddBilling = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/billing", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        patient_name: billingPatientName,
        amount: billingAmount,
        payment_status: billingPaymentStatus,
      }),
    });

    if (response.ok) {
      alert("Bill Added Successfully");

      const billingResponse = await fetch(
        "http://localhost:5000/billing",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const billingData = await billingResponse.json();
      setBilling(billingData);

      setBillingPatientName("");
      setBillingAmount("");
      setBillingPaymentStatus("");
    } else {
      alert("Bill Add Failed");
    }
  } catch (error) {
    console.log("Add Billing Error:", error);
  }
};
const handleEditBilling = (bill) => {
  setEditingBillingId(bill.id);
  setEditBillingPatientName(bill.patient_name);
  setEditBillingAmount(bill.amount);
  setEditBillingPaymentStatus(bill.payment_status);
};

const handleUpdateBilling = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/billing/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          patient_name: editBillingPatientName,
          amount: editBillingAmount,
          payment_status: editBillingPaymentStatus,
        }),
      }
    );

    if (response.ok) {
      alert("Bill Updated Successfully");

      const billingResponse = await fetch(
        "http://localhost:5000/billing",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const billingData = await billingResponse.json();
      setBilling(billingData);

      setEditingBillingId(null);
    } else {
      alert("Bill Update Failed");
    }
  } catch (error) {
    console.log("Update Billing Error:", error);
  }
};

const handleDeleteBilling = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/billing/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      alert("Bill Deleted Successfully");

      setBilling(
        billing.filter((bill) => bill.id !== id)
      );
    } else {
      alert("Bill Delete Failed");
    }
  } catch (error) {
    console.log("Delete Billing Error:", error);
  }
};
const handleAddMedicine = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/medicines", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        medicine_name: medicineName,
        stock: medicineStock,
        price: medicinePrice,
      }),
    });

    if (response.ok) {
      alert("Medicine Added Successfully");

      const medicineResponse = await fetch(
        "http://localhost:5000/medicines",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const medicineData = await medicineResponse.json();
      setMedicines(medicineData);

      setMedicineName("");
      setMedicineStock("");
      setMedicinePrice("");
    } else {
      alert("Medicine Add Failed");
    }
  } catch (error) {
    console.log("Add Medicine Error:", error);
  }
};

const handleEditMedicine = (medicine) => {
  setEditingMedicineId(medicine.id);
  setEditMedicineName(medicine.medicine_name);
  setEditMedicineStock(medicine.stock);
  setEditMedicinePrice(medicine.price);
};

const handleUpdateMedicine = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/medicines/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          medicine_name: editMedicineName,
          stock: editMedicineStock,
          price: editMedicinePrice,
        }),
      }
    );

    if (response.ok) {
      alert("Medicine Updated Successfully");

      const medicineResponse = await fetch(
        "http://localhost:5000/medicines",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const medicineData = await medicineResponse.json();
      setMedicines(medicineData);
      setEditingMedicineId(null);
    } else {
      alert("Medicine Update Failed");
    }
  } catch (error) {
    console.log("Update Medicine Error:", error);
  }
};

const handleDeleteMedicine = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/medicines/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      alert("Medicine Deleted Successfully");

      setMedicines(
        medicines.filter((medicine) => medicine.id !== id)
      );
    } else {
      alert("Medicine Delete Failed");
    }
  } catch (error) {
    console.log("Delete Medicine Error:", error);
  }
};
const handleAddDepartment = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/departments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        department_name: departmentName,
      }),
    });

    if (response.ok) {
      alert("Department Added Successfully");

      const departmentResponse = await fetch(
        "http://localhost:5000/departments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const departmentData = await departmentResponse.json();
      setDepartments(departmentData);
      setDepartmentName("");
    } else {
      alert("Department Add Failed");
    }
  } catch (error) {
    console.log("Add Department Error:", error);
  }
};

const handleEditDepartment = (department) => {
  setEditingDepartmentId(department.id);
  setEditDepartmentName(department.department_name);
};

const handleUpdateDepartment = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/departments/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          department_name: editDepartmentName,
        }),
      }
    );

    if (response.ok) {
      alert("Department Updated Successfully");

      const departmentResponse = await fetch(
        "http://localhost:5000/departments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const departmentData = await departmentResponse.json();
      setDepartments(departmentData);
      setEditingDepartmentId(null);
    } else {
      alert("Department Update Failed");
    }
  } catch (error) {
    console.log("Update Department Error:", error);
  }
};
const handleDeleteDepartment = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/departments/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      alert("Department Deleted Successfully");

      setDepartments(
        departments.filter((department) => department.id !== id)
      );
    } else {
      alert("Department Delete Failed");
    }
  } catch (error) {
    console.log("Delete Department Error:", error);
  }
};
const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};
  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="sidebar-logo">🏥 SANJEEVANI</div>

        <ul>
          <li onClick={() => setActivePage("dashboard")}>📊 Dashboard</li>
          <li onClick={() => setActivePage("patients")}>🧑 Patients</li>
          <li onClick={() => setActivePage("doctors")}>👨‍⚕️ Doctors</li>
          <li onClick={() => setActivePage("appointments")}>📅 Appointments</li>
          <li onClick={() => setActivePage("billing")}>💳 Billing</li>
          <li onClick={() => setActivePage("medicines")}>💊 Medicines</li>
          <li onClick={() => setActivePage("departments")}>🏢 Departments</li>
          <li onClick={() => setActivePage("prescriptions")}>📋 Prescriptions</li>
          <li onClick={() => setActivePage("rooms")}>🛏️ Rooms & Beds</li>
          <li onClick={() => setActivePage("staff")}>👥 Staff</li>
          <li onClick={() => setActivePage("history")}>📖 Patient History</li>
          <li onClick={() => setActivePage("helpcenter")}>☎️ Help Center</li>
          <li onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </div>

      <div className="dashboard-content">
        {activePage === "dashboard" && (
          <>
            <h1>Hospital Dashboard</h1>

            <div className="dashboard-cards">
              <div className="dashboard-card">
                <h2>{dashboardData.patients}</h2>
                <p>Total Patients</p>
              </div>

              <div className="dashboard-card">
                <h2>{dashboardData.doctors}</h2>
                <p>Doctors</p>
              </div>
              <div className="dashboard-card">
                <h2>{dashboardData.appointments}</h2>
                <p>Appointments</p>
              </div>

              <div className="dashboard-card">
                <h2>{dashboardData.departments}</h2>
                <p>Departments</p>
              </div>

              <div className="dashboard-card">
                <h2>{dashboardData.medicines}</h2>
                <p>Medicines</p>
              </div>

              <div className="dashboard-card">
                <h2>{dashboardData.rooms}</h2>
                <p>Rooms</p>
              </div>

              <div className="dashboard-card">
                <h2>{dashboardData.staff}</h2>
                <p>Staff Members</p>
              </div>
            </div>

            <img
              className="dashboard-banner"
              src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1200"
              alt="Hospital"
            />
          </>
        )}

        {activePage === "patients" && (
          <>
            <h1>Patients Management</h1>
            <form onSubmit={handleAddPatient}>
  <input
    type="text"
    placeholder="Patient Name"
    value={patientName}
    onChange={(e) => setPatientName(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Age"
    value={patientAge}
    onChange={(e) => setPatientAge(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Disease"
    value={patientDisease}
    onChange={(e) => setPatientDisease(e.target.value)}
    required
  />

  <button type="submit">Add Patient</button>
</form>
            <img
              className="section-image"
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200"
              alt="Patients"
            />

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Disease</th>
                  <th>Action</th>
                </tr>
              </thead>
               <tbody>
  {patients.map((patient) => (
    <tr key={patient.id}>
      <td>{patient.id}</td>

      {editingPatientId === patient.id ? (
        <>
          <td>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
          </td>

          <td>
            <input
              type="number"
              value={editAge}
              onChange={(e) => setEditAge(e.target.value)}
            />
          </td>

          <td>
            <input
              value={editDisease}
              onChange={(e) => setEditDisease(e.target.value)}
            />
          </td>
        </>
      ) : (
        <>
          <td>{patient.name}</td>
          <td>{patient.age}</td>
          <td>{patient.disease}</td>
        </>
      )}

      <td>
        {editingPatientId === patient.id ? (
          <button onClick={() => handleUpdatePatient(patient.id)}>
            Save
          </button>
        ) : (
          <button onClick={() => handleEditPatient(patient)}>
            Edit
          </button>
        )}

        <button onClick={() => handleDeletePatient(patient.id)}>
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </>
        )}

        {activePage === "doctors" && (
          <>
            <h1>Doctors</h1>
            <form onSubmit={handleAddDoctor}>
  <input
    type="text"
    placeholder="Doctor Name"
    value={doctorName}
    onChange={(e) => setDoctorName(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Specialization"
    value={doctorSpecialization}
    onChange={(e) => setDoctorSpecialization(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Experience"
    value={doctorExperience}
    onChange={(e) => setDoctorExperience(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Phone"
    value={doctorPhone}
    onChange={(e) => setDoctorPhone(e.target.value)}
    required
  />

  <button type="submit">Add Doctor</button>
</form>
            <img
              className="section-image"
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1200"
              alt="Doctors"
            />
            <div className="doctor-grid">
  {doctors.map((doctor) => (
    <div className="doctor-card" key={doctor.id}>
      {editingDoctorId === doctor.id ? (
        <>
          <input
            value={editDoctorName}
            onChange={(e) => setEditDoctorName(e.target.value)}
          />

          <input
            value={editDoctorSpecialization}
            onChange={(e) =>
              setEditDoctorSpecialization(e.target.value)
            }
          />

          <input
            type="number"
            value={editDoctorExperience}
            onChange={(e) =>
              setEditDoctorExperience(e.target.value)
            }
          />

          <input
            value={editDoctorPhone}
            onChange={(e) => setEditDoctorPhone(e.target.value)}
          />

          <button onClick={() => handleUpdateDoctor(doctor.id)}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{doctor.name}</h3>
          <p>{doctor.specialization}</p>
          <p>{doctor.experience} Years Experience</p>
          <p>Phone: {doctor.phone}</p>

          <button onClick={() => handleEditDoctor(doctor)}>
            Edit
          </button>
        </>
      )}

      <button onClick={() => handleDeleteDoctor(doctor.id)}>
        Delete
      </button>
    </div>
  ))}
</div>
          </>
        )}

        {activePage === "appointments" && (
          <>
            <h1>Appointments</h1>
            <form onSubmit={handleAddAppointment}>
  <input
    type="text"
    placeholder="Patient Name"
    value={appointmentPatientName}
    onChange={(e) => setAppointmentPatientName(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Doctor Name"
    value={appointmentDoctorName}
    onChange={(e) => setAppointmentDoctorName(e.target.value)}
    required
  />

  <input
    type="date"
    value={appointmentDate}
    onChange={(e) => setAppointmentDate(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Status"
    value={appointmentStatus}
    onChange={(e) => setAppointmentStatus(e.target.value)}
    required
  />

  <button type="submit">Add Appointment</button>
</form>

            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
                <tbody>
  {appointments.map((appointment) => (
    <tr key={appointment.id}>
      {editingAppointmentId === appointment.id ? (
        <>
          <td>
            <input
              value={editAppointmentPatientName}
              onChange={(e) =>
                setEditAppointmentPatientName(e.target.value)
              }
            />
          </td>

          <td>
            <input
              value={editAppointmentDoctorName}
              onChange={(e) =>
                setEditAppointmentDoctorName(e.target.value)
              }
            />
          </td>

          <td>
            <input
              type="date"
              value={editAppointmentDate}
              onChange={(e) =>
                setEditAppointmentDate(e.target.value)
              }
            />
          </td>

          <td>
            <input
              value={editAppointmentStatus}
              onChange={(e) =>
                setEditAppointmentStatus(e.target.value)
              }
            />
          </td>
        </>
      ) : (
        <>
          <td>{appointment.patient_name}</td>
          <td>{appointment.doctor_name}</td>
          <td>
            {new Date(
              appointment.appointment_date
            ).toLocaleDateString("en-GB")}
          </td>
          <td>{appointment.status}</td>
        </>
      )}

      <td>
        {editingAppointmentId === appointment.id ? (
          <button
            onClick={() =>
              handleUpdateAppointment(appointment.id)
            }
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => handleEditAppointment(appointment)}
          >
            Edit
          </button>
        )}

        <button
          onClick={() =>
            handleDeleteAppointment(appointment.id)
          }
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </>
        )}

        {activePage === "billing" && (
          <>
            <h1>Billing Management</h1>
             <form onSubmit={handleAddBilling}>
  <input
    type="text"
    placeholder="Patient Name"
    value={billingPatientName}
    onChange={(e) => setBillingPatientName(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Amount"
    value={billingAmount}
    onChange={(e) => setBillingAmount(e.target.value)}
    required
  />

  <select
    value={billingPaymentStatus}
    onChange={(e) => setBillingPaymentStatus(e.target.value)}
    required
  >
    <option value="">Select Payment Status</option>
    <option value="Paid">Paid</option>
    <option value="Unpaid">Unpaid</option>
    <option value="Pending">Pending</option>
  </select>

  <button type="submit">Add Bill</button>
</form>
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
               <tbody>
  {billing.map((bill) => (
    <tr key={bill.id}>
      {editingBillingId === bill.id ? (
        <>
          <td>
            <input
              type="text"
              value={editBillingPatientName}
              onChange={(e) =>
                setEditBillingPatientName(e.target.value)
              }
            />
          </td>

          <td>
            <input
              type="number"
              value={editBillingAmount}
              onChange={(e) =>
                setEditBillingAmount(e.target.value)
              }
            />
          </td>

          <td>
            <select
              value={editBillingPaymentStatus}
              onChange={(e) =>
                setEditBillingPaymentStatus(e.target.value)
              }
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Pending">Pending</option>
            </select>
          </td>
        </>
      ) : (
        <>
          <td>{bill.patient_name}</td>
          <td>₹{bill.amount}</td>
          <td>{bill.payment_status}</td>
        </>
      )}

      <td>
        {editingBillingId === bill.id ? (
          <button onClick={() => handleUpdateBilling(bill.id)}>
            Save
          </button>
        ) : (
          <button onClick={() => handleEditBilling(bill)}>
            Edit
          </button>
        )}

        <button onClick={() => handleDeleteBilling(bill.id)}>
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </>
        )}
        {activePage === "medicines" && (
  <>
    <h1>Medicine Inventory</h1>

    <form onSubmit={handleAddMedicine}>
      <input
        type="text"
        placeholder="Medicine Name"
        value={medicineName}
        onChange={(e) => setMedicineName(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Stock"
        value={medicineStock}
        onChange={(e) => setMedicineStock(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={medicinePrice}
        onChange={(e) => setMedicinePrice(e.target.value)}
        required
      />

      <button type="submit">Add Medicine</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Medicine</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {medicines.map((medicine) => (
          <tr key={medicine.id}>
            <td>{medicine.id}</td>

            {editingMedicineId === medicine.id ? (
              <>
                <td>
                  <input
                    value={editMedicineName}
                    onChange={(e) =>
                      setEditMedicineName(e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={editMedicineStock}
                    onChange={(e) =>
                      setEditMedicineStock(e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={editMedicinePrice}
                    onChange={(e) =>
                      setEditMedicinePrice(e.target.value)
                    }
                  />
                </td>
              </>
            ) : (
              <>
                <td>{medicine.medicine_name}</td>
                <td>{medicine.stock}</td>
                <td>₹{medicine.price}</td>
              </>
            )}

            <td>
              {editingMedicineId === medicine.id ? (
                <button
                  onClick={() =>
                    handleUpdateMedicine(medicine.id)
                  }
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => handleEditMedicine(medicine)}
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => handleDeleteMedicine(medicine.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
)}
        {activePage === "departments" && (
  <>
    <h1>Departments</h1>

    <form onSubmit={handleAddDepartment}>
      <input
        type="text"
        placeholder="Department Name"
        value={departmentName}
        onChange={(e) => setDepartmentName(e.target.value)}
        required
      />

      <button type="submit">Add Department</button>
    </form>

    <div className="department-grid">
      {departments.map((department) => (
        <div className="doctor-card" key={department.id}>
          {editingDepartmentId === department.id ? (
            <>
              <input
                type="text"
                value={editDepartmentName}
                onChange={(e) =>
                  setEditDepartmentName(e.target.value)
                }
              />

              <button
                onClick={() =>
                  handleUpdateDepartment(department.id)
                }
              >
                Save
              </button>
            </>
          ) : (
            <>
              <h3>{department.department_name}</h3>

              <button
                onClick={() => handleEditDepartment(department)}
              >
                Edit
              </button>
            </>
          )}

          <button
            onClick={() => handleDeleteDepartment(department.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </>
)}
          {activePage === "prescriptions" && (
  <>
    <h1>Prescriptions</h1>

    <div className="doctor-grid">
      {prescriptions.map((prescription) => (
        <div className="doctor-card" key={prescription.id}>
          <h3>Prescription #{prescription.id}</h3>
          <p>Patient: {prescription.patient_name}</p>
          <p>Doctor: {prescription.doctor_name}</p>
          <p>Medicines: {prescription.medicines}</p>
        </div>
      ))}
    </div>
  </>
)}
{activePage === "rooms" && (
  <>
    <h1>Rooms & Beds</h1>

    <div className="department-grid">
      {rooms.map((room) => (
  <div className="doctor-card" key={room.id}>
    Room: {room.room_no}
    <br />
    Bed: {room.bed_no}
    <br />
    Status: {room.status}
  </div>
      ))}
    </div>
  </>
)}
        {activePage === "staff" && (
          <>
            <h1>Hospital Staff</h1>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Shift</th>
                </tr>
              </thead>

              <tbody>
                {staff.map((member) => (
  <tr key={member.id}>
    <td>{member.name}</td>
    <td>{member.role}</td>
    <td>{member.shift}</td>
  </tr>
))}
              </tbody>
            </table>
          </>
        )}

        {activePage === "history" && (
          <>
            <h1>Patient History</h1>

            <div className="doctor-card">
              <h3>Ravi Kumar</h3>
              <p>Visited: 5 Times</p>
              <p>Last Diagnosis: Viral Fever</p>
            </div>
          </>
        )}

        {activePage === "helpcenter" && (
          <>
            <h1>Help Center</h1>

            <div className="doctor-card">
              <h3>Support Team</h3>
              <p>📞 +91 9876543210</p>
              <p>📧 support@sanjeevanihospital.com</p>
              <p>🕒 Available 24×7</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
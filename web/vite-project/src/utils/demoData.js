// Demo data generator for hackathon presentations
export const DEMO_USERS = {
    doctor: {
        email: "dr.sharma@securerx.demo",
        password: "Demo@123",
        role: "doctor",
        name: "Dr. Rajesh Sharma"
    },
    patient: {
        email: "patient@securerx.demo",
        password: "Demo@123",
        role: "patient",
        name: "Priya Patel"
    },
    pharmacy: {
        email: "pharmacy@securerx.demo",
        password: "Demo@123",
        role: "pharmacy",
        name: "MedPlus Pharmacy"
    }
};

export const DEMO_PRESCRIPTIONS = [
    {
        patientId: "patient@securerx.demo",
        medicine: "Amoxicillin",
        dosage: "500mg",
        instructions: "Take 3 times daily after meals for 7 days",
        doctorName: "Dr. Rajesh Sharma",
        createdAt: new Date().toISOString(),
        dispensed: false
    },
    {
        patientId: "patient@securerx.demo",
        medicine: "Paracetamol",
        dosage: "650mg",
        instructions: "Take as needed for fever, max 4 times daily",
        doctorName: "Dr. Anita Kumar",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        dispensed: true
    }
];

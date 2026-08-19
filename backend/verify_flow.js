
const fetch = require('node-fetch'); // Assuming node-fetch is available or using native fetch in Node 18+

const API = 'http://localhost:5050';
const EMAIL_SUFFIX = Date.now();

async function run() {
    try {
        console.log("🚀 Starting Verification Flow...");

        // 1. Register Doctor
        const docEmail = `doc_${EMAIL_SUFFIX}@test.com`;
        const docRes = await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: docEmail, password: '123', role: 'doctor', name: 'Dr. Test' })
        });
        const docData = await docRes.json();
        if (!docData.token) throw new Error('Doctor registration failed: ' + JSON.stringify(docData));
        console.log("✅ Doctor Registered");

        // 2. Register Patient
        const patEmail = `pat_${EMAIL_SUFFIX}@test.com`;
        const patRes = await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: patEmail, password: '123', role: 'patient', name: 'Pat Test' })
        });
        const patData = await patRes.json();
        if (!patData.token) throw new Error('Patient registration failed');
        console.log("✅ Patient Registered");

        // 3. Register Pharmacy
        const pharmEmail = `pharm_${EMAIL_SUFFIX}@test.com`;
        const pharmRes = await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: pharmEmail, password: '123', role: 'pharmacy', name: 'Pharm Test' })
        });
        const pharmData = await pharmRes.json();
        if (!pharmData.token) throw new Error('Pharmacy registration failed');
        console.log("✅ Pharmacy Registered");

        // 4. Doctor creates Rx
        const rxRes = await fetch(`${API}/doctor/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': docData.token
            },
            body: JSON.stringify({ patientId: patEmail, medicine: 'TestMeds', dosage: '500mg' })
        });
        const rxData = await rxRes.json();
        if (!rxData._id) throw new Error('Rx creation failed');
        console.log("✅ Rx Created: " + rxData._id);

        // 5. Patient checks history
        const histRes = await fetch(`${API}/patient/history`, {
            headers: { 'Authorization': patData.token }
        });
        const histData = await histRes.json();
        if (histData.length === 0) throw new Error('Patient history failed');
        console.log("✅ Patient History Verified");

        // 6. Pharmacy dispenses
        const dispRes = await fetch(`${API}/pharmacy/dispense`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': pharmData.token
            },
            body: JSON.stringify({ id: rxData._id })
        });
        const dispData = await dispRes.json();
        if (!dispData.success) throw new Error('Dispense failed');
        console.log("✅ Dispense Successful");

        console.log("🎉 All Checks Passed!");

    } catch (e) {
        console.error("❌ Verification Failed:", e);
        process.exit(1);
    }
}

run();

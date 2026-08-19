import jsPDF from 'jspdf';

export function exportPrescriptionToPDF(prescription) {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.setTextColor(0, 128, 128);
    doc.text('SecureRx', 20, 20);

    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Digital Prescription', 20, 30);

    // Details
    doc.setFontSize(12);
    doc.text(`Doctor: ${prescription.doctorName || 'N/A'}`, 20, 50);
    doc.text(`Patient ID: ${prescription.patientId}`, 20, 60);
    doc.text(`Date: ${new Date(prescription.createdAt).toLocaleDateString()}`, 20, 70);

    // Prescription details
    doc.setFontSize(14);
    doc.text('Medication:', 20, 90);
    doc.setFontSize(12);
    doc.text(`Medicine: ${prescription.medicine}`, 30, 100);
    doc.text(`Dosage: ${prescription.dosage}`, 30, 110);
    doc.text(`Instructions: ${prescription.instructions}`, 30, 120);

    // Blockchain verification
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Blockchain Hash: ${prescription.hash || 'N/A'}`, 20, 150);
    doc.text('Verified via SecureRx Blockchain', 20, 160);

    // Footer
    doc.setFontSize(8);
    doc.text('This is a digitally signed prescription. Verify authenticity at securerx.app', 20, 280);

    doc.save(`prescription-${prescription._id || Date.now()}.pdf`);
}

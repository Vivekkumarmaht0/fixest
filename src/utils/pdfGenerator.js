import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Helper: renders the Fixest Logo SVG to a high-res PNG data URL
const renderLogoToImage = () => {
  return new Promise((resolve) => {
    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" fill="#1E3A8A" width="200" height="260">
        <rect width="100" height="130" rx="20" />
        <path d="M 22 68 L 42 88 L 82 40" stroke="white" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <rect x="35" y="14" width="30" height="6" rx="3" fill="white" />
        <circle cx="50" cy="112" r="6" fill="white" />
      </svg>`;

    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 260;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      ctx.drawImage(img, 0, 0, 200, 260);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null); // Fallback: skip image if rendering fails
    };
    img.src = url;
  });
};

export const generatePickupReceipt = async (data) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Custom styling colors
  const primaryColor = [37, 99, 235]; // Blue-600
  const textColor = [31, 41, 55]; // Gray-800
  const lightGray = [243, 244, 246]; // Gray-100
  
  // --- Header with Logo Image ---
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Render and embed the Logo SVG as a high-res PNG
  const logoBase64 = await renderLogoToImage();
  const logoH = 22;  // height in mm on the PDF
  const logoW = logoH * (100 / 130); // maintain SVG aspect ratio
  const logoX = 14;
  const logoY = 6;

  if (logoBase64) {
    doc.addImage(logoBase64, 'PNG', logoX, logoY, logoW, logoH);
  }

  // "Fixest" text next to logo icon
  const textStartX = logoX + logoW + 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(30, 58, 138); // #1E3A8A
  doc.text('Fix', textStartX, logoY + 16);

  const fixWidth = doc.getTextWidth('Fix');
  doc.setTextColor(16, 185, 129); // #10B981
  doc.text('est', textStartX + fixWidth, logoY + 16);

  // Tagline
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128); // Gray-500
  doc.text('Doorstep Repair Service', textStartX + 0.5, logoY + 20.5);

  // Receipt title (right-aligned)
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 58, 138);
  doc.text('Device Pickup Consent & Receipt', pageWidth - 14, logoY + 16, { align: 'right' });

  // Header separator
  doc.setDrawColor(229, 231, 235); // Gray-200
  doc.setLineWidth(0.5);
  doc.line(14, 40, pageWidth - 14, 40);

  // Reset text color for body
  doc.setTextColor(...textColor);
  
  // Generation Date & Receipt Number
  const now = new Date();
  const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
  const receiptNo = `RCPT-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
  
  doc.setFontSize(10);
  doc.text(`Date Generated: ${dateStr}`, 14, 50);
  doc.text(`Receipt No: ${receiptNo}`, pageWidth - 14, 50, { align: 'right' });
  
  // Horizontal line
  doc.setDrawColor(200, 200, 200);
  doc.line(14, 55, pageWidth - 14, 55);

  let startY = 65;

  // Function to add a section header
  const addSectionHeader = (title, yPos) => {
    doc.setFillColor(...lightGray);
    doc.rect(14, yPos - 6, pageWidth - 28, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text(title, 16, yPos);
    doc.setTextColor(...textColor);
    return yPos + 8;
  };

  // Section 1: Customer Details
  startY = addSectionHeader('Customer Details', startY);
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Full Name:', data.fullName],
      ['Phone Number:', data.phoneNumber],
      ['Pickup Address:', data.pickupAddress],
    ],
    margin: { left: 16 }
  });

  // Section 2: Device Details
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Device & Issue Details', startY);
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Device Type:', data.deviceType],
      ['Brand & Model:', `${data.brand} ${data.model}`],
      ['IMEI / Serial No:', data.imei],
      ['Reported Issue:', data.issueDescription],
    ],
    margin: { left: 16 }
  });

  // Section 3: Physical Condition
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Physical Condition', startY);
  const conditionStatus = data.isAllGood ? 'All Good (No visible damage)' : 'Physical Damage Noted';
  const conditionDesc = data.isAllGood ? 'N/A' : data.conditionDescription;
  
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Status:', conditionStatus],
      ['Damage Description:', conditionDesc],
    ],
    margin: { left: 16 }
  });

  // Section 4: Accessories Collected
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Accessories Collected', startY);
  
  const collectedAccessories = Object.entries(data.accessories)
    .filter(([, isChecked]) => isChecked)
    .map(([key]) => {
      const labels = {
        charger: 'Charger', adapter: 'Adapter', cable: 'Cable', 
        battery: 'Battery', cover: 'Bag/Cover', stylus: 'Stylus', others: 'Others'
      };
      return labels[key] || key;
    })
    .join(', ');

  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Collected:', collectedAccessories || 'None'],
    ],
    margin: { left: 16 }
  });

  // Section 5: Technician Details
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Technician Details', startY);
  
  const pickupDateStr = data.pickupDateTime ? new Date(data.pickupDateTime).toLocaleString() : 'N/A';
  
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Technician Name:', data.technicianName],
      ['Technician ID:', data.technicianId],
      ['Technician Phone:', data.technicianPhone],
      ['Pickup Time:', pickupDateStr],
      ['Return Estimate:', data.returnEstimate],
    ],
    margin: { left: 16 }
  });

  // Authorization & Signatures
  startY = doc.lastAutoTable.finalY + 15;
  doc.setFillColor(...lightGray);
  doc.rect(14, startY, pageWidth - 28, 45, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Customer Authorization', 18, startY + 8);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('I confirm that the device details, physical condition, and accessories noted above are accurate.', 18, startY + 15, { maxWidth: pageWidth - 36 });
  doc.text('I authorize Fixest Repair to transport my device to the workshop for repair.', 18, startY + 20, { maxWidth: pageWidth - 36 });
  
  const checkboxStatus = data.agreedToTerms ? '[ X ]' : '[   ]';
  doc.text(`${checkboxStatus} Electronically Signed & Agreed to Terms`, 18, startY + 30);
  
  // Signature Lines
  startY += 55;
  doc.line(20, startY, 80, startY);
  doc.text('Customer Signature', 20, startY + 5);
  
  doc.line(pageWidth - 80, startY, pageWidth - 20, startY);
  doc.text('Technician Signature', pageWidth - 80, startY + 5);
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Fixest Repair | Hari Om Tower, Ranchi, Jharkhand | +91 8106720759 | support@fixest.in', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });

  // Save the PDF
  doc.save(`Fixest_Pickup_Receipt_${data.fullName.replace(/\s+/g, '_')}_${receiptNo}.pdf`);
};

export const generateBookingReceipt = async (data) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Custom styling colors
  const primaryColor = [37, 99, 235]; // Blue-600
  const textColor = [31, 41, 55]; // Gray-800
  const lightGray = [243, 244, 246]; // Gray-100
  
  // --- Header with Logo Image ---
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Render and embed the Logo SVG as a high-res PNG
  const logoBase64 = await renderLogoToImage();
  const logoH = 22;  // height in mm on the PDF
  const logoW = logoH * (100 / 130); // maintain SVG aspect ratio
  const logoX = 14;
  const logoY = 6;

  if (logoBase64) {
    doc.addImage(logoBase64, 'PNG', logoX, logoY, logoW, logoH);
  }

  // "Fixest" text next to logo icon
  const textStartX = logoX + logoW + 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(30, 58, 138); // #1E3A8A
  doc.text('Fix', textStartX, logoY + 16);

  const fixWidth = doc.getTextWidth('Fix');
  doc.setTextColor(16, 185, 129); // #10B981
  doc.text('est', textStartX + fixWidth, logoY + 16);

  // Tagline
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(107, 114, 128); // Gray-500
  doc.text('Doorstep Repair Service', textStartX + 0.5, logoY + 20.5);

  // Receipt title (right-aligned)
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 58, 138);
  doc.text('Repair Booking Receipt', pageWidth - 14, logoY + 16, { align: 'right' });

  // Header separator
  doc.setDrawColor(229, 231, 235); // Gray-200
  doc.setLineWidth(0.5);
  doc.line(14, 40, pageWidth - 14, 40);

  // Reset text color for body
  doc.setTextColor(...textColor);
  
  // Generation Date & Receipt Number
  const now = new Date();
  const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
  
  doc.setFontSize(10);
  doc.text(`Date Generated: ${dateStr}`, 14, 50);
  doc.text(`Service ID: ${data.serviceId}`, pageWidth - 14, 50, { align: 'right' });
  
  // Horizontal line
  doc.setDrawColor(200, 200, 200);
  doc.line(14, 55, pageWidth - 14, 55);

  let startY = 65;

  // Function to add a section header
  const addSectionHeader = (title, yPos) => {
    doc.setFillColor(...lightGray);
    doc.rect(14, yPos - 6, pageWidth - 28, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text(title, 16, yPos);
    doc.setTextColor(...textColor);
    return yPos + 8;
  };

  // Section 1: Customer Details
  startY = addSectionHeader('Customer Details', startY);
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Full Name:', data.fullName],
      ['Phone Number:', data.phoneNumber],
      ['Address:', `${data.houseNo}, ${data.area}, ${data.city} - ${data.pincode}`],
    ],
    margin: { left: 16 }
  });

  // Section 2: Device & Issue Details
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Device & Issue Details', startY);
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Device Type:', data.deviceCategory],
      ['Brand & Model:', `${data.brand} ${data.model}`],
      ['Primary Issue:', data.primaryIssue],
      ['Issue Details:', data.issueDetails || 'N/A'],
    ],
    margin: { left: 16 }
  });

  // Section 3: Service Schedule
  startY = doc.lastAutoTable.finalY + 10;
  startY = addSectionHeader('Service Schedule', startY);
  autoTable(doc, {
    startY: startY,
    theme: 'plain',
    styles: { cellPadding: 1, fontSize: 10, textColor: textColor },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } },
    body: [
      ['Service Mode:', data.serviceMode],
      ['Scheduled Date:', data.visitDate],
      ['Time Slot:', data.timeSlot],
      ['Estimated Cost:', data.estimatedCost || 'Pending'],
    ],
    margin: { left: 16 }
  });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Fixest Repair | Hari Om Tower, Ranchi, Jharkhand | +91 8106720759 | support@fixest.in', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });

  // Save the PDF
  doc.save(`Fixest_Booking_Receipt_${data.serviceId}.pdf`);
};

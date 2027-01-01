import { jsPDF } from 'jspdf';

const CURRENCY_LABELS = { BDT: 'BDT ', USD: '$' };

function fmtMoneyPdf(amount, currency = 'BDT') {
  const prefix = CURRENCY_LABELS[currency] || 'BDT ';
  return `${prefix}${Number(amount || 0).toLocaleString()}`;
}

function loadImageAsDataUrl(src, targetWidth = 240, targetHeight = 240) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = targetWidth || img.naturalWidth || 200;
      const h = targetHeight || img.naturalHeight || 200;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function svgMarkupToDataUrl(svgMarkup, w = 480, h = 136) {
  return new Promise((resolve) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

const SIGNATURE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="136" viewBox="0 0 240 68" fill="none">
  <path d="M14 52 C22 24, 34 10, 40 12 C44 14, 36 38, 34 48 M20 38 C28 35, 38 33, 46 34 C48 26, 52 20, 54 24 C56 30, 50 44, 54 46 C59 48, 63 36, 67 35 C71 34, 68 45, 73 45 C77 45, 81 36, 84 36 C86 36, 84 45, 90 44" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M106 11 C104 26, 100 40, 99 50 M124 16 C116 24, 108 31, 102 34 C110 34, 117 42, 122 45 C127 48, 132 36, 137 36 C141 36, 138 45, 143 45 C148 45, 154 20, 157 18 C159 16, 152 44, 157 45 C162 46, 166 36, 171 36 C175 36, 173 44, 178 44 C182 44, 186 36, 190 36 C193 36, 192 44, 197 43 C202 42, 208 36, 215 35" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M16 58 C70 53, 148 51, 224 54" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" opacity="0.9"/>
</svg>`;

const CASH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none">
  <circle cx="12" cy="12" r="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
  <text x="12" y="16" text-anchor="middle" font-size="13" font-weight="800" fill="#047857" font-family="sans-serif">TK</text>
</svg>`;

const BANK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0369a1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <line x1="3" y1="22" x2="21" y2="22"/>
  <line x1="6" y1="18" x2="6" y2="11"/>
  <line x1="10" y1="18" x2="10" y2="11"/>
  <line x1="14" y1="18" x2="14" y2="11"/>
  <line x1="18" y1="18" x2="18" y2="11"/>
  <polygon points="12 2 20 7 4 7"/>
</svg>`;

function drawWatermark(pdf, pageW, pageH, isPaid) {
  pdf.saveGraphicsState();
  if (pdf.GState) {
    pdf.setGState(new pdf.GState({ opacity: 0.045 }));
  }
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(46);
  pdf.text('ABU KALAM', pageW / 2, pageH / 2 + 12, {
    align: 'center',
    angle: 28,
  });
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(11);
  pdf.text(`OFFICIAL LEDGER INVOICE • ${isPaid ? 'PAID' : 'VERIFIED'}`, pageW / 2 + 6, pageH / 2 + 22, {
    align: 'center',
    angle: 28,
  });
  pdf.restoreGraphicsState();
}

export async function generateInvoicePdf({
  project,
  initialBudget,
  addedBudget,
  total,
  paid,
  due,
  paidPct,
  invoiceNote,
}) {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageW = pdf.internal.pageSize.getWidth(); // 210
  const pageH = pdf.internal.pageSize.getHeight(); // 297
  const margin = 14;
  const contentW = pageW - margin * 2; // 182

  const [avatarImg, bkashImg, nagadImg, cashImg, bankImg, sigImg] = await Promise.all([
    loadImageAsDataUrl('/profile-avatar.png', 280, 280),
    loadImageAsDataUrl('/logos/bkash.svg', 240, 104),
    loadImageAsDataUrl('/logos/nagad.svg', 240, 120),
    svgMarkupToDataUrl(CASH_SVG, 64, 64),
    svgMarkupToDataUrl(BANK_SVG, 64, 64),
    svgMarkupToDataUrl(SIGNATURE_SVG, 480, 136),
  ]);

  const drawPageChrome = () => {
    // Top Accent Bar
    pdf.setFillColor(15, 23, 42);
    pdf.rect(0, 0, pageW * 0.45, 2.2, 'F');
    pdf.setFillColor(109, 40, 217);
    pdf.rect(pageW * 0.45, 0, pageW * 0.55, 2.2, 'F');
    drawWatermark(pdf, pageW, pageH, due === 0);
  };

  drawPageChrome();

  let y = 14;

  // Header: Profile Avatar + Brand Info
  if (avatarImg) {
    pdf.setFillColor(15, 23, 42);
    pdf.roundedRect(margin, y, 15, 15, 2.5, 2.5, 'F');
    pdf.addImage(avatarImg, 'PNG', margin + 0.5, y + 0.5, 14, 14);
  }

  const brandX = avatarImg ? margin + 19 : margin;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(15);
  pdf.setTextColor(15, 23, 42);
  pdf.text('Abu Kalam', brandX, y + 6);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.setTextColor(100, 116, 139);
  pdf.text('Full-Stack Software Engineer • Web, SaaS & 3D', brandX, y + 11);

  pdf.setFont('courier', 'normal');
  pdf.setFontSize(8);
  pdf.text('abu-kalam-portfolio.vercel.app  •  Project Ledger Statement', margin, y + 21);

  // Header Right: Official Invoice & Status
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(109, 40, 217);
  pdf.text('OFFICIAL INVOICE', pageW - margin, y + 4, { align: 'right' });

  const invCode = `INV-${project._id.slice(-6).toUpperCase()}`;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.setTextColor(15, 23, 42);
  pdf.text(invCode, pageW - margin, y + 12, { align: 'right' });

  const statusText = due === 0 ? 'PAID IN FULL' : paid > 0 ? 'PARTIAL PAID' : 'UNPAID';
  const statusColor =
    due === 0 ? [16, 185, 129] : paid > 0 ? [245, 158, 11] : [244, 63, 94];
  pdf.setFillColor(248, 250, 252);
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(pageW - margin - 34, y + 15, 34, 6.5, 3, 3, 'FD');
  pdf.setFillColor(...statusColor);
  pdf.circle(pageW - margin - 30.5, y + 18.25, 1.1, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7);
  pdf.setTextColor(30, 41, 59);
  pdf.text(statusText, pageW - margin - 27.5, y + 19.3);

  y += 27;
  pdf.setDrawColor(226, 232, 240);
  pdf.line(margin, y, pageW - margin, y);
  y += 6;

  // 3-Column Metadata Strip
  const metaH = 26;
  pdf.setFillColor(248, 250, 252);
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(margin, y, contentW, metaH, 2.5, 2.5, 'FD');

  const colW = contentW / 3;
  // Col 1: Billed To
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7);
  pdf.setTextColor(148, 163, 184);
  pdf.text('BILLED TO', margin + 4, y + 5.5);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(15, 23, 42);
  pdf.text(String(project.clientName || 'Client'), margin + 4, y + 11.5);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(71, 85, 105);
  if (project.clientContact) {
    pdf.text(String(project.clientContact), margin + 4, y + 16.2);
  }
  pdf.text(`Project: ${project.projectName || ''}`, margin + 4, y + 21.2, {
    maxWidth: colW - 8,
  });

  // Dividers
  pdf.setDrawColor(226, 232, 240);
  pdf.line(margin + colW, y + 4, margin + colW, y + metaH - 4);
  pdf.line(margin + colW * 2, y + 4, margin + colW * 2, y + metaH - 4);

  // Col 2: Timeline
  const c2x = margin + colW + 4;
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7);
  pdf.setTextColor(148, 163, 184);
  pdf.text('TIMELINE', c2x, y + 5.5);

  const today = new Date().toISOString().slice(0, 10);
  const timelineRows = [
    ['Issue Date:', today],
    ['Start Date:', project.startDate || '—'],
    ['Deadline:', project.deadline || 'Upon Delivery'],
  ];
  timelineRows.forEach(([lbl, val], idx) => {
    const ry = y + 11 + idx * 5;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(148, 163, 184);
    pdf.text(lbl, c2x, ry);
    pdf.setFont('courier', 'bold');
    pdf.setTextColor(15, 23, 42);
    pdf.text(String(val), c2x + 22, ry);
  });

  // Col 3: Account Status
  const c3x = margin + colW * 2 + 4;
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7);
  pdf.setTextColor(148, 163, 184);
  pdf.text('ACCOUNT STATUS', c3x, y + 5.5);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(148, 163, 184);
  pdf.text('Currency:', c3x, y + 11);
  pdf.setFont('courier', 'bold');
  pdf.setTextColor(15, 23, 42);
  pdf.text(project.currency || 'BDT', margin + contentW - 4, y + 11, { align: 'right' });

  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(148, 163, 184);
  pdf.text('Settled:', c3x, y + 16);
  pdf.setFont('courier', 'bold');
  pdf.setTextColor(4, 120, 87);
  pdf.text(`${paidPct}%`, margin + contentW - 4, y + 16, { align: 'right' });

  // Progress bar
  const barW = colW - 8;
  pdf.setFillColor(226, 232, 240);
  pdf.roundedRect(c3x, y + 19.5, barW, 2, 1, 1, 'F');
  if (paidPct > 0) {
    pdf.setFillColor(16, 185, 129);
    pdf.roundedRect(c3x, y + 19.5, Math.max(2, (barW * paidPct) / 100), 2, 1, 1, 'F');
  }

  y += metaH + 8;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageH - 18) {
      pdf.addPage();
      drawPageChrome();
      y = 14;
    }
  };

  // Scope & Contract Breakdown
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text('SCOPE & CONTRACT BREAKDOWN', margin, y);
  y += 3;

  // Table header
  pdf.setFillColor(15, 23, 42);
  pdf.rect(margin, y, contentW, 8, 'F');
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(255, 255, 255);
  pdf.text('#', margin + 3.5, y + 5.2);
  pdf.text('DESCRIPTION & DELIVERABLES', margin + 14, y + 5.2);
  pdf.text('DATE', margin + 122, y + 5.2);
  pdf.text('AMOUNT', pageW - margin - 3.5, y + 5.2, { align: 'right' });
  y += 8;

  const reqs = Array.isArray(project.requirements) ? project.requirements : [];
  const mainTitle = `${project.projectName || ''}${addedBudget > 0 ? ' (Initial Contract)' : ''}`;
  const reqHeight = reqs.length * 4.5;
  const row1H = Math.max(12, 9 + reqHeight);

  pdf.setFillColor(255, 255, 255);
  pdf.setDrawColor(226, 232, 240);
  pdf.rect(margin, y, contentW, row1H, 'FD');

  pdf.setFont('courier', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(148, 163, 184);
  pdf.text('01', margin + 3.5, y + 5.5);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(15, 23, 42);
  pdf.text(mainTitle, margin + 14, y + 5.5);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.8);
  pdf.setTextColor(71, 85, 105);
  reqs.forEach((r, idx) => {
    pdf.text(`• ${r.text}`, margin + 15, y + 10.5 + idx * 4.5, { maxWidth: 102 });
  });

  pdf.setFont('courier', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(project.startDate || '—', margin + 122, y + 5.5);

  pdf.setFont('courier', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(15, 23, 42);
  pdf.text(
    fmtMoneyPdf(addedBudget > 0 ? initialBudget : total, project.currency),
    pageW - margin - 3.5,
    y + 5.5,
    { align: 'right' }
  );
  y += row1H;

  const budgetAdditions = Array.isArray(project.budgetAdditions) ? project.budgetAdditions : [];
  budgetAdditions.forEach((b, idx) => {
    ensureSpace(14);
    const reasonLines = pdf.splitTextToSize(String(b.reason || ''), 102);
    const rh = Math.max(11, 7 + reasonLines.length * 4);
    pdf.setFillColor(245, 243, 255);
    pdf.setDrawColor(226, 232, 240);
    pdf.rect(margin, y, contentW, rh, 'FD');

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(109, 40, 217);
    pdf.text(String(idx + 2).padStart(2, '0'), margin + 3.5, y + 5);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);
    pdf.setTextColor(15, 23, 42);
    pdf.text(reasonLines, margin + 14, y + 5);

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(7.5);
    pdf.setTextColor(100, 116, 139);
    pdf.text(String(b.date || '—'), margin + 122, y + 5);

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(8.5);
    pdf.setTextColor(109, 40, 217);
    pdf.text(`+${fmtMoneyPdf(b.amount, project.currency)}`, pageW - margin - 3.5, y + 5, {
      align: 'right',
    });
    y += rh;
  });

  y += 8;

  // Payment History Table
  const payments = Array.isArray(project.payments) ? project.payments : [];
  if (payments.length > 0) {
    ensureSpace(22);
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text(`PAYMENT HISTORY (${payments.length})`, margin, y);
    y += 3;

    pdf.setFillColor(248, 250, 252);
    pdf.setDrawColor(226, 232, 240);
    pdf.rect(margin, y, contentW, 7.5, 'FD');
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(7.2);
    pdf.setTextColor(100, 116, 139);
    pdf.text('DATE & TIME', margin + 3.5, y + 4.9);
    pdf.text('INSTALLMENT', margin + 40, y + 4.9);
    pdf.text('METHOD', margin + 84, y + 4.9);
    pdf.text('ACCOUNT / NOTE', margin + 122, y + 4.9);
    pdf.text('PAID', pageW - margin - 3.5, y + 4.9, { align: 'right' });
    y += 7.5;

    payments.forEach((p) => {
      ensureSpace(10);
      const rh = 8.5;
      pdf.setFillColor(255, 255, 255);
      pdf.setDrawColor(226, 232, 240);
      pdf.rect(margin, y, contentW, rh, 'FD');

      pdf.setFont('courier', 'normal');
      pdf.setFontSize(7.5);
      pdf.setTextColor(71, 85, 105);
      pdf.text(`${p.date || ''}${p.time ? ` ${p.time}` : ''}`, margin + 3.5, y + 5.3);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(15, 23, 42);
      pdf.text(String(p.title || 'Installment'), margin + 40, y + 5.3, { maxWidth: 41 });

      // Method with logo
      const methodLabel = String(p.method || 'Unspecified');
      const ml = methodLabel.toLowerCase();
      let iconImg = null;
      let iconW = 4;
      let iconH = 4;
      if (ml === 'bkash' && bkashImg) {
        iconImg = bkashImg;
        iconW = 7;
        iconH = 3.2;
      } else if (ml === 'nagad' && nagadImg) {
        iconImg = nagadImg;
        iconW = 6.5;
        iconH = 3.3;
      } else if (ml === 'cash' && cashImg) {
        iconImg = cashImg;
        iconW = 3.8;
        iconH = 3.8;
      } else if (ml.includes('bank') && bankImg) {
        iconImg = bankImg;
        iconW = 3.8;
        iconH = 3.8;
      }

      let textOffsetX = margin + 84;
      if (iconImg) {
        pdf.addImage(iconImg, 'PNG', margin + 84, y + (rh - iconH) / 2, iconW, iconH);
        textOffsetX += iconW + 1.8;
      }
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(7.5);
      pdf.setTextColor(51, 65, 85);
      pdf.text(methodLabel, textOffsetX, y + 5.3, { maxWidth: 34 - iconW });

      pdf.setFont('courier', 'normal');
      pdf.setFontSize(7.2);
      pdf.setTextColor(100, 116, 139);
      pdf.text(String(p.paymentNumber || p.note || '—'), margin + 122, y + 5.3, {
        maxWidth: 35,
      });

      pdf.setFont('courier', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(4, 120, 87);
      pdf.text(fmtMoneyPdf(p.amount, project.currency), pageW - margin - 3.5, y + 5.3, {
        align: 'right',
      });

      y += rh;
    });

    y += 8;
  }

  // Bottom Split: Notes + Signature (left) and Totals Card (right)
  ensureSpace(46);

  const leftW = 102;
  const rightX = margin + leftW + 8;
  const rightW = contentW - leftW - 8;

  // Notes box
  const noteLines = pdf.splitTextToSize(String(invoiceNote || ''), leftW - 8);
  const noteBoxH = Math.max(16, 9 + noteLines.length * 4);
  pdf.setFillColor(248, 250, 252);
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(margin, y, leftW, noteBoxH, 2, 2, 'FD');

  pdf.setFont('courier', 'bold');
  pdf.setFontSize(6.8);
  pdf.setTextColor(148, 163, 184);
  pdf.text('PAYMENT INSTRUCTIONS & NOTES', margin + 4, y + 5);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.8);
  pdf.setTextColor(71, 85, 105);
  pdf.text(noteLines, margin + 4, y + 9.5);

  // Signature block below notes
  const sigY = y + noteBoxH + 4;
  if (sigImg) {
    pdf.addImage(sigImg, 'PNG', margin, sigY, 44, 12.5);
  }
  pdf.setDrawColor(203, 213, 225);
  pdf.line(margin, sigY + 13.5, margin + 48, sigY + 13.5);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(15, 23, 42);
  pdf.text('Abu Kalam', margin, sigY + 18);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  pdf.setTextColor(148, 163, 184);
  pdf.text('Authorized Signatory', margin, sigY + 22);

  // Totals Card (Right)
  const summaryRows = [];
  if (addedBudget > 0) {
    summaryRows.push(['Initial Budget', fmtMoneyPdf(initialBudget, project.currency), [71, 85, 105]]);
    summaryRows.push(['Additional Budget', `+ ${fmtMoneyPdf(addedBudget, project.currency)}`, [109, 40, 217]]);
  }
  summaryRows.push(['Contract Total', fmtMoneyPdf(total, project.currency), [15, 23, 42]]);
  summaryRows.push(['Total Paid', `- ${fmtMoneyPdf(paid, project.currency)}`, [4, 120, 87]]);

  const topCardH = 6 + summaryRows.length * 6;
  pdf.setFillColor(248, 250, 252);
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(rightX, y, rightW, topCardH + 11, 2, 2, 'FD');

  summaryRows.forEach(([lbl, val, color], idx) => {
    const ry = y + 6.5 + idx * 6;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(...color);
    pdf.text(lbl, rightX + 4, ry);

    pdf.setFont('courier', 'bold');
    pdf.text(val, rightX + rightW - 4, ry, { align: 'right' });
  });

  // Balance Due Dark Bar
  const dueY = y + topCardH;
  pdf.setFillColor(15, 23, 42);
  pdf.rect(rightX, dueY, rightW, 11, 'F');
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(203, 213, 225);
  pdf.text('BALANCE DUE', rightX + 4, dueY + 6.8);

  pdf.setFont('courier', 'bold');
  pdf.setFontSize(10.5);
  pdf.setTextColor(255, 255, 255);
  pdf.text(fmtMoneyPdf(due, project.currency), rightX + rightW - 4, dueY + 7, {
    align: 'right',
  });

  const safeName = (project.projectName || 'Invoice')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '');
  pdf.save(`${invCode}-${safeName}.pdf`);
}

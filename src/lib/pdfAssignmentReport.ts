import { jsPDF } from 'jspdf';
import {
  ASSIGNMENT_META,
  ASSIGNMENT_TOPICS,
  type ValidatedSubmissionResult,
} from '../data/assignmentData';
import type { TopicId } from '../types/course';

function toPdfAscii(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/·/g, '|')
    .replace(/✓/g, '[Betul]')
    .replace(/[^\x20-\x7E\n]/g, ' ');
}

function makeSafeFilename(topicId: TopicId, studentName: string, matricId: string): string {
  const topicTag = topicId === 'topik-2' ? 'Topik2' : 'Topik1';
  const cleanMatric = matricId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'Pelajar';
  const cleanName = studentName
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 28);
  return `Latihan_Kendiri_SKU20282_${topicTag}_${cleanMatric}${cleanName ? `_${cleanName}` : ''}.pdf`;
}

export interface GeneratedAssignmentPdf {
  filename: string;
  blob: Blob;
  file: File;
}

export function generateAssignmentPdf(result: ValidatedSubmissionResult): GeneratedAssignmentPdf {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 16;
    }
  };

  // Top Header Banner (Indigo)
  doc.setFillColor(55, 48, 163);
  doc.roundedRect(margin, y, contentWidth, 25, 3, 3, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(toPdfAscii(`${ASSIGNMENT_META.courseCode} - LAPORAN LATIHAN KENDIRI`), margin + 5, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(toPdfAscii(result.topicLabel), margin + 5, y + 14);
  doc.text(
    toPdfAscii(`Kepada: ${result.recipientName}   |   Tarikh: ${result.submittedAt}`),
    margin + 5,
    y + 20
  );
  y += 31;

  // Student Info Card
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  const infoLines = [
    `Nama Pelajar  : ${result.studentName}`,
    `No. Matrik    : ${result.matricId}     |     Kelas: ${result.classGroup}`,
    `Mod Belajar   : ${result.statusLabel}`,
    ...(result.floodNote ? [`Catatan       : ${result.floodNote}`] : []),
  ];
  const infoBoxHeight = 8 + infoLines.length * 5.5;
  doc.roundedRect(margin, y, contentWidth, infoBoxHeight, 2.5, 2.5, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('MAKLUMAT PELAJAR', margin + 4, y + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  infoLines.forEach((line, idx) => {
    const wrapped = doc.splitTextToSize(toPdfAscii(line), contentWidth - 8);
    doc.text(wrapped[0] || '', margin + 4, y + 11 + idx * 5.2);
  });
  y += infoBoxHeight + 6;

  // Submission Status + Interactive Study Progress Row
  const halfWidth = (contentWidth - 4) / 2;
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(153, 246, 228);
  doc.roundedRect(margin, y, halfWidth, 23, 2.5, 2.5, 'FD');

  doc.setTextColor(17, 94, 89);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('STATUS LATIHAN KENDIRI', margin + 4, y + 6);
  doc.setFontSize(13.5);
  doc.text(`${result.totalQuestions} Objektif + ${result.structuredAnswersList.length} Struktur`, margin + 4, y + 14.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Semua jawapan direkod untuk semakan pensyarah', margin + 4, y + 20);

  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(margin + halfWidth + 4, y, halfWidth, 23, 2.5, 2.5, 'FD');

  doc.setTextColor(55, 48, 163);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('REKOD PEMBACAAN NOTA', margin + halfWidth + 8, y + 6);
  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const sp = result.studyProgress;
  doc.text(
    `Modul: ${sp.completedModulesCount}/${sp.totalModules}  |  Objek 3D: ${sp.explored3DCount}/${sp.total3DParts}`,
    margin + halfWidth + 8,
    y + 12.5
  );
  doc.text(
    `Peta Minda: ${sp.exploredMindMapCount}/${sp.totalMindMap}  |  Mini-Lab: ${sp.completedActivitiesCount}/5`,
    margin + halfWidth + 8,
    y + 17.5
  );
  doc.text(
    `Kuiz Nota: MCQ ${sp.mcqBestScore ?? '-'} / Padanan ${sp.matchingBestScore ?? '-'}`,
    margin + halfWidth + 8,
    y + 21.5
  );
  y += 28;

  // Compact Answer Letter Grid for Quick Lecturer Review (no answer key / no score)
  const letters = ['A', 'B', 'C', 'D'];
  const summaryString = result.chosenAnswers
    .map((r, idx) => `${idx + 1}:${letters[r.pickedIndex]}`)
    .join('   ');
  const summaryLines = doc.splitTextToSize(summaryString, contentWidth - 8);
  const summaryHeight = 8 + summaryLines.length * 4.5;
  ensureSpace(summaryHeight + 4);
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, summaryHeight, 2, 2, 'FD');
  doc.setTextColor(55, 48, 163);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('RINGKASAN PILIHAN JAWAPAN PELAJAR (S1 - S25)', margin + 4, y + 5);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(summaryLines, margin + 4, y + 10);
  y += summaryHeight + 6;

  // Section: Objective Questions Record (Student choices only, no answer key)
  ensureSpace(16);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('BAHAGIAN A: REKOD JAWAPAN SOALAN OBJEKTIF', margin, y);
  y += 5;

  const topicQuestions = ASSIGNMENT_TOPICS[result.topicId].mcqs;
  topicQuestions.forEach((q, idx) => {
    const resItem = result.chosenAnswers.find((r) => r.id === q.id);
    const pickedIdx = resItem?.pickedIndex ?? 0;
    const qLines = doc.splitTextToSize(toPdfAscii(`${idx + 1}. ${q.question}`), contentWidth - 6);
    const ansText = toPdfAscii(`Pilihan Pelajar: (${letters[pickedIdx]}) ${q.options[pickedIdx]}`);
    const aLines = doc.splitTextToSize(ansText, contentWidth - 6);
    const blockHeight = qLines.length * 4.2 + aLines.length * 4.2 + 5;

    ensureSpace(blockHeight + 2);
    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 1.5, 1.5, 'FD');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.text(qLines, margin + 3, y + 4.5);

    doc.setTextColor(55, 48, 163);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(aLines, margin + 3, y + 4.5 + qLines.length * 4.2 + 1);

    y += blockHeight + 2.5;
  });

  y += 4;

  // Section: Structured Answers
  ensureSpace(16);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('BAHAGIAN B: JAWAPAN SOALAN STRUKTUR PENDEK', margin, y);
  y += 5;

  result.structuredAnswersList.forEach((item) => {
    const titleLines = doc.splitTextToSize(toPdfAscii(item.title), contentWidth - 8);
    const ansLines = doc.splitTextToSize(toPdfAscii(item.answer), contentWidth - 8);
    const boxHeight = titleLines.length * 4.5 + ansLines.length * 4.6 + 9;

    ensureSpace(boxHeight + 3);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, y, contentWidth, boxHeight, 2, 2, 'FD');

    doc.setTextColor(55, 48, 163);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.text(titleLines, margin + 4, y + 5.5);

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.text(ansLines, margin + 4, y + 6.5 + titleLines.length * 4.5);

    y += boxHeight + 4;
  });

  // Page-numbered Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.text(
      toPdfAscii(`Dijana secara automatik oleh Studio Interaktif ${ASSIGNMENT_META.courseCode}`),
      margin,
      pageHeight - 8.5
    );
    doc.setFont('helvetica', 'normal');
    doc.text(`Halaman ${p} / ${totalPages}`, pageWidth - margin, pageHeight - 8.5, {
      align: 'right',
    });
  }

  const filename = makeSafeFilename(result.topicId, result.studentName, result.matricId);
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });
  return { filename, blob, file };
}

export function triggerPdfDownload(pdf: GeneratedAssignmentPdf): void {
  const url = URL.createObjectURL(pdf.blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = pdf.filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}

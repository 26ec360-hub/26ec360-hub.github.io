import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

async function generateResume() {
  const doc = await PDFDocument.create();
  doc.setTitle("Vignesh D - Electronics and Communication Engineering Resume");
  doc.setAuthor("Vignesh D");
  doc.setSubject("Undergraduate Academic Resume - KPR Institute of Engineering and Technology");
  doc.setCreator("Vignesh D Portfolio Builder");

  // A4 dimensions in points (595.28 x 841.89)
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const page = doc.addPage([pageWidth, pageHeight]);

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const navy = rgb(0.05, 0.11, 0.22);
  const electricBlue = rgb(0.11, 0.39, 0.85);
  const charcoal = rgb(0.15, 0.19, 0.26);
  const muted = rgb(0.36, 0.42, 0.51);
  const ruleColor = rgb(0.84, 0.88, 0.94);

  const marginLeft = 48;
  const marginRight = 48;
  const contentWidth = pageWidth - marginLeft - marginRight;
  let y = pageHeight - 48;

  const wrapText = (text, font, size, maxWidth) => {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const drawTextLines = (lines, x, startY, font, size, color, lineHeight = 14) => {
    let cursorY = startY;
    for (const line of lines) {
      page.drawText(line, { x, y: cursorY, size, font, color });
      cursorY -= lineHeight;
    }
    return cursorY;
  };

  const drawSectionHeader = (title) => {
    y -= 10;
    page.drawText(title.toUpperCase(), {
      x: marginLeft,
      y,
      size: 10.5,
      font: fontBold,
      color: electricBlue,
    });
    y -= 5;
    page.drawLine({
      start: { x: marginLeft, y },
      end: { x: pageWidth - marginRight, y },
      thickness: 1,
      color: ruleColor,
    });
    y -= 14;
  };

  const drawBullet = (text) => {
    const bulletX = marginLeft + 8;
    const textX = marginLeft + 20;
    page.drawText("•", { x: bulletX, y, size: 10, font: fontBold, color: electricBlue });
    const lines = wrapText(text, fontRegular, 9.75, contentWidth - 20);
    y = drawTextLines(lines, textX, y, fontRegular, 9.75, charcoal, 13.5);
    y -= 3;
  };

  // Top Header Band
  page.drawRectangle({
    x: marginLeft,
    y: y + 18,
    width: 36,
    height: 3.5,
    color: electricBlue,
  });

  page.drawText("VIGNESH D", {
    x: marginLeft,
    y: y - 4,
    size: 22,
    font: fontBold,
    color: navy,
  });
  y -= 20;

  page.drawText("Electronics and Communication Engineering Undergraduate", {
    x: marginLeft,
    y,
    size: 11,
    font: fontBold,
    color: charcoal,
  });
  y -= 15;

  page.drawText(
    "KPR Institute of Engineering and Technology  |  Coimbatore, Tamil Nadu, India",
    {
      x: marginLeft,
      y,
      size: 9.5,
      font: fontRegular,
      color: muted,
    }
  );
  y -= 14;

  page.drawText(
    "College: 26ec360@kpriet.ac.in   |   Personal: dvignesh8a@gmail.com",
    {
      x: marginLeft,
      y,
      size: 9.25,
      font: fontRegular,
      color: charcoal,
    }
  );
  y -= 13;

  page.drawText(
    "LinkedIn: https://www.linkedin.com/in/vignesh-d-543105430/   |   GitHub: https://github.com/26ec360-hub",
    {
      x: marginLeft,
      y,
      size: 9,
      font: fontRegular,
      color: electricBlue,
    }
  );
  y -= 10;

  // Profile Summary
  drawSectionHeader("Academic Profile");
  const summaryLines = wrapText(
    "First-year B.E. Electronics and Communication Engineering undergraduate (2026–2030) exploring the intersection of electronics, hardware innovation, and engineering simulation. Developing practical engineering skills through C programming, Ansys 3D conduction coursework, hardware hackathon participation, and analytical problem solving.",
    fontRegular,
    9.75,
    contentWidth
  );
  y = drawTextLines(summaryLines, marginLeft, y, fontRegular, 9.75, charcoal, 14);
  y -= 4;

  // Education
  drawSectionHeader("Education");
  page.drawText("Bachelor of Engineering – Electronics and Communication Engineering", {
    x: marginLeft,
    y,
    size: 10.25,
    font: fontBold,
    color: navy,
  });
  const edu1Date = "2026–2030";
  page.drawText(edu1Date, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(edu1Date, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  page.drawText("KPR Institute of Engineering and Technology, Coimbatore", {
    x: marginLeft,
    y,
    size: 9.5,
    font: fontRegular,
    color: muted,
  });
  y -= 13;
  page.drawText("Currently pursuing First Year Engineering.", {
    x: marginLeft,
    y,
    size: 9.5,
    font: fontRegular,
    color: charcoal,
  });
  y -= 18;

  page.drawText("Senior Secondary Schooling (Previous Education)", {
    x: marginLeft,
    y,
    size: 10.25,
    font: fontBold,
    color: navy,
  });
  const edu2Date = "2024–2026";
  page.drawText(edu2Date, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(edu2Date, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  page.drawText("National Model Senior Secondary School", {
    x: marginLeft,
    y,
    size: 9.5,
    font: fontRegular,
    color: muted,
  });
  y -= 10;

  // Technical Skills & Interests
  drawSectionHeader("Technical Skills & Areas of Interest");
  const skillRows = [
    ["Programming:", "C Programming"],
    ["Simulation:", "Ansys, 3D Conduction Fundamentals"],
    ["Core Strengths:", "Analytical Reasoning, Problem Solving"],
    [
      "Areas of Interest:",
      "Electronics and Communication, Hardware Prototyping, Smart Mobility, Thermal Simulation",
    ],
  ];
  for (const [label, value] of skillRows) {
    page.drawText(label, { x: marginLeft, y, size: 9.75, font: fontBold, color: navy });
    const labelOffset = 104;
    const lines = wrapText(value, fontRegular, 9.75, contentWidth - labelOffset);
    y = drawTextLines(lines, marginLeft + labelOffset, y, fontRegular, 9.75, charcoal, 13.5);
    y -= 3;
  }

  // Hackathons & Events
  drawSectionHeader("Hackathons & Technical Events");

  page.drawText("FUSION 2026 – 24-Hours Hardware Hackathon", {
    x: marginLeft,
    y,
    size: 10.25,
    font: fontBold,
    color: navy,
  });
  const fusionDate = "04–05 December 2026";
  page.drawText(fusionDate, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(fusionDate, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  page.drawText("KPR Institute of Engineering and Technology  |  Theme: Smart Mobility and Transport", {
    x: marginLeft,
    y,
    size: 9.25,
    font: fontRegular,
    color: muted,
  });
  y -= 13;
  drawBullet("Participated in the 24-hour hardware hackathon focused on Smart Mobility and Transport.");
  y -= 4;

  page.drawText("TechRaga'26 – A Mega Inter Collegiate Fest", {
    x: marginLeft,
    y,
    size: 10.25,
    font: fontBold,
    color: navy,
  });
  const techragaDate = "23–24 September 2026";
  page.drawText(techragaDate, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(techragaDate, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  page.drawText("KPR College of Arts Science and Research", {
    x: marginLeft,
    y,
    size: 9.25,
    font: fontRegular,
    color: muted,
  });
  y -= 13;
  drawBullet("Represented KPRIET at the inter-collegiate festival.");

  // Certifications
  drawSectionHeader("Certifications");
  page.drawText("3D Conduction – Course Completion", {
    x: marginLeft,
    y,
    size: 10,
    font: fontBold,
    color: navy,
  });
  const cert1Date = "24 November 2026";
  page.drawText(cert1Date, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(cert1Date, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  page.drawText("Issuer: Ansys", { x: marginLeft, y, size: 9.5, font: fontRegular, color: muted });
  y -= 16;

  page.drawText("Hands-Only CPR – Participation", {
    x: marginLeft,
    y,
    size: 10,
    font: fontBold,
    color: navy,
  });
  const cert2Date = "10 October 2026";
  page.drawText(cert2Date, {
    x: pageWidth - marginRight - fontBold.widthOfTextAtSize(cert2Date, 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: charcoal,
  });
  y -= 13;
  const issuerLines = wrapText(
    "Issuer: American Heart Association, AIIMS and Ganga Medical Centre & Hospitals Pvt Ltd.",
    fontRegular,
    9.5,
    contentWidth
  );
  y = drawTextLines(issuerLines, marginLeft, y, fontRegular, 9.5, muted, 13);
  y -= 2;

  // Involvement & Highlights
  drawSectionHeader("Involvement & Key Highlights");
  drawBullet("Participation in technical hackathons with exposure to smart mobility and transportation engineering.");
  drawBullet("Completed Ansys simulation coursework covering 3D conduction fundamentals.");
  drawBullet("Inter-collegiate technical participation representing KPR Institute of Engineering and Technology.");
  drawBullet("Completed community life-saving awareness training (Hands-Only CPR).");

  // Footer
  page.drawLine({
    start: { x: marginLeft, y: 42 },
    end: { x: pageWidth - marginRight, y: 42 },
    thickness: 0.75,
    color: ruleColor,
  });
  page.drawText("Vignesh D  |  B.E. Electronics & Communication Engineering (2026–2030)  |  KPRIET", {
    x: marginLeft,
    y: 28,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  const pdfBytes = await doc.save();
  const outDir = path.join(process.cwd(), "public", "assets");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "Vignesh_D_Resume.pdf");
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF at ${outPath} (${pdfBytes.length} bytes, final y=${y.toFixed(1)})`);
}

generateResume().catch((err) => {
  console.error("Failed to generate resume PDF:", err);
  process.exit(1);
});

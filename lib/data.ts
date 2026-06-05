export type Tool = {
  name: string;
  description: string;
  icon: string;
  category: string;
};

export const categories = [
  {
    name: "Image Tools",
    description: "Compress, resize, convert, and polish images in seconds.",
    icon: "🖼️",
    tools: "18 tools",
  },
  {
    name: "Converters",
    description: "Convert files, units, colors, and formats with clean workflows.",
    icon: "🔁",
    tools: "24 tools",
  },
  {
    name: "Text Tools",
    description: "Edit, count, format, and improve everyday writing tasks.",
    icon: "✍️",
    tools: "16 tools",
  },
  {
    name: "Calculators",
    description: "Simple calculators for finance, math, health, and daily use.",
    icon: "🧮",
    tools: "12 tools",
  },
];

export const tools: Tool[] = [
  { name: "Image Compressor", description: "Reduce image file size while keeping sharp visual quality.", icon: "🗜️", category: "Image Tools" },
  { name: "Image Resizer", description: "Resize photos to exact dimensions for web, social, and print.", icon: "📐", category: "Image Tools" },
  { name: "JPG to PNG", description: "Convert JPG images into transparent-friendly PNG files.", icon: "🖼️", category: "Image Tools" },
  { name: "PNG to JPG", description: "Create lightweight JPG files from PNG images instantly.", icon: "🌄", category: "Image Tools" },
  { name: "PDF Converter", description: "Convert common documents and images to PDF format.", icon: "📄", category: "Converters" },
  { name: "Word Counter", description: "Count words, characters, sentences, and reading time.", icon: "🔤", category: "Text Tools" },
  { name: "Case Converter", description: "Switch text between uppercase, lowercase, title, and sentence case.", icon: "Aa", category: "Text Tools" },
  { name: "Color Converter", description: "Convert HEX, RGB, HSL, and CMYK colors with ease.", icon: "🎨", category: "Converters" },
  { name: "BMI Calculator", description: "Calculate body mass index with a clear health range summary.", icon: "⚖️", category: "Calculators" },
  { name: "Loan Calculator", description: "Estimate monthly payments, interest, and repayment totals.", icon: "💳", category: "Calculators" },
  { name: "QR Generator", description: "Generate QR codes for links, text, email, and contact details.", icon: "▦", category: "Converters" },
  { name: "Password Generator", description: "Create strong, random passwords for safer accounts.", icon: "🔐", category: "Text Tools" },
];

export const imageTools = tools.filter((tool) => tool.category === "Image Tools");

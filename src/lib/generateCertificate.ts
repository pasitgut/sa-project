import jsPDF from "jspdf";

export const generateCertificate = async ({
  recipientName,
  dateText,
  backgroundSrc,
}: {
  recipientName: string;
  dateText: string;
  backgroundSrc: string;
}) => {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.src = backgroundSrc;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = image.width;
      canvas.height = image.height;

      // วาดพื้นหลัง
      ctx.drawImage(image, 0, 0);

      const drawText = (
        text: string,
        xPercent: number,
        yPercent: number,
        size: number,
        bold = false,
      ) => {
        const scaleFactor = canvas.width / 1000;
        const finalSize = size * (scaleFactor < 1 ? 1 : scaleFactor);

        ctx.font = `${bold ? "bold" : ""} ${finalSize}px Sarabun, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#1e3a8a";

        const x = (canvas.width * xPercent) / 100;
        const y = (canvas.height * yPercent) / 100;

        ctx.fillText(text, x, y);
      };

      // ชื่อ
      drawText(recipientName, 50, 36, 48, true);

      // วันที่
      drawText(dateText, 50, 63.7, 24, false);

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? "landscape" : "portrait",
        unit: "px",
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`Certificate-${recipientName}.pdf`);

      resolve();
      // ดาวน์โหลดทันที
      // const link = document.createElement("a");
      // link.download = `Certificate-${recipientName}.png`;
      // link.href = canvas.toDataURL("image/png");
      // link.click();

      // resolve();
    };
  });
};

import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download } from 'lucide-react';

const PDFExport = ({ rows, total }) => {
  const contentRef = useRef();

  const generatePDF = async () => {
    const content = contentRef.current;
    
    // Создаем временный элемент для рендеринга
    const tempDiv = document.createElement('div');
    tempDiv.style.width = '210mm';
    tempDiv.style.padding = '20mm';
    tempDiv.style.background = 'white';
    tempDiv.style.fontFamily = 'Arial, sans-serif';
    
    // Генерируем HTML для PDF
    tempDiv.innerHTML = `
      <div class="pdf-content">
        <p style="font-size: 10px; text-align: center; margin-bottom: 5px;">Благодарим Вас за выбор нашей компании.</p> 
        <p style="font-size: 10px; text-align: center; margin-bottom: 20px;">Будем рады внести свой вклад в создание уютной, комфортной атмосферы в Вашем доме!</p>
        <p style="font-weiht: bold; text-align: center;">С уважением, команда MARIARTY</p>
        <div style="margin-bottom: 20px;">
          <p style="font-size: 10px; text-decoration: underline; text-align: center;">Предложение по стоимости от: ${new Date().toLocaleDateString('ru-RU')}</p>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <thead>
            <tr style="background: #f5f5f5;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Товар/Услуга</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: center; width: 100px;">Кол-во</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: right; width: 120px;">Цена за ед.</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: right; width: 120px;">Сумма</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: center; width: 80px;">Изобр.</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${row.productName || 'Не выбран'}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${row.quantity}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${(parseFloat(row.price) || 0).toLocaleString('ru-RU')} ₽</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${((parseFloat(row.price) || 0) * (row.quantity || 1)).toLocaleString('ru-RU')} ₽</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${row.image ? '✓' : ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div style="text-align: right; font-size: 18px; font-weight: bold;">
          Итого: ${total.toLocaleString('ru-RU')} ₽
        </div>
        
        <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #666;">
          Сгенерировано в Конструкторе КП
        </div>
      </div>
    `;
    
    document.body.appendChild(tempDiv);
    
    try {
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`коммерческое-предложение-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Ошибка при генерации PDF:', error);
      alert('Произошла ошибка при генерации PDF');
    } finally {
      document.body.removeChild(tempDiv);
    }
  };

  return (
    <>
      <button onClick={generatePDF} className="btn btn-success">
        <Download size={16} />
        Сохранить в PDF
      </button>
      <div ref={contentRef} style={{ display: 'none' }}></div>
    </>
  );
};

export default PDFExport;
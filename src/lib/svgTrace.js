export const traceImage = async (imageSrc, threshold = 128) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      let paths = "";
      
      // Simple posterization / edge detection
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const i = (y * canvas.width + x) * 4;
          const r = data[i];
          const g = data[i+1];
          const b = data[i+2];
          const brightness = (r + g + b) / 3;
          
          if (brightness < threshold) {
            // Add a pixel path (very basic, can be improved with potrace)
            paths += `M${x},${y}h1v1h-1z `;
          }
        }
      }
      
      const svg = `<svg viewBox="0 0 ${canvas.width} ${canvas.height}" xmlns="http://www.w3.org/2000/svg">
        <path d="${paths}" fill="currentColor" />
      </svg>`;
      
      resolve(svg);
    };
    img.src = imageSrc;
  });
};

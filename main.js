// Configuración

const CLOUD_NAME = "drqjoz6cm";
const PRESET = "preset_cloudinary_data";


btnUpload.addEventListener('click', () => {
    const file = fileInput.files[0];
    
    // Preparar el cuerpo de la petición (FormData)
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', PRESET);

    // Iniciar petición Fetch
    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error("Fallo en la comunicación");
        return response.json(); // Convertir respuesta a JSON
    })
    .then(data => {
        // 'data.secure_url' contiene la URL final de la imagen
        console.log("Imagen subida con éxito:", data.secure_url);
        alert("¡Subida exitosa!");
    })
    .catch(error => {
        // Capturar errores de red o de proceso
        console.error("Error detectado:", error);
    });
});
console.log("JS funcionando");

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM cargado");

  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
   const btnUpload = document.getElementById("btnUpload");
   const preview = document.getElementById("preview");

  dropZone.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];

    console.log("Archivo:", file);

    if (file) {
      preview.src = URL.createObjectURL(file);

    
      btnUpload.disabled = false;
    }
  });
});

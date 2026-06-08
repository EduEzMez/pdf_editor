document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const uploadButton = document.getElementById('uploadButton');
    const convertButton = document.getElementById('convertButton');
    const resultArea = document.getElementById('resultArea');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const errorMessage = document.getElementById('errorMessage');
    const downloadButton = document.getElementById('downloadButton');

    let currentFile = null;

    // --- Funcionalidad de Drag & Drop y Carga de Archivos ---

    // 1. Manejador de Clic en el Dropzone
    uploadButton.addEventListener('click', () => {
        fileInput.click(); // Dispara el clic oculto del input
    });

    // 2. Manejador de Input File
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // 3. Drag & Drop Listeners
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        document.body.addEventListener(eventName, () => {
            dropzone.classList.add('active-dropzone');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        document.body.addEventListener(eventName, () => {
            dropzone.classList.remove('active-dropzone');
        }, false);
    });

    document.body.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    }, false);

    function handleFile(file) {
        // Limpiar el estado anterior
        clearState();

        currentFile = file;
        
        // Mostrar nombre del archivo en el dropzone o área
        dropzone.innerHTML = `
            <i class="fas fa-file-alt fa-3x" style="color: ${file.type.includes('image') ? '#ff9800' : '#4CAF50'};"></i>
            <h2>Archivo Seleccionado</h2>
            <p>Tipo: ${file.name} (${file.type}). ¡Listo para convertir!</p>
            <button id="uploadButton" class="btn primary-btn" style="visibility: hidden;">Elegir Archivo</button>
        `;
        
        // Re-asignar el listener del botón y re-activar el dropzone
        // (Esto es un poco hacky, pero asegura que la UI se actualice bien)
        document.getElementById('uploadButton').addEventListener('click', () => {
             // Aquí podrías implementar la lógica de reseleccionar o simplemente dejarlo visual
        });

        convertButton.disabled = false;
    }

    // --- Funcionalidad de Conversión ---

    convertButton.addEventListener('click', async () => {
        if (!currentFile) {
            displayError("Por favor, selecciona un archivo primero.");
            return;
        }

        // 1. UI Feedback: Desactivar y mostrar carga
        const originalDisplay = document.querySelector('.upload-state button').innerHTML;
        document.querySelector('.upload-state').innerHTML = '<button disabled>Procesando... Por favor espere.</button>';
        
        try {
            // 2. Llamada al endpoint (simulado)
            const result = await processFile(currentFile, document.getElementById('upload-state'));

            // 3. Éxito
            document.querySelector('.upload-state').innerHTML = `
                <div style="color: green; padding: 10px; border: 1px solid green;">
                    ✅ Conversión exitosa. Se ha generado un enlace de descarga temporal.
                    <a href="${result.downloadUrl}" download>Descargar archivo</a>
                </div>
            `;
        } catch (error) {
            // 4. Error
            console.error("Error durante el procesamiento:", error);
            document.querySelector('.upload-state').innerHTML = `
                <div style="color: red; padding: 10px; border: 1px solid red;">
                    ❌ Fallo en la conversión: ${error.message}
                </div>
            `;
        }
    });

    /**
     * Función simulada de API/Backend
     * @param {File} file - El archivo cargado.
     * @param {HTMLElement} element - El contenedor de estado.
     * @returns {Promise<{downloadUrl: string}>} Promesa que resuelve con la URL de descarga.
     */
    async function processFile(file, element) {
        console.log(`Iniciando procesamiento para: ${file.name}`);
        // Simula el envío del archivo al servidor (FormData)
        const formData = new FormData();
        formData.append('file', file);

        // SIMULACIÓN DE LATENCIA DE RED Y PROCESAMIENTO DE SERVIDOR (3 segundos)
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Aquí iría la llamada real:
        /*
        const response = await fetch('/api/convert', {
            method: 'POST',
            body: formData
        });
        if (!response.ok) throw new Error('Error del servidor');
        const result = await response.json();
        return { downloadUrl: result.downloadUrl };
        */

        // SIMULACIÓN DE ÉXITO
        console.log("Simulación de éxito: Archivo procesado.");
        return { downloadUrl: `/downloads/${Date.now()}.pdf` };
    }
}
);
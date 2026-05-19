/**
 * TravelAssistant - Core UI API & Orchestration Engine
 * Handles multilingual translations, form matrices, and dynamic routing pipelines.
 */

// ==========================================================================
// 1. MULTILINGUAL TRANSLATION DATA STRUCTURES
// ==========================================================================
const translationMatrix = {
    en: {
        navHome: "Home",
        navExplore: "Explore",
        navPlanner: "Planner",
        heroTitle: "Plan Your Next Adventure, Intelligently",
        heroSub: "Experience custom-tailored itineraries backed by climate analytics and real-time transit telemetry.",
        expHeaderTitle: "Discover Global Wonders",
        expHeaderSub: "Curated destinations mapped by climate data, travel costs, and authentic cultural footprints."
    },
    es: {
        navHome: "Inicio",
        navExplore: "Explorar",
        navPlanner: "Planificador",
        heroTitle: "Planifique Su Próxima Aventura, Inteligentemente",
        heroSub: "Experimente itinerarios personalizados respaldados por análisis climáticos y telemetría de tránsito en tiempo real.",
        expHeaderTitle: "Descubrir Maravillas Globales",
        expHeaderSub: "Destinos seleccionados según datos climáticos, costos de viaje y huellas culturales auténticas."
    }
};

// Global language toggle controller
function switchLanguage(langCode) {
    // Store selected language preference in client-side localStorage
    localStorage.setItem('preferredLang', langCode);
    
    // Scan DOM for elements featuring the data-i18n attribute
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    elementsToTranslate.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translationMatrix[langCode] && translationMatrix[langCode][key]) {
            // Update textual node safely
            element.innerText = translationMatrix[langCode][key];
        }
    });
}

// Ensure language preferences persist smoothly across multi-page jumps
function initializeLanguageState() {
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    switchLanguage(savedLang);
    
    // Ensure the selector dropdown matches local storage state if it exists on the page
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = savedLang;
}

// ==========================================================================
// 2. BACKEND API EMULATION PIPELINE
// ==========================================================================
function processBookingPipeline(event) {
    event.preventDefault(); // Halt default browser page reloading behaviors

    // Gather user inputs from the planner form components
    const targetDest = document.getElementById("target-dest")?.value || "Unknown Destination";
    const travelDate = document.getElementById("start-date")?.value || "TBD";
    const tierSelection = document.getElementById("tier")?.value || "Standard";

    // Simulate an API Network Request (Latency Emulation)
    const formButton = event.target.querySelector('button[type="submit"]');
    const originalButtonHTML = formButton.innerHTML;
    
    formButton.disabled = true;
    formButton.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Request...`;

    setTimeout(() => {
        try {
            // Edge-case Simulator Rule: 
            // If user types 'Error' into the destination field, explicitly trigger the error status screen.
            if (targetDest.toLowerCase() === 'error') {
                throw new Error("API Connection Timeout Exception");
            }

            // Generate customized confirmation tokens securely
            const structuralToken = "TA-" + Math.floor(100000 + Math.random() * 900000);

            // Construct secure URL query parameters to hand off data safely to status.html
            const destinationURL = `status.html?type=success&id=${encodeURIComponent(structuralToken)}&dest=${encodeURIComponent(targetDest)}&date=${encodeURIComponent(travelDate)}&tier=${encodeURIComponent(tierSelection)}`;
            
            // Redirect user to the Success Confirmation & Printing layout page
            window.location.href = destinationURL;

        } catch (error) {
            console.error("Pipeline Exception Intercepted: ", error.message);
            // Redirect seamlessly to the error handling layout view state
            window.location.href = "status.html?type=error";
        }
    }, 1500); // 1.5-second simulated backend handshake delay
}

// ==========================================================================
// 3. RUNTIME INITIALIZATION HOOKS
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    // Initialize persistent localization
    initializeLanguageState();

    // Dynamically bind the form submission handler if we are currently sitting inside planner.html
    const plannerForm = document.getElementById('itineraryForm');
    if (plannerForm) {
        // Swap out the default local UI builder for our API pipeline engine
        plannerForm.onsubmit = processBookingPipeline;
    }
});
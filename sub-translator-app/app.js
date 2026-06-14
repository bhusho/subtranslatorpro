// Localization dictionary
const translations = {
    en: {
        navTitle: "SubTranslator Pro",
        mainTitle: "Translate Your Subtitles",
        mainSubtitle: "Upload your SRT, VTT, Audio, or Video file to get started.",
        dropTitle: "Select a File to Translate",
        dropDesc: "Click the button above to upload from your computer",
        translateTo: "Translate to",
        btnTranslate: "Start Translation",
        translating: "Translating...",
        settings: "Settings",
        appLang: "App Language",
        apiProvider: "Translation Provider",
        apiKey: "API Key",
        save: "Save",
        errorNoFile: "Please select a file first.",
        errorUploadFailed: "Failed to read the file.",
        errorVideoLimit: "Media translation requires an OpenAI API Key.",
        errorLargeFile: "This file is too large to process directly in the browser. Please use files under 100MB to avoid crashing.",
        completed: "Translation Completed!",
        featuresTitle: "Features & Capabilities",
        tabTranslator: "Translator",
        tabLibrary: "Subtitle Library",
        libTitle: "Find Subtitles",
        libSubtitle: "Search and download subtitles for any Movie or TV Series.",
        searchPlaceholder: "e.g. Breaking Bad, Inception...",
        searchBtn: "Search",
        searching: "Searching Database...",
        errorNoOsKey: "Please enter your OpenSubtitles API Key in Settings.",
        errorSearchFailed: "Failed to fetch subtitles. Please check your API Key or try again.",
        noResults: "No subtitles found for this search.",
        downloading: "Downloading...",
        tabDiscover: "Discover",
        discTitle: "Discover Movies & TV",
        discSubtitle: "Explore trending media, read details, and watch trailers.",
        errorNoTmdbKey: "Please enter your TMDB API Key in Settings.",
        feat1: "✅ Subtitle Translation: Select SRT or VTT files to translate them instantly for free.",
        feat2: "✅ Video to Subtitles: Upload any Video file to automatically extract audio and generate subtitles (Requires OpenAI API Key).",
        feat3: "✅ Audio to Subtitles: Upload MP3, WAV, or other audio files to convert speech to translated subtitles.",
        feat4: "✅ ChatGPT AI Powered: Switch to OpenAI in settings for human-like translation accuracy."
    },
    si: {
        navTitle: "SubTranslator Pro",
        mainTitle: "ඔබගේ උපසිරැසි පරිවර්තනය කරන්න",
        mainSubtitle: "ආරම්භ කිරීම සඳහා SRT, VTT, Audio හෝ Video ගොනුවක් upload කරන්න.",
        dropTitle: "පරිවර්තනය සඳහා ගොනුවක් තෝරන්න",
        dropDesc: "ඔබගේ පරිගණකයෙන් ලබා දීමට ඉහත බොත්තම Click කරන්න",
        translateTo: "පරිවර්තනය කළ යුතු භාෂාව",
        btnTranslate: "පරිවර්තනය අරඹන්න",
        translating: "පරිවර්තනය වෙමින් පවතී...",
        settings: "සැකසුම්",
        appLang: "App එකේ භාෂාව",
        apiProvider: "පරිවර්තන සේවාව (Provider)",
        apiKey: "API Key එක",
        save: "සුරකින්න (Save)",
        errorNoFile: "කරුණාකර පළමුව ගොනුවක් (file) තෝරන්න.",
        errorUploadFailed: "ගොනුව කියවීම අසාර්ථක විය.",
        errorVideoLimit: "වීඩියෝ/ශ්‍රව්‍ය පරිවර්තනය සඳහා OpenAI API Key එකක් අවශ්‍ය වේ.",
        errorLargeFile: "මෙම ගොනුව Browser එක තුළ ක්‍රියාවලියට භාජනය කිරීමට විශාල වැඩිය. කරුණාකර 100MB ට අඩු ගොනුවක් භාවිතා කරන්න.",
        completed: "පරිවර්තනය සම්පූර්ණයි!",
        featuresTitle: "මෙම App එකෙහි පහසුකම්",
        tabTranslator: "පරිවර්තකය",
        tabLibrary: "උපසිරැසි පුස්තකාලය",
        libTitle: "උපසිරැසි සොයන්න",
        libSubtitle: "ඕනෑම චිත්‍රපටයක් හෝ TV කතාමාලාවක් සඳහා උපසිරැසි සොයා භාගත (Download) කරගන්න.",
        searchPlaceholder: "උදා: Breaking Bad, Inception...",
        searchBtn: "සොයන්න",
        searching: "දත්ත ගබඩාව පරීක්ෂා කරමින්...",
        errorNoOsKey: "කරුණාකර Settings වල OpenSubtitles API Key එක ලබා දෙන්න.",
        errorSearchFailed: "උපසිරැසි සෙවීම අසාර්ථක විය. ඔබගේ API Key එක පරීක්ෂා කරන්න.",
        noResults: "මෙම නමට අදාල උපසිරැසි කිසිවක් හමු නොවුණි.",
        downloading: "භාගත වෙමින් පවතී (Downloading)...",
        tabDiscover: "සොයාගන්න",
        discTitle: "චිත්‍රපට සහ කතාමාලා",
        discSubtitle: "නව චිත්‍රපට සහ කතාමාලා වල තොරතුරු කියවා පූර්ව ප්‍රචාරක පට නරඹන්න.",
        errorNoTmdbKey: "කරුණාකර Settings වල TMDB API Key එක ලබා දෙන්න.",
        feat1: "✅ Subtitle පරිවර්තනය: SRT හෝ VTT ගොනු තෝරා දී නොමිලේම ක්ෂණිකව පරිවර්තනය කරගන්න.",
        feat2: "✅ Video මඟින් Subtitles: ඕනෑම Video එකක් ලබා දී එයින් ශබ්දය වෙන් කර ස්වයංක්‍රීයව Subtitle එක සාදාගන්න.",
        feat3: "✅ Audio මඟින් Subtitles: MP3, WAV වැනි Audio ගොනු ලබා දී ඒවායේ කතා කරන දේවල් ද Subtitles බවට පත් කරගන්න.",
        feat4: "✅ ChatGPT AI බලය: මිනිසෙකු මෙන් නිවැරදි පරිවර්තනයක් සඳහා Settings හරහා OpenAI වෙත මාරු වන්න."
    }
};

// Extensive Language List (A-Z)
const languages = {
    "af": "Afrikaans", "sq": "Albanian", "am": "Amharic", "ar": "Arabic", "hy": "Armenian", "az": "Azerbaijani",
    "eu": "Basque", "be": "Belarusian", "bn": "Bengali", "bs": "Bosnian", "bg": "Bulgarian", "ca": "Catalan",
    "ceb": "Cebuano", "ny": "Chichewa", "zh-CN": "Chinese (Simplified)", "zh-TW": "Chinese (Traditional)", "co": "Corsican", "hr": "Croatian",
    "cs": "Czech", "da": "Danish", "nl": "Dutch", "en": "English", "eo": "Esperanto", "et": "Estonian",
    "tl": "Filipino", "fi": "Finnish", "fr": "French", "fy": "Frisian", "gl": "Galician", "ka": "Georgian",
    "de": "German", "el": "Greek", "gu": "Gujarati", "ht": "Haitian Creole", "ha": "Hausa", "haw": "Hawaiian",
    "iw": "Hebrew", "hi": "Hindi", "hmn": "Hmong", "hu": "Hungarian", "is": "Icelandic", "ig": "Igbo",
    "id": "Indonesian", "ga": "Irish", "it": "Italian", "ja": "Japanese", "jw": "Javanese", "kn": "Kannada",
    "kk": "Kazakh", "km": "Khmer", "ko": "Korean", "ku": "Kurdish (Kurmanji)", "ky": "Kyrgyz", "lo": "Lao",
    "la": "Latin", "lv": "Latvian", "lt": "Lithuanian", "lb": "Luxembourgish", "mk": "Macedonian", "mg": "Malagasy",
    "ms": "Malay", "ml": "Malayalam", "mt": "Maltese", "mi": "Maori", "mr": "Marathi", "mn": "Mongolian",
    "my": "Myanmar (Burmese)", "ne": "Nepali", "no": "Norwegian", "ps": "Pashto", "fa": "Persian", "pl": "Polish",
    "pt": "Portuguese", "pa": "Punjabi", "ro": "Romanian", "ru": "Russian", "sm": "Samoan", "gd": "Scots Gaelic",
    "sr": "Serbian", "st": "Sesotho", "sn": "Shona", "sd": "Sindhi", "si": "Sinhala", "sk": "Slovak",
    "sl": "Slovenian", "so": "Somali", "es": "Spanish", "su": "Sundanese", "sw": "Swahili", "sv": "Swedish",
    "tg": "Tajik", "ta": "Tamil", "te": "Telugu", "th": "Thai", "tr": "Turkish", "uk": "Ukrainian",
    "ur": "Urdu", "uz": "Uzbek", "vi": "Vietnamese", "cy": "Welsh", "xh": "Xhosa", "yi": "Yiddish",
    "yo": "Yoruba", "zu": "Zulu"
};

let currentAppLang = 'en';
let selectedFile = null;

// DOM Elements
const uploadWrapper = document.getElementById('upload-wrapper');
const selectFileBtn = document.getElementById('select-file-btn');
const fileInput = document.getElementById('file-input');
const fileInfo = document.getElementById('file-info');
const fileNameDisplay = document.getElementById('file-name');
const removeFileBtn = document.getElementById('remove-file-btn');
const translateBtn = document.getElementById('translate-btn');
const targetLanguageSelect = document.getElementById('target-language');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const apiProviderSelect = document.getElementById('api-provider');
const apiKeyGroup = document.getElementById('api-key-group');
const apiKeyInput = document.getElementById('api-key-input');
const osKeyInput = document.getElementById('os-key-input');
const tmdbKeyInput = document.getElementById('tmdb-key-input');
const appLanguageSelect = document.getElementById('app-language');
const progressSection = document.getElementById('progress-section');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

// Tabs & Library Elements
const tabTranslator = document.getElementById('tab-translator');
const tabLibrary = document.getElementById('tab-library');
const tabDiscover = document.getElementById('tab-discover');
const sectionTranslator = document.getElementById('section-translator');
const sectionLibrary = document.getElementById('section-library');
const sectionDiscover = document.getElementById('section-discover');
const featuresContainer = document.getElementById('features-container');

const subSearchInput = document.getElementById('sub-search-input');
const subSearchBtn = document.getElementById('sub-search-btn');
const subResultsGrid = document.getElementById('sub-results-grid');
const libLoading = document.getElementById('lib-loading');
const libError = document.getElementById('lib-error');
const libErrorText = document.getElementById('lib-error-text');

// Discover Elements
const discSearchInput = document.getElementById('disc-search-input');
const discSearchBtn = document.getElementById('disc-search-btn');
const discResultsGrid = document.getElementById('disc-results-grid');
const discLoading = document.getElementById('disc-loading');
const discError = document.getElementById('disc-error');
const discErrorText = document.getElementById('disc-error-text');

const movieModal = document.getElementById('movie-modal');
const closeMovieModalBtn = document.querySelector('.close-movie-modal');
const movieTrailerFrame = document.getElementById('movie-trailer-frame');
const movieTrailerContainer = document.getElementById('movie-trailer-container');
const moviePosterImg = document.getElementById('movie-poster-img');
const movieModalTitle = document.getElementById('modal-movie-title');
const movieOverview = document.getElementById('movie-overview');
const movieRating = document.getElementById('movie-rating');
const movieRelease = document.getElementById('movie-release');

// Initialize App
function init() {
    populateLanguageDropdown();
    loadSettings();
    updateLocalization();
    setupEventListeners();
}

function populateLanguageDropdown() {
    targetLanguageSelect.innerHTML = '';
    appLanguageSelect.innerHTML = '';
    
    // Sort languages alphabetically by name
    const sortedLangs = Object.entries(languages).sort((a, b) => a[1].localeCompare(b[1]));
    
    sortedLangs.forEach(([code, name]) => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = name;
        if (code === 'si') option.selected = true; // Default to Sinhala
        targetLanguageSelect.appendChild(option);

        const appOption = document.createElement('option');
        appOption.value = code;
        appOption.textContent = name;
        // The selected app lang will be set after loadSettings()
        appLanguageSelect.appendChild(appOption);
    });
}

function loadSettings() {
    const savedAppLang = localStorage.getItem('appLang') || 'en';
    const savedProvider = localStorage.getItem('apiProvider') || 'free';
    const savedKey = localStorage.getItem('apiKey') || '';
    const savedOsKey = localStorage.getItem('osKey') || '';
    const savedTmdbKey = localStorage.getItem('tmdbKey') || '';

    currentAppLang = savedAppLang;
    appLanguageSelect.value = savedAppLang;
    apiProviderSelect.value = savedProvider;
    apiKeyInput.value = savedKey;
    if(osKeyInput) osKeyInput.value = savedOsKey;
    if(tmdbKeyInput) tmdbKeyInput.value = savedTmdbKey;

    if (savedProvider === 'openai') {
        apiKeyGroup.classList.remove('hidden');
    }
}

async function updateLocalization() {
    let t = translations[currentAppLang];
    
    // Dynamically translate UI if translation doesn't exist
    if (!t) {
        t = { ...translations['en'] };
        const keys = Object.keys(t);
        const textToTranslate = keys.map(k => t[k]).join('\n');
        
        try {
            const translatedLines = await translateWithFreeAPI(textToTranslate, currentAppLang);
            if (translatedLines && translatedLines.length >= keys.length) {
                keys.forEach((k, index) => {
                    t[k] = translatedLines[index] || t[k];
                });
                translations[currentAppLang] = t; // Cache it
            }
        } catch (e) {
            console.error("Failed to translate UI dynamically", e);
        }
    }

    document.getElementById('nav-title').textContent = t.navTitle;
    document.getElementById('main-title').textContent = t.mainTitle;
    document.getElementById('main-subtitle').textContent = t.mainSubtitle;
    
    const dropTitle = document.getElementById('drop-title');
    if (dropTitle) dropTitle.textContent = t.dropTitle;
    const dropDesc = document.getElementById('drop-desc');
    if (dropDesc) dropDesc.textContent = t.dropDesc;
    const btnSelect = document.getElementById('btn-select-file');
    if (btnSelect) btnSelect.textContent = currentAppLang === 'si' ? 'ගොනු තෝරන්න' : 'Browse Files';

    document.getElementById('label-target-lang').textContent = t.translateTo;
    document.getElementById('btn-translate-text').textContent = t.btnTranslate;
    document.getElementById('modal-settings-title').textContent = t.settings;
    document.getElementById('label-app-lang').textContent = t.appLang;
    document.getElementById('label-api-provider').textContent = t.apiProvider;
    document.getElementById('label-api-key').textContent = t.apiKey;
    saveSettingsBtn.textContent = t.save;
    
    // Library Localization
    if(document.getElementById('text-tab-translator')) document.getElementById('text-tab-translator').textContent = t.tabTranslator;
    if(document.getElementById('text-tab-library')) document.getElementById('text-tab-library').textContent = t.tabLibrary;
    if(document.getElementById('text-tab-discover')) document.getElementById('text-tab-discover').textContent = t.tabDiscover;
    if(document.getElementById('lib-title')) document.getElementById('lib-title').textContent = t.libTitle;
    if(document.getElementById('lib-subtitle')) document.getElementById('lib-subtitle').textContent = t.libSubtitle;
    if(document.getElementById('disc-title')) document.getElementById('disc-title').textContent = t.discTitle;
    if(document.getElementById('disc-subtitle')) document.getElementById('disc-subtitle').textContent = t.discSubtitle;
    if(subSearchInput) subSearchInput.placeholder = t.searchPlaceholder;
    if(subSearchBtn) subSearchBtn.textContent = t.searchBtn;
    if(discSearchBtn) discSearchBtn.textContent = t.searchBtn;
    if(document.getElementById('lib-searching-text')) document.getElementById('lib-searching-text').textContent = t.searching;

    // Features
    const fTitle = document.getElementById('features-title');
    if (fTitle) {
        fTitle.textContent = t.featuresTitle;
        document.getElementById('feat1').innerHTML = t.feat1;
        document.getElementById('feat2').innerHTML = t.feat2;
        document.getElementById('feat3').innerHTML = t.feat3;
        document.getElementById('feat4').innerHTML = t.feat4;
    }
}

function setupEventListeners() {
    // Settings Modal
    settingsBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
    closeModalBtns.forEach(btn => btn.addEventListener('click', () => settingsModal.classList.add('hidden')));
    
    apiProviderSelect.addEventListener('change', (e) => {
        if (e.target.value === 'openai') {
            apiKeyGroup.classList.remove('hidden');
        } else {
            apiKeyGroup.classList.add('hidden');
        }
    });

    saveSettingsBtn.addEventListener('click', () => {
        currentAppLang = appLanguageSelect.value;
        localStorage.setItem('appLang', currentAppLang);
        localStorage.setItem('apiProvider', apiProviderSelect.value);
        localStorage.setItem('apiKey', apiKeyInput.value);
        if(osKeyInput) localStorage.setItem('osKey', osKeyInput.value);
        if(tmdbKeyInput) localStorage.setItem('tmdbKey', tmdbKeyInput.value);
        updateLocalization();
        settingsModal.classList.add('hidden');
    });

    // Tab Switching
    if (tabTranslator && tabLibrary && tabDiscover) {
        tabTranslator.addEventListener('click', () => switchTab('translator'));
        tabLibrary.addEventListener('click', () => switchTab('library'));
        tabDiscover.addEventListener('click', () => switchTab('discover'));
    }

    // Discover Modal Close
    if (closeMovieModalBtn) {
        closeMovieModalBtn.addEventListener('click', () => {
            movieModal.classList.add('hidden');
            movieTrailerFrame.src = ""; // Stop video playback
        });
    }

    // Subtitle Search
    if (subSearchBtn) {
        subSearchBtn.addEventListener('click', () => {
            const query = subSearchInput.value.trim();
            if (query) searchSubtitles(query);
        });
        subSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') subSearchBtn.click();
        });
    }

    // Discover Search
    if (discSearchBtn) {
        discSearchBtn.addEventListener('click', () => {
            const query = discSearchInput.value.trim();
            if (query) searchDiscover(query);
            else loadTrending();
        });
        discSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') discSearchBtn.click();
        });
    }

    // Drag and drop events
    if (uploadWrapper) {
        uploadWrapper.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadWrapper.classList.add('dragover');
        });

        uploadWrapper.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadWrapper.classList.remove('dragover');
        });

        uploadWrapper.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadWrapper.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                handleFileSelect(e.dataTransfer.files[0]);
            }
        });
    }

    // Button Click
    selectFileBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelect(e.target.files[0]);
        }
    });

    removeFileBtn.addEventListener('click', () => {
        selectedFile = null;
        fileInput.value = '';
        uploadWrapper.classList.remove('hidden');
        fileInfo.classList.add('hidden');
        translateBtn.disabled = true;
    });

    translateBtn.addEventListener('click', startTranslation);
}

function handleFileSelect(file) {
    const validExtensions = ['.srt', '.vtt', '.mp4', '.mkv', '.avi', '.mov', '.mp3', '.wav', '.m4a', '.aac', '.ogg'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (validExtensions.includes(ext)) {
        selectedFile = file;
        fileNameDisplay.textContent = file.name;
        uploadWrapper.classList.add('hidden');
        fileInfo.classList.remove('hidden');
        translateBtn.disabled = false;
    } else {
        alert("Invalid file format. Please upload SRT, VTT, Audio, or a Video file.");
    }
}

// ----------------------------------------------------
// Core Translation Logic
// ----------------------------------------------------

async function startTranslation() {
    if (!selectedFile) return;

    const targetLang = targetLanguageSelect.value;
    const isMedia = selectedFile.type.startsWith('video/') || selectedFile.type.startsWith('audio/') ||
                    ['.mp4', '.mkv', '.avi', '.mov', '.mp3', '.wav', '.m4a', '.aac', '.ogg'].some(ext => selectedFile.name.toLowerCase().endsWith(ext));

    // File size safety check for media files to avoid memory crash
    if (isMedia && selectedFile.size > 100 * 1024 * 1024) { // 100MB
        alert(translations[currentAppLang].errorLargeFile || "File too large (>100MB). Browser may crash. Please use smaller files.");
        return;
    }

    translateBtn.disabled = true;
    progressSection.classList.remove('hidden');
    updateProgress(0, translations[currentAppLang].translating);

        try {
        let textContent = '';
        
        if (isMedia) {
            const provider = localStorage.getItem('apiProvider');
            if (provider !== 'openai' || !localStorage.getItem('apiKey')) {
                throw new Error(translations[currentAppLang].errorVideoLimit);
            }
            updateProgress(10, "Extracting audio/sending to AI...");
            textContent = await transcribeVideo(selectedFile, targetLang);
        } else {
            textContent = await readFileAsText(selectedFile);
        }

        updateProgress(20, "Parsing Subtitles...");
        const blocks = parseSubtitles(textContent, selectedFile.name.endsWith('.vtt'));
        
        await translateBlocks(blocks, targetLang);
        
        updateProgress(90, "Generating File...");
        const newExt = selectedFile.name.endsWith('.vtt') ? '.vtt' : '.srt';
        const newFileName = selectedFile.name.substring(0, selectedFile.name.lastIndexOf('.')) + `_${targetLang}${newExt}`;
        
        const finalContent = buildSubtitleFile(blocks, newExt === '.vtt');
        downloadFile(finalContent, newFileName);
        
        updateProgress(100, translations[currentAppLang].completed);
        
        setTimeout(() => {
            progressSection.classList.add('hidden');
            translateBtn.disabled = false;
        }, 3000);

    } catch (err) {
        alert("Error: " + err.message);
        progressSection.classList.add('hidden');
        translateBtn.disabled = false;
    }
}

function updateProgress(percent, text) {
    progressBar.style.width = `${percent}%`;
    progressText.textContent = `${text} ${Math.floor(percent)}%`;
}

function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error(translations[currentAppLang].errorUploadFailed));
        reader.readAsText(file);
    });
}

// Basic SRT/VTT parser
function parseSubtitles(text, isVtt) {
    const lines = text.split(/\r?\n/);
    const blocks = [];
    let currentBlock = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Skip VTT header
        if (isVtt && line === 'WEBVTT') continue;

        // Start of a new block (Index or Timestamp)
        if (line === '' && currentBlock) {
            blocks.push(currentBlock);
            currentBlock = null;
            continue;
        }

        // Match timestamps
        if (line.includes('-->')) {
            if (!currentBlock) currentBlock = { id: '', textLines: [] };
            currentBlock.timestamp = line;
        } else if (!currentBlock) {
            // Might be an ID
            if (/^\d+$/.test(line)) {
                currentBlock = { id: line, textLines: [] };
            }
        } else if (currentBlock.timestamp) {
            // It's text
            currentBlock.textLines.push(line);
        }
    }
    
    if (currentBlock) blocks.push(currentBlock);
    return blocks;
}

function buildSubtitleFile(blocks, isVtt) {
    let out = isVtt ? 'WEBVTT\n\n' : '';
    blocks.forEach((b, index) => {
        if (!isVtt) out += `${index + 1}\n`;
        else if (b.id) out += `${b.id}\n`;
        
        out += `${b.timestamp}\n`;
        out += b.textLines.join('\n') + '\n\n';
    });
    return out;
}

// ----------------------------------------------------
// Translation API integration
// ----------------------------------------------------
async function translateBlocks(blocks, targetLang) {
    const provider = localStorage.getItem('apiProvider') || 'free';
    const apiKey = localStorage.getItem('apiKey');

    const totalBlocks = blocks.length;
    let completed = 0;
    
    // Process in batches to massively speed up translation
    const batchSize = 30;

    for (let i = 0; i < blocks.length; i += batchSize) {
        const batch = blocks.slice(i, i + batchSize);
        // Use double newline as delimiter (Google Translate preserves paragraph breaks)
        const delimiter = '\n\n';
        
        const batchTexts = batch.map(b => b.textLines.join('\n'));
        const textToTranslate = batchTexts.join(delimiter);
        
        try {
            let translatedLines = [];
            if (provider === 'openai' && apiKey) {
                translatedLines = await translateWithOpenAI(textToTranslate, targetLang, apiKey);
            } else {
                translatedLines = await translateWithFreeAPI(textToTranslate, targetLang);
            }
            
            // Reconstruct translated blocks
            const translatedTextStr = translatedLines.join('\n');
            const translatedBatch = translatedTextStr.split(/\n\s*\n/);
            
            for (let j = 0; j < Math.min(batch.length, translatedBatch.length); j++) {
                if (translatedBatch[j] && translatedBatch[j].trim() !== '') {
                    // Only overwrite if we got valid translation
                    batch[j].textLines = translatedBatch[j].split('\n').filter(l => l.trim() !== '');
                }
            }
        } catch (e) {
            console.error("Translation error at batch", i, e);
        }

        completed += batch.length;
        updateProgress(20 + (completed / totalBlocks) * 70, "Translating Subtitles...");
        
        if (provider !== 'openai') {
            await new Promise(r => setTimeout(r, 400)); // Small delay between large batches
        }
    }
}

async function translateWithFreeAPI(text, targetLang) {
    // Using Google Translate free endpoint with POST to avoid URL length limits (HTTP 414)
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t`;
    
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `q=${encodeURIComponent(text)}`
    });
    
    const data = await res.json();
    
    if (data && data[0]) {
        // data[0] contains an array of translated segments
        let translatedText = '';
        data[0].forEach(segment => {
            if (segment[0]) translatedText += segment[0];
        });
        return translatedText.split('\n');
    }
    return text.split('\n');
}

async function translateWithOpenAI(text, targetLang, apiKey) {
    const langName = languages[targetLang];
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{
                role: "system", 
                content: `You are a subtitle translator. Translate the given text accurately to ${langName}. Preserve newlines.`
            }, {
                role: "user",
                content: text
            }]
        })
    });
    
    if (!res.ok) throw new Error("OpenAI API Error");
    const data = await res.json();
    return data.choices[0].message.content.split('\n');
}

// ----------------------------------------------------
// Video to Subtitle Simulation (Requires Backend/WASM normally)
// ----------------------------------------------------
async function transcribeVideo(file, targetLang) {
    const apiKey = localStorage.getItem('apiKey');
    if (!apiKey) {
        throw new Error("OpenAI API Key is required to generate subtitles from a video.");
    }

    updateProgress(5, "Decoding audio from file...");

    // Step 1: Decode the full audio buffer from the file
    const arrayBuffer = await file.arrayBuffer();
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const fullAudioBuffer = await new Promise((resolve, reject) => {
        try {
            audioCtx.decodeAudioData(arrayBuffer, resolve, reject);
        } catch (e) { reject(e); }
    });

    if (!fullAudioBuffer) throw new Error("Browser could not decode audio from this file.");

    const targetSampleRate = 16000;
    const CHUNK_SEC = 600; // 10 minutes per chunk = ~19MB max
    const totalDuration = fullAudioBuffer.duration;
    const numChunks = Math.ceil(totalDuration / CHUNK_SEC);

    let allSrtParts = [];
    let globalOffsetSec = 0;
    let globalSubIndex = 1;

    for (let ci = 0; ci < numChunks; ci++) {
        const startSec = ci * CHUNK_SEC;
        const endSec   = Math.min(startSec + CHUNK_SEC, totalDuration);
        const chunkLen = Math.max(1, Math.ceil((endSec - startSec) * targetSampleRate));

        updateProgress(
            5 + Math.round((ci / numChunks) * 60),
            `Transcribing chunk ${ci + 1} / ${numChunks}  (${Math.round(startSec / 60)}–${Math.round(endSec / 60)} min)...`
        );

        // Step 2: Render this slice to 16 kHz mono WAV
        const OffCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        const offCtx = new OffCtx(1, chunkLen, targetSampleRate);
        const src = offCtx.createBufferSource();
        src.buffer = fullAudioBuffer;
        src.connect(offCtx.destination);
        src.start(0, startSec, endSec - startSec);
        const rendered = await offCtx.startRendering();
        const wavBlob  = audioBufferToWavBlob(rendered);

        // Step 3: Upload chunk to Whisper
        const fd = new FormData();
        fd.append("file", wavBlob, `chunk${ci}.wav`);
        fd.append("model", "whisper-1");
        fd.append("response_format", "srt");

        const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${apiKey}` },
            body: fd
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error ? err.error.message : `Whisper error on chunk ${ci + 1}`);
        }

        const chunkSrt = await res.text();

        // Step 4: Offset timestamps so all chunks merge seamlessly
        const adjusted = offsetSrtTimestamps(chunkSrt, globalOffsetSec, globalSubIndex);
        allSrtParts.push(adjusted.srt);
        globalSubIndex  = adjusted.nextIndex;
        globalOffsetSec = endSec;
    }

    updateProgress(70, "Merging all chunks...");
    return allSrtParts.join('\n');
}

/** Add timeOffsetSec to every SRT timestamp and renumber from startIndex. */
function offsetSrtTimestamps(srtText, timeOffsetSec, startIndex) {
    const toSec = ts => {
        const [h, m, s] = ts.replace(',', '.').split(':');
        return +h * 3600 + +m * 60 + +s;
    };
    const toTs = sec => {
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = (sec % 60).toFixed(3).replace('.', ',').padStart(6, '0');
        return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${s}`;
    };

    let result = '';
    let idx = startIndex;
    for (const block of srtText.trim().split(/\n\s*\n/)) {
        const lines = block.trim().split('\n');
        if (lines.length < 3) continue;
        const tsParts = lines[1].split(' --> ');
        if (tsParts.length < 2) continue;
        const newStart = toTs(toSec(tsParts[0].trim()) + timeOffsetSec);
        const newEnd   = toTs(toSec(tsParts[1].trim()) + timeOffsetSec);
        const text     = lines.slice(2).join('\n');
        result += `${idx}\n${newStart} --> ${newEnd}\n${text}\n\n`;
        idx++;
    }
    return { srt: result, nextIndex: idx };
}

async function extractAudioWav(file) {
    const arrayBuffer = await file.arrayBuffer();
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const audioBuffer = await new Promise((resolve, reject) => {
        try { audioCtx.decodeAudioData(arrayBuffer, resolve, reject); }
        catch (e) { reject(e); }
    });
    if (!audioBuffer) throw new Error("Browser could not decode the audio data from this file.");
    const targetSampleRate = 16000;
    const length = Math.max(1, Math.ceil(audioBuffer.duration * targetSampleRate));
    const OffCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const offCtx = new OffCtx(1, length, targetSampleRate);
    const source = offCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(offCtx.destination);
    source.start();
    return audioBufferToWavBlob(await offCtx.startRendering());
}

function audioBufferToWavBlob(buffer) {
    const numChannels = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const format = 1; // PCM
    const bitDepth = 16;
    
    const result = numChannels === 1 ? buffer.getChannelData(0) : (() => {
        const res = new Float32Array(buffer.length * numChannels);
        for (let channel = 0; channel < numChannels; channel++) {
            const channelData = buffer.getChannelData(channel);
            for (let i = 0; i < buffer.length; i++) {
                res[i * numChannels + channel] = channelData[i];
            }
        }
        return res;
    })();
    
    const dataLength = result.length * (bitDepth / 8);
    const bufferArray = new ArrayBuffer(44 + dataLength);
    const view = new DataView(bufferArray);
    
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + dataLength, true);
    writeString(view, 8, 'WAVE');
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, format, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numChannels * (bitDepth / 8), true);
    view.setUint16(32, numChannels * (bitDepth / 8), true);
    view.setUint16(34, bitDepth, true);
    writeString(view, 36, 'data');
    view.setUint32(40, dataLength, true);
    
    let offset = 44;
    for (let i = 0; i < result.length; i++, offset += 2) {
        let s = Math.max(-1, Math.min(1, result[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    
    return new Blob([view], { type: 'audio/wav' });
}

function writeString(view, offset, string) {
    for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
    }
}

function downloadFile(content, filename) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ----------------------------------------------------
// Subtitle Library Logic
// ----------------------------------------------------

function switchTab(tabName) {
    // Reset all tabs
    tabTranslator.classList.remove('active');
    tabLibrary.classList.remove('active');
    tabDiscover.classList.remove('active');
    sectionTranslator.classList.add('hidden');
    sectionLibrary.classList.add('hidden');
    sectionDiscover.classList.add('hidden');
    featuresContainer.classList.add('hidden');

    if (tabName === 'translator') {
        tabTranslator.classList.add('active');
        sectionTranslator.classList.remove('hidden');
        featuresContainer.classList.remove('hidden');
    } else if (tabName === 'library') {
        tabLibrary.classList.add('active');
        sectionLibrary.classList.remove('hidden');
    } else if (tabName === 'discover') {
        tabDiscover.classList.add('active');
        sectionDiscover.classList.remove('hidden');
        if (discResultsGrid.innerHTML.trim() === '') {
            loadTrending();
        }
    }
}

async function searchSubtitles(query) {
    const osKey = localStorage.getItem('osKey');
    if (!osKey) {
        alert(translations[currentAppLang].errorNoOsKey || "Please enter your OpenSubtitles API Key in Settings.");
        return;
    }

    subResultsGrid.innerHTML = '';
    libError.classList.add('hidden');
    libLoading.classList.remove('hidden');
    subSearchBtn.disabled = true;

    try {
        const res = await fetch(`https://api.opensubtitles.com/api/v1/subtitles?query=${encodeURIComponent(query)}`, {
            headers: {
                'Api-Key': osKey,
                'Content-Type': 'application/json',
                'User-Agent': 'SubTranslatorPro v1.0'
            }
        });

        if (!res.ok) throw new Error("Search failed");
        
        const data = await res.json();
        
        libLoading.classList.add('hidden');
        subSearchBtn.disabled = false;

        if (data.data && data.data.length > 0) {
            renderSubtitles(data.data);
        } else {
            libErrorText.textContent = translations[currentAppLang].noResults || "No subtitles found for this search.";
            libError.classList.remove('hidden');
        }

    } catch (err) {
        console.error(err);
        libLoading.classList.add('hidden');
        subSearchBtn.disabled = false;
        libErrorText.textContent = translations[currentAppLang].errorSearchFailed || "Failed to fetch subtitles. Please check your API Key or try again.";
        libError.classList.remove('hidden');
    }
}

function renderSubtitles(subs) {
    subResultsGrid.innerHTML = '';
    
    // Group by feature details slightly to avoid overwhelming UI, just show top 20
    const topSubs = subs.slice(0, 20);

    topSubs.forEach(sub => {
        const attrs = sub.attributes;
        const feature = attrs.feature_details;
        const title = feature ? feature.movie_name || feature.title : attrs.release;
        const year = feature ? feature.year : '';
        const lang = attrs.language;
        const fileId = attrs.files[0]?.file_id;
        const fileName = attrs.files[0]?.file_name || `${title}_${lang}.srt`;

        if (!fileId) return;

        const card = document.createElement('div');
        card.className = 'sub-card';
        card.innerHTML = `
            <div class="sub-header">
                <span class="sub-title">${title} ${year ? `(${year})` : ''}</span>
                <div class="sub-meta">
                    <span class="sub-lang-badge">${lang.toUpperCase()}</span>
                    <span>${attrs.download_count} DLs</span>
                </div>
            </div>
            <button class="sub-dl-btn" onclick="downloadLibrarySubtitle(${fileId}, '${fileName.replace(/'/g, "\\'")}')">
                <i class="ph ph-download-simple"></i> Download
            </button>
        `;
        subResultsGrid.appendChild(card);
    });
}

async function downloadLibrarySubtitle(fileId, filename) {
    const osKey = localStorage.getItem('osKey');
    if (!osKey) return;

    try {
        const btn = event.currentTarget;
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class="ph ph-spinner ph-spin"></i>`;
        btn.disabled = true;

        const res = await fetch('https://api.opensubtitles.com/api/v1/download', {
            method: 'POST',
            headers: {
                'Api-Key': osKey,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'SubTranslatorPro v1.0'
            },
            body: JSON.stringify({ file_id: fileId })
        });

        if (!res.ok) throw new Error("Download request failed");

        const data = await res.json();
        
        if (data.link) {
            // Download the file directly from the provided link
            const a = document.createElement('a');
            a.href = data.link;
            a.download = filename;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }

        btn.innerHTML = originalText;
        btn.disabled = false;

    } catch (err) {
        console.error("Download error:", err);
        alert("Failed to download subtitle. Your free API limit might be reached.");
        const btn = event.currentTarget;
        btn.innerHTML = `<i class="ph ph-download-simple"></i> Download`;
        btn.disabled = false;
    }
}

// Start
init();

// ----------------------------------------------------
// Discover (TMDB) Logic
// ----------------------------------------------------

async function loadTrending() {
    const tmdbKey = localStorage.getItem('tmdbKey');
    if (!tmdbKey) return; // Silent fail if no key, wait for search

    discError.classList.add('hidden');
    discLoading.classList.remove('hidden');

    try {
        const res = await fetch(`https://api.themoviedb.org/3/trending/all/day?api_key=${tmdbKey}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        renderDiscover(data.results);
    } catch (e) {
        console.error("TMDB load failed:", e);
    } finally {
        discLoading.classList.add('hidden');
    }
}

async function searchDiscover(query) {
    const tmdbKey = localStorage.getItem('tmdbKey');
    if (!tmdbKey) {
        alert(translations[currentAppLang].errorNoTmdbKey || "Please enter your TMDB API Key in Settings.");
        return;
    }

    discResultsGrid.innerHTML = '';
    discError.classList.add('hidden');
    discLoading.classList.remove('hidden');
    discSearchBtn.disabled = true;

    try {
        const res = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${tmdbKey}&query=${encodeURIComponent(query)}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        
        if (data.results && data.results.length > 0) {
            renderDiscover(data.results);
        } else {
            discErrorText.textContent = translations[currentAppLang].noResults || "No results found.";
            discError.classList.remove('hidden');
        }
    } catch (err) {
        console.error(err);
        discErrorText.textContent = "Search failed. Check your TMDB API Key.";
        discError.classList.remove('hidden');
    } finally {
        discLoading.classList.add('hidden');
        discSearchBtn.disabled = false;
    }
}

function renderDiscover(items) {
    discResultsGrid.innerHTML = '';
    
    // Filter out people, we only want movies/tv
    const media = items.filter(i => i.media_type === 'movie' || i.media_type === 'tv');

    media.forEach(item => {
        const title = item.title || item.name;
        const date = item.release_date || item.first_air_date || '';
        const year = date ? date.split('-')[0] : '';
        const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster';
        const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
        const type = item.media_type;

        const card = document.createElement('div');
        card.className = 'movie-card';
        card.onclick = () => openMovieDetails(item.id, type);
        card.innerHTML = `
            <img src="${poster}" loading="lazy" alt="${title}">
            <div class="movie-info">
                <div class="movie-title">${title}</div>
                <div class="movie-meta">
                    <span>${year}</span>
                    <span class="movie-rating"><i class="ph-fill ph-star"></i> ${rating}</span>
                </div>
            </div>
        `;
        discResultsGrid.appendChild(card);
    });
}

async function openMovieDetails(id, type) {
    const tmdbKey = localStorage.getItem('tmdbKey');
    if (!tmdbKey) return;

    movieModal.classList.remove('hidden');
    movieTrailerContainer.classList.add('hidden');
    movieTrailerFrame.src = "";
    
    // Set a loading state
    movieModalTitle.textContent = "Loading...";
    movieOverview.textContent = "";

    try {
        const res = await fetch(`https://api.themoviedb.org/3/${type}/${id}?api_key=${tmdbKey}&append_to_response=videos`);
        if (!res.ok) throw new Error();
        const data = await res.json();

        movieModalTitle.textContent = data.title || data.name;
        movieOverview.textContent = data.overview || "No overview available.";
        movieRating.innerHTML = `<i class="ph-fill ph-star"></i> ${data.vote_average.toFixed(1)}`;
        movieRelease.textContent = data.release_date || data.first_air_date || "Unknown Date";
        moviePosterImg.src = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster';

        // Find YouTube trailer
        if (data.videos && data.videos.results) {
            const trailer = data.videos.results.find(v => v.site === 'YouTube' && v.type === 'Trailer');
            if (trailer) {
                movieTrailerFrame.src = `https://www.youtube.com/embed/${trailer.key}`;
                movieTrailerContainer.classList.remove('hidden');
            }
        }
    } catch (e) {
        console.error("Failed to fetch details:", e);
        movieOverview.textContent = "Error loading details.";
    }
}

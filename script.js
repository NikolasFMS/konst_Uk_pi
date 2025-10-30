let selectedFiles = [];
let processedImages = [];

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const processBtn = document.getElementById('processBtn');
const downloadBtn = document.getElementById('downloadBtn');
const previewArea = document.getElementById('previewArea');
const previewGrid = document.getElementById('previewGrid');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const processedCountEl = document.getElementById('processedCount');
const totalCountEl = document.getElementById('totalCount');
const speedCountEl = document.getElementById('speedCount');

// Настройка обработчиков для параметров
const setupParamToggle = (checkboxId, paramsId, cardId) => {
    const checkbox = document.getElementById(checkboxId);
    const params = document.getElementById(paramsId);
    const card = document.getElementById(cardId);
    
    checkbox.addEventListener('change', (e) => {
        params.style.display = e.target.checked ? 'block' : 'none';
        card.classList.toggle('active', e.target.checked);
    });
};

setupParamToggle('enableBlur', 'blurParams', 'blurCard');
setupParamToggle('enableNoise', 'noiseParams', 'noiseCard');
setupParamToggle('enableBrightness', 'brightnessParams', 'brightnessCard');
setupParamToggle('enableRotate', 'rotateParams', 'rotateCard');
setupParamToggle('enableBorder', 'borderParams', 'borderCard');
setupParamToggle('enableCrop', 'cropParams', 'cropCard');
setupParamToggle('enableMetadata', 'metadataParams', 'metadataCard');
setupParamToggle('enableHue', 'hueParams', 'hueCard');
setupParamToggle('enableSaturation', 'saturationParams', 'saturationCard');
setupParamToggle('enableVignette', 'vignetteParams', 'vignettCard');
setupParamToggle('enableSharpen', 'sharpenParams', 'sharpenCard');
setupParamToggle('enablePixelShift', 'pixelShiftParams', 'pixelShiftCard');
setupParamToggle('enableLsb', 'lsbParams', 'lsbCard');
setupParamToggle('enableGeom', 'geomParams', 'geomCard');
setupParamToggle('enableAutoTune', 'qualityParams', 'qualityCard');
setupParamToggle('enablePerceptualMask', 'advancedMaskParams', 'advancedMaskCard');
setupParamToggle('enableBlueNoise', 'blueNoiseParams', 'blueNoiseCard');
setupParamToggle('enableSensorNoise', 'sensorNoiseParams', 'sensorNoiseCard');
setupParamToggle('enableMicroWarp', 'microWarpParams', 'microWarpCard');
setupParamToggle('enableChromaShift', 'chromaShiftParams', 'chromaShiftCard');
setupParamToggle('enableDct', 'dctParams', 'dctCard');
setupParamToggle('enableWavelet', 'wavParams', 'wavCard');
setupParamToggle('enableCRF', 'crfParams', 'crfCard');
setupParamToggle('enableCodecRandom', 'codecParams', 'codecCard');
setupParamToggle('enablePN', 'pnParams', 'pnCard');
setupParamToggle('enableHotCold', 'hotcoldParams', 'hotcoldCard');

// Для метрик не нужен param-group, поэтому просто активируем карточку
document.getElementById('enableMetrics').addEventListener('change', (e) => {
    document.getElementById('metricsCard').classList.toggle('active', e.target.checked);
});

// Обновление значений ползунков для диапазонов
const setupRangeDisplay = (rangeId, valueId) => {
    const range = document.getElementById(rangeId);
    const value = document.getElementById(valueId);
    range.addEventListener('input', (e) => {
        value.textContent = e.target.value;
    });
};

const setupRangeDisplayPair = (minId, maxId, minValueId, maxValueId) => {
    const minRange = document.getElementById(minId);
    const maxRange = document.getElementById(maxId);
    const minValue = document.getElementById(minValueId);
    const maxValue = document.getElementById(maxValueId);
    
    minRange.addEventListener('input', (e) => {
        minValue.textContent = e.target.value;
        if (parseFloat(e.target.value) > parseFloat(maxRange.value)) {
            maxRange.value = e.target.value;
            maxValue.textContent = e.target.value;
        }
    });
    
    maxRange.addEventListener('input', (e) => {
        maxValue.textContent = e.target.value;
        if (parseFloat(e.target.value) < parseFloat(minRange.value)) {
            minRange.value = e.target.value;
            minValue.textContent = e.target.value;
        }
    });
};

setupRangeDisplayPair('blurMin', 'blurMax', 'blurMinValue', 'blurMaxValue');
setupRangeDisplayPair('noiseMin', 'noiseMax', 'noiseMinValue', 'noiseMaxValue');
setupRangeDisplayPair('brightnessMin', 'brightnessMax', 'brightnessMinValue', 'brightnessMaxValue');
setupRangeDisplayPair('contrastMin', 'contrastMax', 'contrastMinValue', 'contrastMaxValue');
setupRangeDisplayPair('rotateMin', 'rotateMax', 'rotateMinValue', 'rotateMaxValue');
setupRangeDisplayPair('borderMin', 'borderMax', 'borderMinValue', 'borderMaxValue');
setupRangeDisplayPair('cropMin', 'cropMax', 'cropMinValue', 'cropMaxValue');
setupRangeDisplayPair('hueMin', 'hueMax', 'hueMinValue', 'hueMaxValue');
setupRangeDisplayPair('saturationMin', 'saturationMax', 'saturationMinValue', 'saturationMaxValue');

setupRangeDisplay('uniqueCount', 'uniqueCountValue');
setupRangeDisplay('batchSize', 'batchSizeValue');
setupRangeDisplay('metadataIntensity', 'metadataIntensityValue');
setupRangeDisplay('vignetteIntensity', 'vignetteIntensityValue');
setupRangeDisplay('sharpenIntensity', 'sharpenIntensityValue');
setupRangeDisplay('pixelShift', 'pixelShiftValue');
setupRangeDisplay('ssimMin', 'ssimMinValue');
setupRangeDisplay('psnrMin', 'psnrMinValue');
setupRangeDisplay('ahashMin', 'ahashMinValue');
setupRangeDisplay('tuneIter', 'tuneIterValue');
setupRangeDisplay('blueNoiseDensity', 'blueNoiseDensityValue');
setupRangeDisplay('sensorA', 'sensorAValue');
setupRangeDisplay('sensorB', 'sensorBValue');
setupRangeDisplay('microWarpShift', 'microWarpShiftValue');
setupRangeDisplay('chromaShift', 'chromaShiftValue');
setupRangeDisplay('dctStrength', 'dctStrengthValue');
setupRangeDisplay('wavStrength', 'wavStrengthValue');
setupRangeDisplay('crfGamma', 'crfGammaValue');
setupRangeDisplay('jpegQ', 'jpegQValue');
setupRangeDisplay('webpQ', 'webpQValue');
setupRangeDisplay('pnStrength', 'pnStrengthValue');
setupRangeDisplay('hotcoldRatio', 'hotcoldRatioValue');
setupRangeDisplay('hotcoldAmp', 'hotcoldAmpValue');
setupRangeDisplay('deltaEMax', 'deltaEMaxValue');

// Синхронизация кастомного цвета с выпадающим списком
document.getElementById('borderColorCustom').addEventListener('input', (e) => {
    document.getElementById('borderColor').value = e.target.value;
});

document.getElementById('borderColor').addEventListener('change', (e) => {
    if (e.target.value !== 'random') {
        document.getElementById('borderColorCustom').value = e.target.value;
    }
});

// Загрузка файлов
uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    selectedFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    processBtn.disabled = selectedFiles.length === 0;
    
    if (selectedFiles.length > 0) {
        uploadArea.querySelector('h3').textContent = `Выбрано файлов: ${selectedFiles.length}`;
    }
}

// Вспомогательные функции
function getRandomInRange(min, max) {
    return min + Math.random() * (max - min);
}

function getRandomColor() {
    return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
}

// Быстрая оценка фонового цвета по области изображения
function estimateBackgroundColor(img, sx, sy, sw, sh) {
    const tmp = document.createElement('canvas');
    const tw = 8, th = 8;
    tmp.width = tw; tmp.height = th;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    // Рисуем небольшую копию нужной области
    tctx.drawImage(img, sx, sy, sw, sh, 0, 0, tw, th);
    const d = tctx.getImageData(0, 0, tw, th).data;
    let r=0,g=0,b=0, n=0;
    for (let i=0;i<d.length;i+=4){ r+=d[i]; g+=d[i+1]; b+=d[i+2]; n++; }
    r=Math.round(r/n); g=Math.round(g/n); b=Math.round(b/n);
    return `rgb(${r},${g},${b})`;
}

// --- Advanced helpers ---
function seededRandom(seed) {
    // xorshift32
    let x = seed | 0;
    return () => {
        x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
        // convert to [0,1)
        return ((x >>> 0) / 4294967296);
    };
}

function gaussianRandom(rand = Math.random) {
    // Box-Muller
    let u = 0, v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function computePerceptualMaskFromImageData(imageData, width, height) {
    // grayscale luminance
    const len = width * height;
    const Y = new Float32Array(len);
    const d = imageData.data;
    for (let i = 0, p = 0; i < len; i++, p += 4) {
        Y[i] = 0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2];
    }
    // Sobel gradient magnitude
    const gxK = [-1,0,1,-2,0,2,-1,0,1];
    const gyK = [-1,-2,-1,0,0,0,1,2,1];
    const grad = new Float32Array(len);
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            let sx = 0, sy = 0;
            let k = 0;
            for (let j = -1; j <= 1; j++) {
                for (let i2 = -1; i2 <= 1; i2++) {
                    const idx = (y + j) * width + (x + i2);
                    const val = Y[idx];
                    sx += gxK[k] * val;
                    sy += gyK[k] * val;
                    k++;
                }
            }
            grad[y * width + x] = Math.sqrt(sx * sx + sy * sy);
        }
    }
    // local variance (3x3)
    const variance = new Float32Array(len);
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            let sum = 0, sum2 = 0, cnt = 0;
            for (let j = -1; j <= 1; j++) {
                for (let i2 = -1; i2 <= 1; i2++) {
                    const v = Y[(y + j) * width + (x + i2)];
                    sum += v; sum2 += v * v; cnt++;
                }
            }
            const mean = sum / cnt;
            variance[y * width + x] = Math.max(0, sum2 / cnt - mean * mean);
        }
    }
    // normalize arrays to [0,1]
    const norm = (arr) => {
        let mn = Infinity, mx = -Infinity;
        for (let i = 0; i < arr.length; i++) { if (arr[i] < mn) mn = arr[i]; if (arr[i] > mx) mx = arr[i]; }
        const out = new Float32Array(arr.length);
        const denom = mx - mn || 1;
        for (let i = 0; i < arr.length; i++) out[i] = (arr[i] - mn) / denom;
        return out;
    };
    const gradN = norm(grad);
    const varN = norm(variance);
    const mask = new Float32Array(len);
    for (let i = 0; i < len; i++) mask[i] = Math.min(1, (gradN[i] * 0.6 + varN[i] * 0.4));
    return mask;
}

function generateBlueNoiseLikeMask(width, height, density, seed) {
    // white noise -> blur -> high-pass -> threshold by quantile
    const rand = seededRandom(seed);
    const len = width * height;
    const n = new Float32Array(len);
    for (let i = 0; i < len; i++) n[i] = rand();
    // box blur 3x3
    const blur = new Float32Array(len);
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            let s = 0;
            for (let j = -1; j <= 1; j++) {
                for (let i2 = -1; i2 <= 1; i2++) s += n[(y + j) * width + (x + i2)];
            }
            blur[y * width + x] = s / 9;
        }
    }
    // high-pass
    for (let i = 0; i < len; i++) n[i] = n[i] - (blur[i] || 0.5);
    // threshold to reach density
    const sorted = Array.from(n);
    sorted.sort((a,b) => b - a);
    const cutoff = sorted[Math.min(sorted.length - 1, Math.floor(density * sorted.length))] || 0;
    const mask = new Uint8Array(len);
    for (let i = 0; i < len; i++) mask[i] = n[i] >= cutoff ? 1 : 0;
    return mask;
}

function applySensorNoise(imageData, mask, a, b, seed) {
    const rand = seededRandom(seed);
    const d = imageData.data;
    const len = d.length / 4;
    for (let i = 0, p = 0; i < len; i++, p += 4) {
        const Y = 0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2];
        const sigma = Math.sqrt(Math.max(0, a * Y + b));
        const m = mask ? (mask[i] || 0) : 1;
        if (m > 0) {
            const g = gaussianRandom(rand) * sigma * m;
            d[p] = Math.max(0, Math.min(255, d[p] + g));
            d[p+1] = Math.max(0, Math.min(255, d[p+1] + g));
            d[p+2] = Math.max(0, Math.min(255, d[p+2] + g));
        }
    }
}

function bilinearSample(d, w, h, x, y) {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1);
    const tx = x - x0, ty = y - y0;
    const idx = (xx, yy) => (yy * w + xx) * 4;
    const i00 = idx(x0, y0), i10 = idx(x1, y0), i01 = idx(x0, y1), i11 = idx(x1, y1);
    const c = (i) => [d[i], d[i+1], d[i+2], d[i+3]];
    const c00 = c(i00), c10 = c(i10), c01 = c(i01), c11 = c(i11);
    const c0 = c00.map((v, k) => v * (1 - tx) + c10[k] * tx);
    const c1 = c01.map((v, k) => v * (1 - tx) + c11[k] * tx);
    return c0.map((v, k) => v * (1 - ty) + c1[k] * ty);
}

function applyMicroWarp(imageData, width, height, maxShiftPx, seed) {
    const rand = seededRandom(seed);
    const src = new Uint8ClampedArray(imageData.data);
    const dst = imageData.data;
    // generate smooth displacement by blurring random fields
    const fieldX = new Float32Array(width * height);
    const fieldY = new Float32Array(width * height);
    for (let i = 0; i < fieldX.length; i++) { fieldX[i] = (rand() - 0.5); fieldY[i] = (rand() - 0.5); }
    // blur 5x5
    const blurField = (f) => {
        const out = new Float32Array(f.length);
        for (let y = 2; y < height - 2; y++) {
            for (let x = 2; x < width - 2; x++) {
                let s = 0;
                for (let j = -2; j <= 2; j++) {
                    for (let i2 = -2; i2 <= 2; i2++) s += f[(y + j) * width + (x + i2)];
                }
                out[y * width + x] = s / 25;
            }
        }
        return out;
    };
    const fx = blurField(fieldX);
    const fy = blurField(fieldY);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const dx = fx[y * width + x] * maxShiftPx;
            const dy = fy[y * width + x] * maxShiftPx;
            const sx = Math.max(0, Math.min(width - 1, x + dx));
            const sy = Math.max(0, Math.min(height - 1, y + dy));
            const c = bilinearSample(src, width, height, sx, sy);
            dst[idx] = c[0]; dst[idx+1] = c[1]; dst[idx+2] = c[2]; dst[idx+3] = c[3];
        }
    }
}

function rgbToYCbCr(r,g,b) {
    const Y  =  0.299*r + 0.587*g + 0.114*b;
    const Cb = -0.168736*r - 0.331264*g + 0.5*b + 128;
    const Cr =  0.5*r - 0.418688*g - 0.081312*b + 128;
    return [Y,Cb,Cr];
}
function yCbCrToRgb(Y,Cb,Cr) {
    const r = Y + 1.402*(Cr-128);
    const g = Y - 0.344136*(Cb-128) - 0.714136*(Cr-128);
    const b = Y + 1.772*(Cb-128);
    return [r,g,b];
}

function applyChromaShift(imageData, width, height, maxShiftPx, seed) {
    const rand = seededRandom(seed);
    const src = new Uint8ClampedArray(imageData.data);
    const dst = imageData.data;
    // build Y, Cb, Cr planes
    const Y = new Float32Array(width*height);
    const Cb = new Float32Array(width*height);
    const Cr = new Float32Array(width*height);
    for (let i=0,p=0;i<width*height;i++,p+=4){
        const r=src[p], g=src[p+1], b=src[p+2];
        const t=rgbToYCbCr(r,g,b); Y[i]=t[0]; Cb[i]=t[1]; Cr[i]=t[2];
    }
    // smooth random shift fields
    const fieldX = new Float32Array(width*height);
    const fieldY = new Float32Array(width*height);
    for (let i=0;i<fieldX.length;i++){ fieldX[i]=(rand()-0.5); fieldY[i]=(rand()-0.5);}    
    const blurField = (f) => {
        const out = new Float32Array(f.length);
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                let s = 0;
                for (let j=-1;j<=1;j++){ for (let i2=-1;i2<=1;i2++){ s += f[(y+j)*width+(x+i2)]; }}
                out[y*width+x]=s/9;
            }
        }
        return out;
    };
    const fx = blurField(fieldX), fy = blurField(fieldY);

    const samplePlane = (P, x, y) => {
        const x0 = Math.floor(x), y0 = Math.floor(y);
        const x1 = Math.min(width-1, x0+1), y1 = Math.min(height-1, y0+1);
        const tx = x - x0, ty = y - y0;
        const i00 = y0*width + x0, i10 = y0*width + x1, i01 = y1*width + x0, i11 = y1*width + x1;
        const c0 = P[i00]*(1-tx)+P[i10]*tx; const c1 = P[i01]*(1-tx)+P[i11]*tx;
        return c0*(1-ty)+c1*ty;
    };
    // shift chroma channels only
    for (let y=0;y<height;y++){
        for (let x=0;x<width;x++){
            const idx = y*width+x;
            const dx = fx[idx]*maxShiftPx, dy = fy[idx]*maxShiftPx;
            const sx = Math.max(0, Math.min(width-1, x+dx));
            const sy = Math.max(0, Math.min(height-1, y+dy));
            const cb = samplePlane(Cb,sx,sy);
            const cr = samplePlane(Cr,sx,sy);
            const rgb = yCbCrToRgb(Y[idx], cb, cr);
            const p = idx*4;
            dst[p] = Math.max(0, Math.min(255, rgb[0]));
            dst[p+1] = Math.max(0, Math.min(255, rgb[1]));
            dst[p+2] = Math.max(0, Math.min(255, rgb[2]));
        }
    }
}

// Minimal DCT for 8x8 block (Y only)
const COS_TABLE = (()=>{
    const c = new Float32Array(8*8);
    for (let u=0;u<8;u++) for (let x=0;x<8;x++) c[u*8+x] = Math.cos(((2*x+1)*u*Math.PI)/16);
    return c;
})();
function dct1D(vec) {
    const out = new Float32Array(8);
    for (let u=0;u<8;u++){
        let s=0; for (let x=0;x<8;x++) s += vec[x]*COS_TABLE[u*8+x];
        const a = u===0? Math.SQRT1_2: 1; out[u]=0.5*a*s;
    }
    return out;
}
function idct1D(vec){
    const out = new Float32Array(8);
    for (let x=0;x<8;x++){
        let s=0; for (let u=0;u<8;u++){ const a=u===0? Math.SQRT1_2:1; s+= a*vec[u]*COS_TABLE[u*8+x]; }
        out[x]=0.5*s;
    }
    return out;
}
function dct2D(block){
    const tmp = new Array(8);
    for (let i=0;i<8;i++) tmp[i]=dct1D(block[i]);
    const out = new Array(8); for (let i=0;i<8;i++) out[i]=new Float32Array(8);
    for (let j=0;j<8;j++){
        const col = new Float32Array(8); for (let i=0;i<8;i++) col[i]=tmp[i][j];
        const ic = dct1D(col); for (let i=0;i<8;i++) out[i][j]=ic[i];
    }
    return out;
}
function idct2D(coeff){
    const tmp = new Array(8); for (let i=0;i<8;i++){ tmp[i]=new Float32Array(8); }
    for (let j=0;j<8;j++){
        const col = new Float32Array(8); for (let i=0;i<8;i++) col[i]=coeff[i][j];
        const ic = idct1D(col); for (let i=0;i<8;i++) tmp[i][j]=ic[i];
    }
    const out = new Array(8);
    for (let i=0;i<8;i++) out[i]=idct1D(tmp[i]);
    return out;
}
function applyDctTweak(imageData, width, height, strength, seed, perceptualMask) {
    const d = imageData.data;
    // build Y plane
    const Y = new Array(height);
    for (let y=0;y<height;y++){
        Y[y]=new Float32Array(8*Math.ceil(width/8));
        for (let x=0;x<width;x++){
            const p=(y*width+x)*4; const yv=0.299*d[p]+0.587*d[p+1]+0.114*d[p+2];
            Y[y][x]=yv;
        }
    }
    const rand = seededRandom(seed);
    const w8 = Math.floor(width/8)*8, h8 = Math.floor(height/8)*8;
    for (let by=0;by<h8;by+=8){
        for (let bx=0;bx<w8;bx+=8){
            const block = new Array(8);
            for (let i=0;i<8;i++){
                block[i]=new Float32Array(8);
                for (let j=0;j<8;j++) block[i][j]=Y[by+i][bx+j];
            }
            const coeff = dct2D(block);
            // tweak mid frequencies (avoid u+v <= 2 and high tail)
            for (let u=0;u<8;u++){
                for (let v=0;v<8;v++){
                    const s = u+v;
                    if (s>=3 && s<=8) {
                        const m = perceptualMask ? perceptualMask[(by+u)*width + (bx+v)] || 0.5 : 0.6;
                        const delta = (rand()-0.5) * strength * m * 2.0;
                        coeff[u][v] += delta;
                    }
                }
            }
            const recon = idct2D(coeff);
            for (let i=0;i<8;i++){
                for (let j=0;j<8;j++){
                    Y[by+i][bx+j]=recon[i][j];
                }
            }
        }
    }
    // write back keeping chroma from original
    for (let y=0;y<height;y++){
        for (let x=0;x<width;x++){
            const p=(y*width+x)*4; // rebuild RGB by replacing Y only with simple gain around original
            const r=d[p], g=d[p+1], b=d[p+2];
            const oldY = 0.299*r+0.587*g+0.114*b;
            const newY = Y[y][x];
            const gain = (newY - oldY);
            d[p] = Math.max(0, Math.min(255, r + gain));
            d[p+1] = Math.max(0, Math.min(255, g + gain));
            d[p+2] = Math.max(0, Math.min(255, b + gain));
        }
    }
}

// Simple Haar wavelet 1-level tweak on luminance
function applyHaarWaveletTweak(imageData, width, height, strength, seed, perceptualMask) {
    const d = imageData.data;
    const Y = new Float32Array(width * height);
    for (let i=0,p=0;i<width*height;i++,p+=4) {
        Y[i] = 0.299*d[p] + 0.587*d[p+1] + 0.114*d[p+2];
    }
    // 1D haar along rows then cols (one level)
    const temp = new Float32Array(width * height);
    // rows
    for (let y=0;y<height;y++){
        const base = y*width;
        for (let x=0;x<width;x+=2){
            const a = Y[base+x], b = Y[base+x+1] || a;
            temp[base + (x>>1)] = (a + b) * 0.5; // approx
            temp[base + (width>>1) + (x>>1)] = (a - b) * 0.5; // detail
        }
    }
    // cols
    const outA = new Float32Array(width * height);
    const outD = new Float32Array(width * height);
    for (let x=0;x<width;x++){
        for (let y=0;y<height;y+=2){
            const a = temp[(y)*width + x], b = temp[(y+1)*width + x] || a;
            const approx = (a + b) * 0.5;
            const detail = (a - b) * 0.5;
            outA[(y>>1)*width + x] = approx;
            outD[((height>>1) + (y>>1))*width + x] = detail;
        }
    }
    // tweak only details (lower half vertically and right half horizontally roughly)
    const rand = seededRandom(seed);
    for (let y=(height>>1); y<height; y++){
        for (let x=(width>>1); x<width; x++){
            const idx = y*width + x;
            const mask = perceptualMask ? perceptualMask[Math.min(perceptualMask.length-1, idx)] : 0.6;
            outD[idx] += (rand()-0.5) * strength * mask;
        }
    }
    // inverse (simple)
    const recC = new Float32Array(width * height);
    // inverse cols
    for (let x=0;x<width;x++){
        for (let y=0;y<(height>>1); y++){
            const approx = outA[y*width + x];
            const detail = outD[((height>>1)+y)*width + x] || 0;
            const a = approx + detail;
            const b = approx - detail;
            recC[(y*2)*width + x] = a;
            recC[(y*2+1)*width + x] = b;
        }
    }
    // inverse rows
    const rec = new Float32Array(width * height);
    for (let y=0;y<height;y++){
        for (let x=0;x<(width>>1); x++){
            const approx = recC[y*width + x];
            const detail = recC[y*width + (width>>1) + x] || 0;
            const a = approx + detail;
            const b = approx - detail;
            rec[y*width + (x*2)] = a;
            rec[y*width + (x*2+1)] = b;
        }
    }
    // write back preserving chroma
    for (let i=0,p=0;i<width*height;i++,p+=4){
        const oldY = 0.299*d[p] + 0.587*d[p+1] + 0.114*d[p+2];
        const newY = rec[i];
        const gain = newY - oldY;
        d[p] = Math.max(0, Math.min(255, d[p] + gain));
        d[p+1] = Math.max(0, Math.min(255, d[p+1] + gain));
        d[p+2] = Math.max(0, Math.min(255, d[p+2] + gain));
    }
}

// CRF jitter: apply gamma change in linear light
function applyCRFJitter(imageData, gammaAmp) {
    const d = imageData.data;
    const toLin = (v)=>{
        v/=255; return v<=0.04045? v/12.92 : Math.pow((v+0.055)/1.055, 2.4);
    };
    const toSRGB = (v)=>{
        v = Math.max(0, Math.min(1, v));
        return v<=0.0031308? v*12.92 : 1.055*Math.pow(v, 1/2.4)-0.055;
    };
    const gamma = 1 + (Math.random()*2-1)*gammaAmp; // 1±amp
    for (let i=0;i<d.length;i+=4){
        let r=toLin(d[i]), g=toLin(d[i+1]), b=toLin(d[i+2]);
        r = Math.pow(r, gamma); g = Math.pow(g, gamma); b = Math.pow(b, gamma);
        d[i]=Math.round(toSRGB(r)*255); d[i+1]=Math.round(toSRGB(g)*255); d[i+2]=Math.round(toSRGB(b)*255);
    }
}

// CIEDE2000 (approx implementation)
function rgbToLab(r,g,b){
    // sRGB -> XYZ -> Lab (D65)
    const srgbToLin = v => {
        v/=255; return v<=0.04045? v/12.92 : Math.pow((v+0.055)/1.055,2.4);
    };
    let R=srgbToLin(r), G=srgbToLin(g), B=srgbToLin(b);
    const X= R*0.4124564 + G*0.3575761 + B*0.1804375;
    const Y= R*0.2126729 + G*0.7151522 + B*0.0721750;
    const Z= R*0.0193339 + G*0.1191920 + B*0.9503041;
    const xn=0.95047, yn=1.00000, zn=1.08883;
    const f = t=> t>0.008856? Math.pow(t,1/3): (7.787*t + 16/116);
    const fx=f(X/xn), fy=f(Y/yn), fz=f(Z/zn);
    return [116*fy-16, 500*(fx-fy), 200*(fy-fz)];
}
function deltaE00(rgbA, rgbB){
    const [L1,a1,b1] = rgbToLab(rgbA[0],rgbA[1],rgbA[2]);
    const [L2,a2,b2] = rgbToLab(rgbB[0],rgbB[1],rgbB[2]);
    // simple CIE76 fallback if needed
    const dL=L1-L2, da=a1-a2, db=b1-b2;
    return Math.sqrt(dL*dL+da*da+db*db);
}
function computeMeanDeltaE(imgA, imgB){
    const a=imgA.data, b=imgB.data; let sum=0, n=0;
    for (let i=0;i<a.length;i+=4){
        sum += deltaE00([a[i],a[i+1],a[i+2]],[b[i],b[i+1],b[i+2]]); n++;
    }
    return sum/Math.max(1,n);
}

// PN watermark in DCT mid-bands
function applyPNWatermark(imageData, width, height, strength, seed, perceptualMask){
    const d=imageData.data; const rand=seededRandom(seed);
    const w8=Math.floor(width/8)*8, h8=Math.floor(height/8)*8;
    for (let by=0; by<h8; by+=8){
        for (let bx=0; bx<w8; bx+=8){
            // build Y block
            const block=new Array(8); for(let i=0;i<8;i++){ block[i]=new Float32Array(8); for(let j=0;j<8;j++){ const p=((by+i)*width+(bx+j))*4; block[i][j]=0.299*d[p]+0.587*d[p+1]+0.114*d[p+2]; }}
            const coeff=dct2D(block);
            // mid-band mask (avoid DC and very high)
            for(let u=0;u<8;u++){
                for(let v=0;v<8;v++){
                    const s=u+v; if (s>=3 && s<=7){
                        const idx=(by+u)*width + (bx+v);
                        const m = perceptualMask ? perceptualMask[Math.min(perceptualMask.length-1, idx)] : 0.6;
                        const pn = rand()>0.5? 1 : -1; // bipolar PN
                        coeff[u][v] += pn * strength * m;
                    }
                }
            }
            const recon=idct2D(coeff);
            for(let i=0;i<8;i++){
                for(let j=0;j<8;j++){
                    const p=((by+i)*width+(bx+j))*4; const oldY=0.299*d[p]+0.587*d[p+1]+0.114*d[p+2]; const gain=recon[i][j]-oldY;
                    d[p]=Math.max(0,Math.min(255,d[p]+gain)); d[p+1]=Math.max(0,Math.min(255,d[p+1]+gain)); d[p+2]=Math.max(0,Math.min(255,d[p+2]+gain));
                }
            }
        }
    }
}

// Sparse hot/cold pixels
function applyHotColdPixels(imageData, ratio, amp, seed){
    const d=imageData.data; const rand=seededRandom(seed);
    const count = Math.floor((d.length/4) * ratio);
    for (let k=0;k<count;k++){
        const px = Math.floor(rand() * (d.length/4)); const p=px*4;
        const s = (rand()>0.5? 1:-1) * amp;
        d[p] = Math.max(0,Math.min(255,d[p]+s));
        d[p+1] = Math.max(0,Math.min(255,d[p+1]+(rand()>0.5?s:0)));
        d[p+2] = Math.max(0,Math.min(255,d[p+2]+(rand()>0.5?s:0)));
    }
}

// --- Metrics ---
function computePSNR(imgA, imgB) {
    const a = imgA.data, b = imgB.data;
    let mse = 0; const n = a.length;
    for (let i=0;i<n;i+=4){
        const dr=a[i]-b[i], dg=a[i+1]-b[i+1], db=a[i+2]-b[i+2];
        mse += dr*dr + dg*dg + db*db;
    }
    mse /= (n/4*3);
    if (mse <= 1e-9) return 99;
    return 10*Math.log10((255*255)/mse);
}

function computeSSIM(imgA, imgB, width, height) {
    // Global SSIM over luminance only (fast approximation)
    const a = imgA.data, b = imgB.data;
    const N = width*height;
    let muA=0, muB=0;
    for (let p=0;p<a.length;p+=4){
        const Ya = 0.299*a[p]+0.587*a[p+1]+0.114*a[p+2];
        const Yb = 0.299*b[p]+0.587*b[p+1]+0.114*b[p+2];
        muA += Ya; muB += Yb;
    }
    muA/=N; muB/=N;
    let sigmaA=0, sigmaB=0, sigmaAB=0;
    for (let p=0;p<a.length;p+=4){
        const Ya = 0.299*a[p]+0.587*a[p+1]+0.114*a[p+2];
        const Yb = 0.299*b[p]+0.587*b[p+1]+0.114*b[p+2];
        sigmaA += (Ya-muA)*(Ya-muA);
        sigmaB += (Yb-muB)*(Yb-muB);
        sigmaAB += (Ya-muA)*(Yb-muB);
    }
    sigmaA/=N-1; sigmaB/=N-1; sigmaAB/=N-1;
    const L = 255, k1=0.01, k2=0.03, C1=(k1*L)**2, C2=(k2*L)**2;
    return ((2*muA*muB + C1)*(2*sigmaAB + C2))/((muA*muA + muB*muB + C1)*(sigmaA + sigmaB + C2));
}

// Функция обработки одного изображения
async function processImage(file, copyNumber, originalHash) {
    return new Promise((resolve) => {
        const img = new Image();
        const reader = new FileReader();

        reader.onload = (e) => {
            img.onload = async () => {
                let canvas = document.createElement('canvas');
                let ctx = canvas.getContext('2d', { willReadFrequently: true });

                let srcWidth = img.width;
                let srcHeight = img.height;
                let srcX = 0;
                let srcY = 0;

                const randomizeAll = document.getElementById('randomizeAll').checked;

                // Случайная обрезка
                if (document.getElementById('enableCrop').checked) {
                    const minCrop = parseFloat(document.getElementById('cropMin').value) / 100;
                    const maxCrop = parseFloat(document.getElementById('cropMax').value) / 100;
                    const cropLeft = Math.floor(Math.random() * img.width * getRandomInRange(minCrop, maxCrop));
                    const cropRight = Math.floor(Math.random() * img.width * getRandomInRange(minCrop, maxCrop));
                    const cropTop = Math.floor(Math.random() * img.height * getRandomInRange(minCrop, maxCrop));
                    const cropBottom = Math.floor(Math.random() * img.height * getRandomInRange(minCrop, maxCrop));
                    srcX = cropLeft;
                    srcY = cropTop;
                    srcWidth = img.width - cropLeft - cropRight;
                    srcHeight = img.height - cropTop - cropBottom;
                }

                let width = srcWidth;
                let height = srcHeight;
                
                // --- НАЧАЛО НОВОГО КОНВЕЙЕРА ---

                const rotateEnabled = document.getElementById('enableRotate').checked;
                let angle = 0;
                if (rotateEnabled) {
                    const minAngle = parseFloat(document.getElementById('rotateMin').value);
                    const maxAngle = parseFloat(document.getElementById('rotateMax').value);
                    angle = getRandomInRange(minAngle, maxAngle) * Math.PI / 180;
                }
                
                const cos = Math.abs(Math.cos(angle));
                const sin = Math.abs(Math.sin(angle));
                width = srcWidth * cos + srcHeight * sin;
                height = srcWidth * sin + srcHeight * cos;

                const borderEnabled = document.getElementById('enableBorder').checked;
                let borderWidth = 0;
                if (borderEnabled) {
                    const minBorder = parseInt(document.getElementById('borderMin').value);
                    const maxBorder = parseInt(document.getElementById('borderMax').value);
                    borderWidth = Math.floor(getRandomInRange(minBorder, maxBorder));
                }

                canvas.width = Math.ceil(width);
                canvas.height = Math.ceil(height);

                // Всегда заливаем фоном, чтобы при повороте не было черных углов
                const bg = estimateBackgroundColor(img, srcX, srcY, srcWidth, srcHeight);
                ctx.fillStyle = bg;
                    ctx.fillRect(0, 0, width, height);

                ctx.translate(width / 2, height / 2);
                if (rotateEnabled) {
                    ctx.rotate(angle);
                }
                // Масштабируем так, чтобы повернутое изображение полностью покрывало холст (cover)
                // Для этого учитываем размер повернутого прямоугольника исходного изображения
                const rotatedW = srcWidth * Math.abs(Math.cos(angle)) + srcHeight * Math.abs(Math.sin(angle));
                const rotatedH = srcWidth * Math.abs(Math.sin(angle)) + srcHeight * Math.abs(Math.cos(angle));
                const coverScale = Math.max(width / rotatedW, height / rotatedH);
                const doMirror = document.getElementById('horizontalMirror').checked && (randomizeAll ? Math.random() > 0.5 : true);
                const scaleX = doMirror ? -coverScale : coverScale;
                const scaleY = coverScale;
                ctx.scale(scaleX, scaleY);

                ctx.drawImage(img, srcX, srcY, srcWidth, srcHeight, -srcWidth / 2, -srcHeight / 2, srcWidth, srcHeight);
                ctx.setTransform(1, 0, 0, 1, 0, 0);

                let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                let data = imageData.data;
                // Baseline snapshot for metrics/auto-tune
                const baselineCanvas = document.createElement('canvas');
                baselineCanvas.width = canvas.width;
                baselineCanvas.height = canvas.height;
                const baselineCtx = baselineCanvas.getContext('2d', { willReadFrequently: true });
                baselineCtx.putImageData(imageData, 0, 0);

                // 2. Улучшенное изменение метаданных (цифровая пыль) - более умное распределение
                if (document.getElementById('enableMetadata').checked) {
                    const intensity = parseInt(document.getElementById('metadataIntensity').value);
                    // Применяем к 25-40% пикселей с индивидуальными изменениями для каждого канала
                    const threshold = 0.25 + Math.random() * 0.15;
                    for (let i = 0; i < data.length; i += 4) {
                        if (Math.random() < threshold) {
                            // Разные изменения для каждого канала - более естественно
                            const rChange = Math.floor((Math.random() - 0.5) * intensity * 2);
                            const gChange = Math.floor((Math.random() - 0.5) * intensity * 2);
                            const bChange = Math.floor((Math.random() - 0.5) * intensity * 2);
                            data[i] = Math.max(0, Math.min(255, data[i] + rChange));
                            data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + gChange));
                            data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + bChange));
                        }
                    }
                }

                // 3. Улучшенная LSB стеганография - только к части пикселей с паттерном
                if (document.getElementById('enableLsb').checked) {
                    const seed = Math.floor(Math.random() * 1000000);
                    let pixelIndex = 0;
                    // Применяем только к 35-50% пикселей с псевдослучайным паттерном
                    const applyRatio = 0.35 + Math.random() * 0.15;
                    for (let i = 0; i < data.length; i += 4) {
                        pixelIndex++;
                        // Псевдослучайный паттерн на основе индекса и seed
                        const pseudoRandom = ((pixelIndex * seed) % 10000) / 10000;
                        if (pseudoRandom < applyRatio) {
                            // Используем более сложный паттерн - не просто случайный бит
                            const pattern = (pixelIndex + seed) % 3;
                            const bitValue = pseudoRandom > 0.5 ? 1 : 0;
                            if (pattern === 0) data[i] = (data[i] & 0xFE) | bitValue;
                            if (pattern === 1) data[i+1] = (data[i+1] & 0xFE) | bitValue;
                            if (pattern === 2) data[i+2] = (data[i+2] & 0xFE) | bitValue;
                        }
                    }
                }
                
                // Применяем все попиксельные изменения
                ctx.putImageData(imageData, 0, 0);

                // Визуальные эффекты (применяются после основных манипуляций)
                imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                data = imageData.data;
                // Auto-tune targets
                const autoTune = document.getElementById('enableAutoTune').checked;
                const ssimTarget = parseFloat(document.getElementById('ssimMin').value || '0');
                const psnrTarget = parseFloat(document.getElementById('psnrMin').value || '0');
                const ahashTarget = parseInt(document.getElementById('ahashMin').value || '0');
                const maxIter = parseInt(document.getElementById('tuneIter').value || '1');
                let strengthScale = 1;

                // 4. Сдвиг оттенка (Hue Shift)
                if (document.getElementById('enableHue').checked) {
                    const minHue = parseFloat(document.getElementById('hueMin').value);
                    const maxHue = parseFloat(document.getElementById('hueMax').value);
                    const hueShift = getRandomInRange(minHue, maxHue) / 360;
                    
                    for (let i = 0; i < data.length; i += 4) {
                        const r = data[i] / 255;
                        const g = data[i + 1] / 255;
                        const b = data[i + 2] / 255;
                        
                        // Конвертируем RGB в HSL
                        const max = Math.max(r, g, b);
                        const min = Math.min(r, g, b);
                        let h = 0;
                        if (max !== min) {
                            if (max === r) h = ((g - b) / (max - min) + (g < b ? 6 : 0)) / 6;
                            else if (max === g) h = ((b - r) / (max - min) + 2) / 6;
                            else h = ((r - g) / (max - min) + 4) / 6;
                        }
                        
                        // Применяем сдвиг
                        h = (h + hueShift) % 1;
                        
                        // Конвертируем обратно в RGB
                        const c = max - min;
                        const l = (max + min) / 2;
                        let newR = r, newG = g, newB = b;
                        if (c > 0) {
                            const segment = h * 6;
                            const x = c * (1 - Math.abs((segment % 2) - 1));
                            
                            if (segment < 1) { newR = c; newG = x; newB = 0; }
                            else if (segment < 2) { newR = x; newG = c; newB = 0; }
                            else if (segment < 3) { newR = 0; newG = c; newB = x; }
                            else if (segment < 4) { newR = 0; newG = x; newB = c; }
                            else if (segment < 5) { newR = x; newG = 0; newB = c; }
                            else { newR = c; newG = 0; newB = x; }
                            
                            const m = l - c / 2;
                            newR = (newR + m) * 255;
                            newG = (newG + m) * 255;
                            newB = (newB + m) * 255;
                        } else {
                            newR = newG = newB = l * 255;
                        }
                        
                        data[i] = Math.max(0, Math.min(255, Math.round(newR)));
                        data[i + 1] = Math.max(0, Math.min(255, Math.round(newG)));
                        data[i + 2] = Math.max(0, Math.min(255, Math.round(newB)));
                    }
                }

                // 5. Изменение насыщенности
                if (document.getElementById('enableSaturation').checked) {
                    const minSat = parseFloat(document.getElementById('saturationMin').value);
                    const maxSat = parseFloat(document.getElementById('saturationMax').value);
                    const satChange = getRandomInRange(minSat / 100, maxSat / 100);
                    
                    for (let i = 0; i < data.length; i += 4) {
                        const r = data[i] / 255;
                        const g = data[i + 1] / 255;
                        const b = data[i + 2] / 255;
                        
                        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
                        
                        data[i] = Math.max(0, Math.min(255, Math.round((gray + (r - gray) * (1 + satChange)) * 255)));
                        data[i + 1] = Math.max(0, Math.min(255, Math.round((gray + (g - gray) * (1 + satChange)) * 255)));
                        data[i + 2] = Math.max(0, Math.min(255, Math.round((gray + (b - gray) * (1 + satChange)) * 255)));
                    }
                }

                // 6. Яркость и контраст
                if (document.getElementById('enableBrightness').checked) {
                    const minBright = parseFloat(document.getElementById('brightnessMin').value);
                    const maxBright = parseFloat(document.getElementById('brightnessMax').value);
                    const minContrast = parseFloat(document.getElementById('contrastMin').value);
                    const maxContrast = parseFloat(document.getElementById('contrastMax').value);
                    const brightness = getRandomInRange(minBright, maxBright);
                    const contrast = getRandomInRange(minContrast, maxContrast);
                    
                    const factor = (259 * (255 + contrast)) / (255 * (259 - contrast));
                    
                    for (let i = 0; i < data.length; i += 4) {
                        data[i] = Math.max(0, Math.min(255, Math.round(factor * (data[i] - 128) + 128 + brightness)));
                        data[i + 1] = Math.max(0, Math.min(255, Math.round(factor * (data[i + 1] - 128) + 128 + brightness)));
                        data[i + 2] = Math.max(0, Math.min(255, Math.round(factor * (data[i + 2] - 128) + 128 + brightness)));
                    }
                }

                // 7. Микросдвиг пикселей
                if (document.getElementById('enablePixelShift').checked) {
                    const maxShift = parseInt(document.getElementById('pixelShift').value);
                    if (maxShift > 0) {
                        ctx.putImageData(imageData, 0, 0);
                        
                        // Создаём промежуточный канвас для сдвигов
                        const shiftCanvas = document.createElement('canvas');
                        shiftCanvas.width = canvas.width;
                        shiftCanvas.height = canvas.height;
                        const shiftCtx = shiftCanvas.getContext('2d', { willReadFrequently: true });
                        shiftCtx.drawImage(canvas, 0, 0);
                        const shiftData = shiftCtx.getImageData(0, 0, canvas.width, canvas.height);
                        const newData = ctx.createImageData(canvas.width, canvas.height);
                        
                        // Копируем исходные данные
                        newData.data.set(imageData.data);
                        
                        // Применяем сдвиги только к небольшой части пикселей для незаметности
                        const applyRatio = 0.12 + Math.random() * 0.08; // 12-20% пикселей
                        for (let y = maxShift; y < canvas.height - maxShift; y++) {
                            for (let x = maxShift; x < canvas.width - maxShift; x++) {
                                if (Math.random() < applyRatio) {
                                    const dx = Math.floor((Math.random() - 0.5) * maxShift * 2);
                                    const dy = Math.floor((Math.random() - 0.5) * maxShift * 2);
                                    
                                    const srcIdx = ((y + dy) * canvas.width + (x + dx)) * 4;
                                    const dstIdx = (y * canvas.width + x) * 4;
                                    
                                    if (srcIdx >= 0 && srcIdx < shiftData.data.length) {
                                        newData.data[dstIdx] = shiftData.data[srcIdx];
                                        newData.data[dstIdx + 1] = shiftData.data[srcIdx + 1];
                                        newData.data[dstIdx + 2] = shiftData.data[srcIdx + 2];
                                        newData.data[dstIdx + 3] = shiftData.data[srcIdx + 3];
                                    }
                                }
                            }
                        }
                        
                        imageData = newData;
                        data = imageData.data;
                    }
                }

                // 8. Размытие (Box Blur через filter)
                if (document.getElementById('enableBlur').checked) {
                    const minBlur = parseInt(document.getElementById('blurMin').value);
                    const maxBlur = parseInt(document.getElementById('blurMax').value);
                    const blurRadius = Math.floor(getRandomInRange(minBlur, maxBlur));
                    
                    if (blurRadius > 0) {
                        ctx.putImageData(imageData, 0, 0);
                        ctx.filter = `blur(${blurRadius}px)`;
                        ctx.drawImage(canvas, 0, 0);
                        ctx.filter = 'none';
                        imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                        data = imageData.data;
                    }
                }

                // 9. Резкость (Unsharp Mask)
                if (document.getElementById('enableSharpen').checked) {
                    const intensity = parseFloat(document.getElementById('sharpenIntensity').value);
                    const tempCanvas = document.createElement('canvas');
                    tempCanvas.width = canvas.width;
                    tempCanvas.height = canvas.height;
                    const tempCtx = tempCanvas.getContext('2d', { willReadFrequently: true });
                    
                    ctx.putImageData(imageData, 0, 0);
                    tempCtx.drawImage(canvas, 0, 0);
                    tempCtx.filter = `blur(0.8px)`;
                    tempCtx.drawImage(canvas, 0, 0);
                    
                    const blurredData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);
                    
                    for (let i = 0; i < data.length; i += 4) {
                        const diffR = data[i] - blurredData.data[i];
                        const diffG = data[i + 1] - blurredData.data[i + 1];
                        const diffB = data[i + 2] - blurredData.data[i + 2];
                        
                        data[i] = Math.max(0, Math.min(255, Math.round(data[i] + diffR * intensity)));
                        data[i + 1] = Math.max(0, Math.min(255, Math.round(data[i + 1] + diffG * intensity)));
                        data[i + 2] = Math.max(0, Math.min(255, Math.round(data[i + 2] + diffB * intensity)));
                    }
                }

                // 10. Виньетирование
                if (document.getElementById('enableVignette').checked) {
                    const intensity = parseFloat(document.getElementById('vignetteIntensity').value);
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);
                    
                    for (let y = 0; y < canvas.height; y++) {
                        for (let x = 0; x < canvas.width; x++) {
                            const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
                            const factor = Math.max(0, 1 - (dist / maxDist) * intensity);
                            const idx = (y * canvas.width + x) * 4;
                            
                            data[idx] = Math.max(0, Math.min(255, Math.round(data[idx] * factor)));
                            data[idx + 1] = Math.max(0, Math.min(255, Math.round(data[idx + 1] * factor)));
                            data[idx + 2] = Math.max(0, Math.min(255, Math.round(data[idx + 2] * factor)));
                        }
                    }
                }

                // 11. Шум
                if (document.getElementById('enableNoise').checked) {
                    const minNoise = parseInt(document.getElementById('noiseMin').value);
                    const maxNoise = parseInt(document.getElementById('noiseMax').value);
                    const noiseAmount = getRandomInRange(minNoise, maxNoise);
                    
                    for (let i = 0; i < data.length; i += 4) {
                        const noise = (Math.random() - 0.5) * noiseAmount;
                        data[i] = Math.max(0, Math.min(255, Math.round(data[i] + noise)));
                        data[i + 1] = Math.max(0, Math.min(255, Math.round(data[i + 1] + noise)));
                        data[i + 2] = Math.max(0, Math.min(255, Math.round(data[i + 2] + noise)));
                    }
                }

                // 11.5 Перцептуальная маска и blue-noise подложка (для следующих шагов)
                let perceptualMask = null;
                if (document.getElementById('enablePerceptualMask').checked) {
                    perceptualMask = computePerceptualMaskFromImageData(imageData, canvas.width, canvas.height);
                }
                let blueMask = null;
                if (document.getElementById('enableBlueNoise').checked) {
                    const density = parseFloat(document.getElementById('blueNoiseDensity').value);
                    blueMask = generateBlueNoiseLikeMask(canvas.width, canvas.height, density, Math.floor(Math.random()*1e9));
                }

                // 11.6 Сенсорный шум Poisson-Gaussian
                if (document.getElementById('enableSensorNoise').checked) {
                    const a = parseFloat(document.getElementById('sensorA').value);
                    const b = parseFloat(document.getElementById('sensorB').value);
                    const comboMask = (perceptualMask || blueMask) ? new Float32Array(canvas.width*canvas.height) : null;
                    if (comboMask) {
                        for (let i=0;i<comboMask.length;i++) {
                            const pm = perceptualMask ? perceptualMask[i] : 1;
                            const bm = blueMask ? blueMask[i] : 1;
                            comboMask[i] = pm * bm;
                        }
                    }
                    applySensorNoise(imageData, comboMask, a, b, Math.floor(Math.random()*1e9));
                }

                // 11.7 Микро‑деформации (субпиксельные)
                if (document.getElementById('enableMicroWarp').checked) {
                    ctx.putImageData(imageData, 0, 0);
                    const maxShift = parseFloat(document.getElementById('microWarpShift').value);
                    const id = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    applyMicroWarp(id, canvas.width, canvas.height, maxShift, Math.floor(Math.random()*1e9));
                    imageData = id; data = imageData.data; ctx.putImageData(imageData, 0, 0);
                }

                // 11.8 Хромосдвиг
                if (document.getElementById('enableChromaShift').checked) {
                    ctx.putImageData(imageData, 0, 0);
                    const shift = parseFloat(document.getElementById('chromaShift').value);
                    const id = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    applyChromaShift(id, canvas.width, canvas.height, shift, Math.floor(Math.random()*1e9));
                    imageData = id; data = imageData.data; ctx.putImageData(imageData, 0, 0);
                }

                // 11.9 DCT‑правки (Y‑канал)
                if (document.getElementById('enableDct').checked) {
                    const strength = parseFloat(document.getElementById('dctStrength').value);
                    applyDctTweak(imageData, canvas.width, canvas.height, strength, Math.floor(Math.random()*1e9), perceptualMask);
                }

                // 11.10 Wavelet (Haar) правки
                if (document.getElementById('enableWavelet').checked) {
                    const wstr = parseFloat(document.getElementById('wavStrength').value);
                    applyHaarWaveletTweak(imageData, canvas.width, canvas.height, wstr, Math.floor(Math.random()*1e9), perceptualMask);
                }

                // 11.11 PN watermark (DCT mid-band)
                if (document.getElementById('enablePN').checked) {
                    const pnStr = parseFloat(document.getElementById('pnStrength').value);
                    applyPNWatermark(imageData, canvas.width, canvas.height, pnStr, Math.floor(Math.random()*1e9), perceptualMask);
                }

                // 11.12 Hot/Cold sparse pixels
                if (document.getElementById('enableHotCold').checked) {
                    const ratio = parseFloat(document.getElementById('hotcoldRatio').value);
                    const amp = parseFloat(document.getElementById('hotcoldAmp').value);
                    applyHotColdPixels(imageData, ratio, amp, Math.floor(Math.random()*1e9));
                }

                // Auto-tune (single corrective pass) based on baseline vs current
                if (autoTune) {
                    const baseId = baselineCtx.getImageData(0, 0, canvas.width, canvas.height);
                    let bestId = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    let baseHashCache = null;
                    try { baseHashCache = getAverageHash(baselineCanvas); } catch(e) {}
                    const deltaETarget = parseFloat(document.getElementById('deltaEMax').value || '0');
                    let iter = 0;
                    while (iter < maxIter) {
                        ctx.putImageData(bestId, 0, 0);
                        const curId = ctx.getImageData(0, 0, canvas.width, canvas.height);
                        const ssimVal = computeSSIM(baseId, curId, canvas.width, canvas.height);
                        const psnrVal = computePSNR(baseId, curId);
                        const dE = computeMeanDeltaE(baseId, curId);
                        let ahashDist = 0;
                        try {
                            const curHash = getAverageHash(canvas);
                            ahashDist = baseHashCache ? hammingDistance(baseHashCache, curHash) : 0;
                        } catch(e) {}

                        // Check if targets satisfied
                        if ((ssimTarget === 0 || ssimVal >= ssimTarget) &&
                            (psnrTarget === 0 || psnrVal >= psnrTarget) &&
                            (ahashTarget === 0 || ahashDist >= ahashTarget) &&
                            (deltaETarget === 0 || dE <= deltaETarget)) {
                            break;
                        }

                        // Decide scale
                        let newScale = 1;
                        if (ssimTarget && ssimVal < ssimTarget || (psnrTarget && psnrVal < psnrTarget) || (deltaETarget && dE > deltaETarget)) newScale = 0.8;
                        else if (ahashTarget && ahashDist < ahashTarget) newScale = 1.2;

                        // Re-apply full chain from baseline with scaled params
                        ctx.putImageData(baseId, 0, 0);
                        let id2 = ctx.getImageData(0, 0, canvas.width, canvas.height);
                        let d2 = id2.data;

                        // Hue
                        if (document.getElementById('enableHue').checked) {
                            const minHue = parseFloat(document.getElementById('hueMin').value);
                            const maxHue = parseFloat(document.getElementById('hueMax').value);
                            const hueShift = (getRandomInRange(minHue, maxHue) * newScale) / 360;
                            for (let i = 0; i < d2.length; i += 4) {
                                const r = d2[i] / 255, g = d2[i+1] / 255, b = d2[i+2] / 255;
                                const mx = Math.max(r,g,b), mn = Math.min(r,g,b);
                                let h = 0; if (mx!==mn){ if(mx===r) h=((g-b)/(mx-mn)+(g<b?6:0))/6; else if(mx===g) h=((b-r)/(mx-mn)+2)/6; else h=((r-g)/(mx-mn)+4)/6; }
                                h = (h + hueShift) % 1; const c = mx-mn, l=(mx+mn)/2;
                                let nr=r, ng=g, nb=b; if (c>0){ const seg=h*6, x=c*(1-Math.abs((seg%2)-1));
                                    if (seg<1){nr=c;ng=x;nb=0;} else if (seg<2){nr=x;ng=c;nb=0;} else if (seg<3){nr=0;ng=c;nb=x;} else if (seg<4){nr=0;ng=x;nb=c;} else if (seg<5){nr=x;ng=0;nb=c;} else {nr=c;ng=0;nb=x;}
                                    const m=l-c/2; nr=(nr+m)*255; ng=(ng+m)*255; nb=(nb+m)*255; } else { nr=ng=nb=l*255; }
                                d2[i]=Math.max(0,Math.min(255,Math.round(nr))); d2[i+1]=Math.max(0,Math.min(255,Math.round(ng))); d2[i+2]=Math.max(0,Math.min(255,Math.round(nb)));
                            }
                        }
                        // Saturation
                        if (document.getElementById('enableSaturation').checked) {
                            const minSat = parseFloat(document.getElementById('saturationMin').value);
                            const maxSat = parseFloat(document.getElementById('saturationMax').value);
                            const satChange = getRandomInRange(minSat/100, maxSat/100) * newScale;
                            for (let i=0;i<d2.length;i+=4){
                                const r=d2[i]/255,g=d2[i+1]/255,b=d2[i+2]/255; const gray=0.299*r+0.587*g+0.114*b;
                                d2[i]=Math.max(0,Math.min(255,Math.round((gray+(r-gray)*(1+satChange))*255)));
                                d2[i+1]=Math.max(0,Math.min(255,Math.round((gray+(g-gray)*(1+satChange))*255)));
                                d2[i+2]=Math.max(0,Math.min(255,Math.round((gray+(b-gray)*(1+satChange))*255)));
                            }
                        }
                        // Brightness/Contrast
                        if (document.getElementById('enableBrightness').checked) {
                            const minB = parseFloat(document.getElementById('brightnessMin').value);
                            const maxB = parseFloat(document.getElementById('brightnessMax').value);
                            const minC = parseFloat(document.getElementById('contrastMin').value);
                            const maxC = parseFloat(document.getElementById('contrastMax').value);
                            const brightness = getRandomInRange(minB, maxB) * newScale;
                            const contrast = getRandomInRange(minC, maxC) * newScale;
                            const factor = (259*(255+contrast))/(255*(259-contrast));
                            for (let i=0;i<d2.length;i+=4){
                                d2[i]=Math.max(0,Math.min(255,Math.round(factor*(d2[i]-128)+128+brightness)));
                                d2[i+1]=Math.max(0,Math.min(255,Math.round(factor*(d2[i+1]-128)+128+brightness)));
                                d2[i+2]=Math.max(0,Math.min(255,Math.round(factor*(d2[i+2]-128)+128+brightness)));
                            }
                        }
                        // Pixel shift
                        if (document.getElementById('enablePixelShift').checked) {
                            const maxShift = parseInt(document.getElementById('pixelShift').value) * newScale;
                            const tmpCanvas = document.createElement('canvas'); tmpCanvas.width=canvas.width; tmpCanvas.height=canvas.height;
                            const tmpCtx = tmpCanvas.getContext('2d', { willReadFrequently: true }); tmpCtx.putImageData(id2,0,0);
                            const shiftData = tmpCtx.getImageData(0,0,canvas.width,canvas.height);
                            const newData = ctx.createImageData(canvas.width, canvas.height);
                            newData.data.set(id2.data);
                            const applyRatio = Math.min(0.3, 0.12*newScale);
                            for (let y=1;y<canvas.height-1;y++){
                                for (let x=1;x<canvas.width-1;x++){
                                    if (Math.random()<applyRatio){
                                        const dx=Math.floor((Math.random()-0.5)*maxShift*2), dy=Math.floor((Math.random()-0.5)*maxShift*2);
                                        const src=((y+dy)*canvas.width+(x+dx))*4, dst=(y*canvas.width+x)*4;
                                        if (src>=0&&src<shiftData.data.length){
                                            newData.data[dst]=shiftData.data[src]; newData.data[dst+1]=shiftData.data[src+1]; newData.data[dst+2]=shiftData.data[src+2]; newData.data[dst+3]=shiftData.data[src+3];
                                        }
                                    }
                                }
                            }
                            id2 = newData; d2 = id2.data;
                        }
                        // Blur
                        if (document.getElementById('enableBlur').checked) {
                            const minBlur = parseInt(document.getElementById('blurMin').value);
                            const maxBlur = parseInt(document.getElementById('blurMax').value);
                            const blurRadius = Math.floor(getRandomInRange(minBlur, maxBlur) * newScale);
                            if (blurRadius>0){
                                const tctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
                                const tcan = tctx.canvas; tcan.width=canvas.width; tcan.height=canvas.height;
                                tctx.putImageData(id2,0,0); tctx.filter=`blur(${blurRadius}px)`; tctx.drawImage(tcan,0,0); id2=tctx.getImageData(0,0,canvas.width,canvas.height); d2=id2.data;
                            }
                        }
                        // Sharpen
                        if (document.getElementById('enableSharpen').checked) {
                            const intensity = parseFloat(document.getElementById('sharpenIntensity').value) * newScale;
                            const tctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); const tcan=tctx.canvas; tcan.width=canvas.width; tcan.height=canvas.height;
                            tctx.putImageData(id2,0,0); tctx.filter='blur(0.8px)'; tctx.drawImage(tcan,0,0); const bl=tctx.getImageData(0,0,canvas.width,canvas.height);
                            for (let i=0;i<d2.length;i+=4){ d2[i]=Math.max(0,Math.min(255,Math.round(d2[i]+(d2[i]-bl.data[i])*intensity))); d2[i+1]=Math.max(0,Math.min(255,Math.round(d2[i+1]+(d2[i+1]-bl.data[i+1])*intensity))); d2[i+2]=Math.max(0,Math.min(255,Math.round(d2[i+2]+(d2[i+2]-bl.data[i+2])*intensity))); }
                        }
                        // Vignette
                        if (document.getElementById('enableVignette').checked) {
                            const intensity = parseFloat(document.getElementById('vignetteIntensity').value) * newScale;
                            const cx=canvas.width/2, cy=canvas.height/2, maxD=Math.hypot(cx,cy);
                            for (let y=0;y<canvas.height;y++){
                                for (let x=0;x<canvas.width;x++){
                                    const idx=(y*canvas.width+x)*4; const f=Math.max(0,1-(Math.hypot(x-cx,y-cy)/maxD)*intensity);
                                    d2[idx]=Math.max(0,Math.min(255,Math.round(d2[idx]*f))); d2[idx+1]=Math.max(0,Math.min(255,Math.round(d2[idx+1]*f))); d2[idx+2]=Math.max(0,Math.min(255,Math.round(d2[idx+2]*f)));
                                }
                            }
                        }
                        // Noise
                        if (document.getElementById('enableNoise').checked) {
                            const minNoise = parseInt(document.getElementById('noiseMin').value);
                            const maxNoise = parseInt(document.getElementById('noiseMax').value);
                            const noiseAmount = getRandomInRange(minNoise, maxNoise) * newScale;
                            for (let i=0;i<d2.length;i+=4){ const n=(Math.random()-0.5)*noiseAmount; d2[i]=Math.max(0,Math.min(255,Math.round(d2[i]+n))); d2[i+1]=Math.max(0,Math.min(255,Math.round(d2[i+1]+n))); d2[i+2]=Math.max(0,Math.min(255,Math.round(d2[i+2]+n))); }
                        }
                        // Sensor noise (scaled)
                        if (document.getElementById('enableSensorNoise').checked) {
                            const a2 = parseFloat(document.getElementById('sensorA').value) * newScale;
                            const b2 = parseFloat(document.getElementById('sensorB').value) * newScale;
                            const comboMask2 = (perceptualMask || blueMask) ? new Float32Array(canvas.width*canvas.height) : null;
                            if (comboMask2) { for (let i=0;i<comboMask2.length;i++){ const pm=perceptualMask?perceptualMask[i]:1; const bm=blueMask?blueMask[i]:1; comboMask2[i]=pm*bm; } }
                            applySensorNoise(id2, comboMask2, a2, b2, Math.floor(Math.random()*1e9));
                        }
                        // Micro warp (scaled)
                        if (document.getElementById('enableMicroWarp').checked) {
                            const mw = parseFloat(document.getElementById('microWarpShift').value) * newScale;
                            applyMicroWarp(id2, canvas.width, canvas.height, mw, Math.floor(Math.random()*1e9));
                        }
                        // Chroma shift (scaled)
                        if (document.getElementById('enableChromaShift').checked) {
                            const cs = parseFloat(document.getElementById('chromaShift').value) * newScale;
                            applyChromaShift(id2, canvas.width, canvas.height, cs, Math.floor(Math.random()*1e9));
                        }
                        // DCT tweak (scaled)
                        if (document.getElementById('enableDct').checked) {
                            const ds = parseFloat(document.getElementById('dctStrength').value) * newScale;
                            applyDctTweak(id2, canvas.width, canvas.height, ds, Math.floor(Math.random()*1e9), perceptualMask);
                        }
                        // Wavelet tweak (scaled)
                        if (document.getElementById('enableWavelet').checked) {
                            const ws = parseFloat(document.getElementById('wavStrength').value) * newScale;
                            applyHaarWaveletTweak(id2, canvas.width, canvas.height, ws, Math.floor(Math.random()*1e9), perceptualMask);
                        }
                        // PN watermark (scaled)
                        if (document.getElementById('enablePN').checked) {
                            const ps = parseFloat(document.getElementById('pnStrength').value) * newScale;
                            applyPNWatermark(id2, canvas.width, canvas.height, ps, Math.floor(Math.random()*1e9), perceptualMask);
                        }
                        // Hot/Cold pixels (scaled amplitude)
                        if (document.getElementById('enableHotCold').checked) {
                            const ratio2 = parseFloat(document.getElementById('hotcoldRatio').value);
                            const amp2 = parseFloat(document.getElementById('hotcoldAmp').value) * newScale;
                            applyHotColdPixels(id2, ratio2, amp2, Math.floor(Math.random()*1e9));
                        }

                        bestId = id2;
                        iter++;
                    }
                    imageData = bestId; data = imageData.data; ctx.putImageData(imageData, 0, 0);
                }

                // 12. Улучшенные геометрические искажения (применяем через трансформацию канваса)
                if (document.getElementById('enableGeom').checked) {
                    ctx.putImageData(imageData, 0, 0);
                    
                    // Создаём промежуточный канвас для искажений
                    const geomCanvas = document.createElement('canvas');
                    geomCanvas.width = canvas.width;
                    geomCanvas.height = canvas.height;
                    const geomCtx = geomCanvas.getContext('2d', { willReadFrequently: true });
                    
                    // Применяем микро-искажения через трансформацию (более тонкие значения)
                    const scaleX = 1 + (Math.random() - 0.5) * 0.003; // ±0.15%
                    const scaleY = 1 + (Math.random() - 0.5) * 0.003;
                    const skewX = (Math.random() - 0.5) * 0.002; // Небольшой перекос
                    const skewY = (Math.random() - 0.5) * 0.002;
                    
                    // Применяем через transform matrix
                    geomCtx.setTransform(scaleX, skewY, skewX, scaleY, 0, 0);
                    geomCtx.drawImage(canvas, 0, 0);
                    
                    // Копируем обратно
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                    ctx.drawImage(geomCanvas, 0, 0);
                    imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    data = imageData.data;
                }
                
                // Применяем все финальные изменения
                ctx.putImageData(imageData, 0, 0);

                // Наложение рамки поверх итогового изображения
                if (borderEnabled && borderWidth > 0) {
                    let borderColor = document.getElementById('borderColor').value;
                    if (borderColor === 'random') borderColor = getRandomColor();
                    else if (!borderColor.startsWith('#')) borderColor = document.getElementById('borderColorCustom').value;
                    ctx.save();
                    ctx.strokeStyle = borderColor;
                    ctx.lineWidth = borderWidth;
                    // Внутренняя рамка: чтобы вся линия оставалась внутри изображения
                    const inset = borderWidth / 2;
                    ctx.strokeRect(inset, inset, canvas.width - borderWidth, canvas.height - borderWidth);
                    ctx.restore();
                }

                // Качество
                const qualityRange = document.querySelector('input[name="quality"]:checked').value;
                let quality = 0.92;
                if (qualityRange !== '100') {
                    const [min, max] = qualityRange.split('-').map(v => parseInt(v) / 100);
                    quality = min + Math.random() * (max - min);
                }

                const fileName = file.name.replace(/\.[^/.]+$/, '');
                const fileExt = file.name.split('.').pop();
                const uniqueName = `${fileName}_v${copyNumber}.${fileExt}`;

                // --- КОНЕЦ НОВОГО КОНВЕЙЕРА ---

                // Расчет метрик, если нужно
                let metrics = {};
                if (document.getElementById('enableMetrics').checked && originalHash) {
                    const processedHash = getAverageHash(canvas);
                    metrics.aHashDistance = hammingDistance(originalHash, processedHash);
                    // Здесь можно будет добавить SSIM и PSNR в будущем
                }
                
                // 6. Внедрение метаданных (последний шаг) + CRF + рандом кодека
                if (document.getElementById('enableCRF').checked) {
                    applyCRFJitter(imageData, parseFloat(document.getElementById('crfGamma').value));
                    ctx.putImageData(imageData, 0, 0);
                }

                let exportType = 'image/jpeg';
                let exportQuality = quality;
                if (document.getElementById('enableCodecRandom').checked) {
                    const choice = Math.random();
                    const jpegQ = parseFloat(document.getElementById('jpegQ').value);
                    const webpQ = parseFloat(document.getElementById('webpQ').value);
                    if (choice < 0.45) { exportType = 'image/jpeg'; exportQuality = jpegQ; }
                    else if (choice < 0.9) { exportType = 'image/webp'; exportQuality = webpQ; }
                    else { exportType = 'image/png'; exportQuality = undefined; }
                }

                const dataUrl = exportType === 'image/png' ? canvas.toDataURL('image/png') : canvas.toDataURL(exportType, exportQuality);
                let finalUrl = dataUrl;

                try {
                    if (typeof piexif !== 'undefined') {
                        const uniqueId = `${Date.now()}_${Math.random().toString(36).substring(7)}`;
                        const dateTime = new Date().toISOString().replace(/T/, ' ').substring(0, 19);
                        const exifStr = piexif.dump({
                            "0th": {
                                [piexif.ImageIFD.Make]: "UniqueCam",
                                [piexif.ImageIFD.Software]: "KiloCode Uniqualizer",
                                [piexif.ImageIFD.DateTime]: dateTime
                            },
                            "Exif": {
                                [piexif.ExifIFD.DateTimeOriginal]: dateTime,
                                [piexif.ExifIFD.UserComment]: `UniqueID_${uniqueId}`
                            }
                        });
                    finalUrl = piexif.insert(exifStr, dataUrl);
                    }
                } catch (e) {
                    console.error("Не удалось внедрить EXIF: ", e);
                }
                
                // Конвертируем DataURL обратно в Blob для скачивания
                const response = await fetch(finalUrl);
                const finalBlob = await response.blob();

                resolve({
                    blob: finalBlob,
                    name: uniqueName,
                    url: URL.createObjectURL(finalBlob),
                    metrics: metrics,
                });
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// Функция для обработки батча изображений параллельно
async function processBatch(tasks, batchSize) {
    const results = [];
    
    for (let i = 0; i < tasks.length; i += batchSize) {
        const batch = tasks.slice(i, i + batchSize);
        const batchResults = await Promise.all(batch.map(task => task()));
        results.push(...batchResults);
    }
    
    return results;
}

// Основная функция обработки
processBtn.addEventListener('click', async () => {
    processBtn.disabled = true;
    progressContainer.style.display = 'block';
    downloadBtn.style.display = 'none';
    previewArea.style.display = 'none';
    processedImages = [];
    previewGrid.innerHTML = '';

    const uniqueCount = parseInt(document.getElementById('uniqueCount').value);
    const batchSize = parseInt(document.getElementById('batchSize').value);
    const totalImages = selectedFiles.length * uniqueCount;

    totalCountEl.textContent = totalImages;
    processedCountEl.textContent = '0';
    speedCountEl.textContent = '0';

    const tasks = [];
    
    // Сначала создаем хэши для всех оригинальных изображений
    const originalHashes = {};
    const showMetrics = document.getElementById('enableMetrics').checked;

    if (showMetrics) {
        for (const file of selectedFiles) {
            const tempCanvas = await new Promise(resolve => {
                const img = new Image();
                const reader = new FileReader();
                reader.onload = e => {
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        canvas.width = img.width;
                        canvas.height = img.height;
                        canvas.getContext('2d').drawImage(img, 0, 0);
                        resolve(canvas);
                    };
                    img.src = e.target.result;
                };
                reader.readAsDataURL(file);
            });
            originalHashes[file.name] = getAverageHash(tempCanvas);
        }
    }
    
    // Теперь создаем задачи на обработку
    for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const originalHash = originalHashes[file.name] || null;
        for (let j = 0; j < uniqueCount; j++) {
            tasks.push(() => processImage(file, j + 1, originalHash));
        }
    }

    const startTime = Date.now();
    let processedCount = 0;

    for (let i = 0; i < tasks.length; i += batchSize) {
        const batch = tasks.slice(i, i + batchSize);
        const batchResults = await Promise.all(batch.map(task => task()));
        processedImages.push(...batchResults);

        processedCount += batchResults.length;
        const progress = (processedCount / totalImages) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${Math.round(progress)}%`;
        processedCountEl.textContent = processedCount;

        const elapsed = (Date.now() - startTime) / 1000;
        const speed = (processedCount / elapsed).toFixed(1);
        speedCountEl.textContent = speed;

        if (processedCount % 10 === 0 || processedCount === totalImages) {
            displayResults();
        }
    }

    displayResults();
    processBtn.disabled = false;
    downloadBtn.style.display = 'block';
});

function displayResults() {
    previewArea.style.display = 'block';
    const showMetrics = document.getElementById('enableMetrics').checked;

    const existingCount = previewGrid.children.length;

    for (let i = existingCount; i < processedImages.length; i++) {
        const img = processedImages[i];
        const item = document.createElement('div');
        item.className = 'preview-item';

        let metricsHtml = '';
        if (showMetrics && img.metrics && img.metrics.aHashDistance !== undefined) {
            metricsHtml = `
                <div class="preview-metrics">
                    aHash dist: <strong>${img.metrics.aHashDistance}</strong>
                </div>
            `;
        }

        item.innerHTML = `
            <img src="${img.url}" alt="${img.name}">
            <div class="preview-name">${img.name}</div>
            ${metricsHtml}
        `;
        previewGrid.appendChild(item);
    }
}

downloadBtn.addEventListener('click', async () => {
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Создание архива...';
    
    const zip = new JSZip();
    const folder = zip.folder('uniquified_images');

    for (const img of processedImages) {
        folder.file(img.name, img.blob);
    }

    const content = await zip.generateAsync({ 
        type: 'blob',
        compression: "DEFLATE",
        compressionOptions: {
            level: 6
        }
    });
    
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uniquified_images_${Date.now()}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    
    downloadBtn.disabled = false;
    downloadBtn.textContent = 'Скачать все изображения (ZIP)';
});
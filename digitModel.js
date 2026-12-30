/**
 * Offline MNIST-Trained Handwritten Digit CNN Model (Int8 Quantized, ~22 KB)
 * Architecture: 28x28x1 -> Conv5x5(6) -> Pool2x2 -> Conv3x3(12) -> Pool2x2 -> Dense(48) -> Softmax(10)
 * Evaluated MNIST Test Accuracy: 98.48%
 */
(function () {
    "use strict";

    const MODEL_DATA = {"w1":{"s":0.006499014,"d":"UyZQOir9NkJrHxcFDTU1gfDL7vTf7gXd6dr/Qx4K3GRZBRezE/sv/QQOJcwl/iIZ/KjaM/sHLgASBeXDS0v9A59MGATQpyUxCtrnpAsM8BDMkAw4CYkn1VEXmjPl+FXH+wsk/xQX8evkDTQUBbgkQQspxao5PRoSBBchLNwDwNq7FTbc4QbmOjuy1OlPOR7nCDsIOzoN"},"b1":{"s":0.0007624945,"d":"DvG3+IEK"},"w2":{"s":0.005585958,"d":"IyIb8cwH0gWdKeMHNfojEd0mKAz5Nc8OVNKr7Rzi0qEWD5yyKv7wAvQG7Q3bEP0JOQXp8D/56CT/Ne8l+PBH1RsfsxcE8CQZC+EqldZIqSwiBPPTu/AY5BU7BPb67gvu4CkG0sEF1dEeugAjzMnDyA4eODMwKBHbCf8HHyHxELipNS4K9fDP4Q/6AQEHGQXE3g8p8gLg4+PV4ScHPBX2z7Xv3rLl6sD62LPUws0W5+KOEvSv+hHWFCP3B/L5z+YlcOUTQsoKRwjMNfgBLurwMBAiSRIJHA8K+eD6xT7/AfTf2YPky7MCEvZDNegJDAzofyYp9DhC7EIRFjVH/9bFCw0KtxAWCdrN3tX5ExMpORTX/UtOv9ArGdTw4xsQBz7xqdfTH/vq68nj7966HQcM1enXD0IFIOgM3/m1IyRN/tk91tv0AunOBzztCgnw+/IEye8Hzhcu3yf+7QkHIwMLyN7DFNucy0f7BCzxRff34wwXFDErHSQaDxU9JF8nCNwjobzJBST5GwoYyNH9wdJB0Lmr3SwtSh4ZAMbONBLfCij73oPM2v8g+8bW8hnDORla7xTTG+3mEQ8W7D0JCe/iICkP8vrtDwji/O4D/NT/49rB3SHpBQTk+ggaE/P4JRMh9CYDCwP5BA0HFeMr+NgM+/BGxzUH4T43Ec6a99L9DeDlIsna3gMZHgMd+RUSFhXx2t/3DC7C7efz6xIW+T0n+sfcDw7VySQy17fI/wvyCQ+nyCgFJfEcoRE328QbHR304uzILQPrCv8XDALHDhPp8BV8/gRP/uzx+u1A76QDwRkT2s4XBcxeELMv7trfJwrF6jO56jUj2w0X39IzANUy6cAG19QCKfby"},"b2":{"s":0.00179226,"d":"tqIBM9zTzf2vpPuB"},"w3":{"s":0.004448346,"d":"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"},"b3":{"s":0.0007905803,"d":"3CYiASQLHmBLxjlt1RztPPLZQhwe7fQnRt7r9hY0xSrvHeEL5OHkGH/nQhTg3OIB"},"w4":{"s":0.005854892,"d":"uim4Idsm3tYB+NYIHCXrMDgsBsrGDwsFv/W0IvyyNeQtJTBC6CgUARsr6fgUxfzpIf9v9br83f8F+x4F5gseMNAU8xcb2WL/Ji9NrPHIuzP8H9T57WE6OUnZCQYC9csa5hDcy/DAwfEoEyz3vQocOBYTH8v5I/fb5P0Q+vH4IB0ODPd/4SD7C7T1Qx8D+wLU7+IAISDqAAUfsCMMzIYOy8bjLEImCigGKeHzrQD2uCda4fEhFsuk3dQI2v0F3FH5CgMLmwMb2dTN+w3xF7zR8RXwFAu+1KMoLB1bJrP3/afrGvr+GgAeBb0GxaTETRs/FP0E8Tzm4B4w+rIEBdlKvRXu8jAg4zLM9B31/yUdQbgmGQLeMgM6EgAG/QYFDeT6D9f50/wxQ/j1uy72H0frzRTW4dxp8QbG1DTPKML8O9TfKyLhNTXhIwACKAAY6xmsAgPHGQgA6+YNYVMW/iApyzghB+Mk8NAEERcquTboOUbxBLkWHyLnqN7tC/XnKu7Zr8kZ9BMQE/sk1xEJLecsAQPXKzQF7bzxEwECQCMB5PXqtRwMAu8KxQ0nwCgPpgjXwjjf3QkYEyIotAdNAfQpCx8BICvdzM4MNgvV9PwC+PT8YdfLB8pR7dTb1aMGEr9F"},"b4":{"s":0.000828864,"d":"1BokDdmhydkSfw=="}};

    function decodeLayer(entry) {
        const bin = atob(entry.d);
        const bytes = new Int8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
            const u = bin.charCodeAt(i);
            bytes[i] = u > 127 ? u - 256 : u;
        }
        const out = new Float32Array(bytes.length);
        const s = entry.s;
        for (let i = 0; i < bytes.length; i++) out[i] = bytes[i] * s;
        return out;
    }

    let W = null;
    function ensureWeights() {
        if (W) return W;
        W = {
            w1: decodeLayer(MODEL_DATA.w1), b1: decodeLayer(MODEL_DATA.b1),
            w2: decodeLayer(MODEL_DATA.w2), b2: decodeLayer(MODEL_DATA.b2),
            w3: decodeLayer(MODEL_DATA.w3), b3: decodeLayer(MODEL_DATA.b3),
            w4: decodeLayer(MODEL_DATA.w4), b4: decodeLayer(MODEL_DATA.b4)
        };
        return W;
    }

    /**
     * Predict handwritten digit from normalized 28x28 Float32Array (0 = blank, 1 = ink)
     */
    function predictDigit(input28x28) {
        const { w1, b1, w2, b2, w3, b3, w4, b4 } = ensureWeights();
        const c1Out = new Float32Array(24 * 24 * 6);
        const p1Out = new Float32Array(12 * 12 * 6);
        const c2Out = new Float32Array(10 * 10 * 12);
        const p2Out = new Float32Array(5 * 5 * 12);
        const fc1Out = new Float32Array(48);
        const logits = new Float32Array(10);

        for (let f = 0; f < 6; f++) {
            const bias = b1[f], fOff = f * 25, outFOff = f * 576;
            for (let y = 0; y < 24; y++) {
                for (let x = 0; x < 24; x++) {
                    let sum = bias;
                    for (let ky = 0; ky < 5; ky++) {
                        const r = (y + ky) * 28 + x, kr = fOff + ky * 5;
                        sum += input28x28[r] * w1[kr] + input28x28[r + 1] * w1[kr + 1] +
                               input28x28[r + 2] * w1[kr + 2] + input28x28[r + 3] * w1[kr + 3] +
                               input28x28[r + 4] * w1[kr + 4];
                    }
                    c1Out[outFOff + y * 24 + x] = sum > 0 ? sum : 0;
                }
            }
        }

        for (let f = 0; f < 6; f++) {
            const inOff = f * 576, outOff = f * 144;
            for (let y = 0; y < 12; y++) {
                const sy = y * 2;
                for (let x = 0; x < 12; x++) {
                    const i0 = inOff + sy * 24 + x * 2;
                    let m = c1Out[i0];
                    if (c1Out[i0 + 1] > m) m = c1Out[i0 + 1];
                    if (c1Out[i0 + 24] > m) m = c1Out[i0 + 24];
                    if (c1Out[i0 + 25] > m) m = c1Out[i0 + 25];
                    p1Out[outOff + y * 12 + x] = m;
                }
            }
        }

        for (let f = 0; f < 12; f++) {
            const bias = b2[f], outOff = f * 100;
            for (let y = 0; y < 10; y++) {
                for (let x = 0; x < 10; x++) {
                    let sum = bias;
                    for (let c = 0; c < 6; c++) {
                        const inOff = c * 144, kOff = (f * 6 + c) * 9;
                        const r0 = inOff + y * 12 + x, r1 = r0 + 12, r2 = r1 + 12;
                        sum += p1Out[r0] * w2[kOff] + p1Out[r0 + 1] * w2[kOff + 1] + p1Out[r0 + 2] * w2[kOff + 2] +
                               p1Out[r1] * w2[kOff + 3] + p1Out[r1 + 1] * w2[kOff + 4] + p1Out[r1 + 2] * w2[kOff + 5] +
                               p1Out[r2] * w2[kOff + 6] + p1Out[r2 + 1] * w2[kOff + 7] + p1Out[r2 + 2] * w2[kOff + 8];
                    }
                    c2Out[outOff + y * 10 + x] = sum > 0 ? sum : 0;
                }
            }
        }

        for (let f = 0; f < 12; f++) {
            const inOff = f * 100, outOff = f * 25;
            for (let y = 0; y < 5; y++) {
                const sy = y * 2;
                for (let x = 0; x < 5; x++) {
                    const i0 = inOff + sy * 10 + x * 2;
                    let m = c2Out[i0];
                    if (c2Out[i0 + 1] > m) m = c2Out[i0 + 1];
                    if (c2Out[i0 + 10] > m) m = c2Out[i0 + 10];
                    if (c2Out[i0 + 11] > m) m = c2Out[i0 + 11];
                    p2Out[outOff + y * 5 + x] = m;
                }
            }
        }

        for (let j = 0; j < 48; j++) {
            let sum = b3[j];
            const wOff = j * 300;
            for (let i = 0; i < 300; i++) sum += p2Out[i] * w3[wOff + i];
            fc1Out[j] = sum > 0 ? sum : 0;
        }

        let maxL = -Infinity;
        for (let j = 0; j < 10; j++) {
            let sum = b4[j];
            const wOff = j * 48;
            for (let i = 0; i < 48; i++) sum += fc1Out[i] * w4[wOff + i];
            logits[j] = sum;
            if (sum > maxL) maxL = sum;
        }

        let expSum = 0;
        const probs = new Float32Array(10);
        for (let j = 0; j < 10; j++) {
            const e = Math.exp(logits[j] - maxL);
            probs[j] = e;
            expSum += e;
        }
        let bestDigit = 0;
        for (let j = 0; j < 10; j++) {
            probs[j] /= expSum;
            if (probs[j] > probs[bestDigit]) bestDigit = j;
        }

        return {
            digit: String(bestDigit),
            confidence: probs[bestDigit],
            probs: Array.from(probs)
        };
    }

    if (typeof window !== "undefined") {
        window.RBSKDigitModel = { predictDigit };
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { predictDigit };
    }
})();

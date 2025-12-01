/**
 * API Service để gọi đến AI server
 * Logic y chang file draw (1).html
 */

import { API_CONFIG } from '../config/apiConfig';

// Helper: parse response an toàn (try .json(), fallback to text)
async function parseResponseSafely(response) {
  // Try JSON first
  try {
    const json = await response.clone().json();
    return { ok: response.ok, payload: json };
  } catch (err) {
    // Not JSON — try text
    try {
      const text = await response.clone().text();
      // try to parse stringified JSON inside text
      try {
        const parsed = JSON.parse(text);
        return { ok: response.ok, payload: parsed };
      } catch (_) {
        return { ok: response.ok, payload: text };
      }
    } catch (err2) {
      return { ok: response.ok, payload: null };
    }
  }
}

/**
 * Gọi API nhận diện món ăn
 * @param {File} imageFile - File ảnh để nhận diện
 * @returns {Promise<Object>} - Kết quả nhận diện
 */
export const recognizeFoodAPI = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    // Build full URL
    const url = API_CONFIG.BASE_URL 
      ? `${API_CONFIG.BASE_URL}${API_CONFIG.RECOGNIZE_ENDPOINT}`
      : API_CONFIG.RECOGNIZE_ENDPOINT;

    console.log('Calling API:', url);

    // Gọi API (điểm thay đổi: endpoint theo server của bạn)
    const response = await fetch(url, {
      method: 'POST',
      body: formData
    });

    const parsed = await parseResponseSafely(response);

    // Debug: in raw response object vào console để kiểm tra
    console.log('Raw fetch response object:', response);
    console.log('Parsed payload:', parsed.payload);

    if (!parsed.ok) {
      // Nếu server trả lỗi kèm body (text hoặc json)
      const payloadText = typeof parsed.payload === 'string' 
        ? parsed.payload 
        : JSON.stringify(parsed.payload);
      throw new Error(`Server error: ${response.status} — ${payloadText}`);
    }

    // parsed.payload có thể là:
    // 1) chính là object result (class_name, confidence, device_info)
    // 2) object bọc { data: { ... } } (ví dụ khi dùng wrapper)
    // 3) chuỗi hoặc khác
    let actual = parsed.payload;
    if (actual && typeof actual === 'object' && actual.data && typeof actual.data === 'object') {
      actual = actual.data;
    }

    if (!actual || typeof actual !== 'object') {
      throw new Error(`Không nhận được JSON hợp lệ từ server. Raw server reply: ${String(parsed.payload).slice(0, 800)}`);
    }

    // Lấy các trường (dùng Number() để convert nếu server trả string)
    const prediction = actual.class_name || actual.prediction || actual.ClassName || "Unknown";
    const confidence = Number(actual.confidence ?? actual.Confidence ?? actual.confidence_score ?? 0) || 0;
    const deviceInfo = actual.device_info || actual.device || null;

    let deviceStr = "Unknown device";
    if (deviceInfo && typeof deviceInfo === 'object') {
      const name = deviceInfo.device_name || deviceInfo.device || "Unknown";
      const cuda = (deviceInfo.cuda_available !== undefined) 
        ? deviceInfo.cuda_available 
        : (deviceInfo.cuda ? deviceInfo.cuda : "Unknown");
      deviceStr = `${name} (CUDA: ${cuda})`;
    }

    // Trả về kết quả chuẩn hóa
    return {
      prediction,
      confidence,
      deviceInfo: deviceStr,
      rawData: actual
    };

  } catch (err) {
    console.error('Fetch error:', err);
    throw err;
  }
};

const apiService = {
  recognizeFoodAPI
};

export default apiService;

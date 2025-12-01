import React from 'react';

const AnimatedBackground = () => {
  /* 
    ==========================================
    HƯỚNG DẪN: Thêm ảnh/GIF/Video động của bạn
    ==========================================
    
    🎬 HỖ TRỢ 3 LOẠI:
    1. Ảnh tĩnh (.jpg, .png, .webp)
    2. GIF động (.gif)
    3. Video ngắn (.mp4, .webm)
    
    ===== CÁCH 1: ẢNH TĨNH / GIF =====
    const backgroundType = 'image';
    const backgroundUrl = 'URL_ẢNH_HOẶC_GIF';
    
    ===== CÁCH 2: VIDEO =====
    const backgroundType = 'video';
    const backgroundUrl = 'URL_VIDEO.mp4';
    
    📹 ĐỀ XUẤT GIF/VIDEO ĐỘNG CHO WEBSITE FOOD:
    
    Chủ đề phù hợp:
    - 🍜 Nấu phở, mì Quảng (slow motion)
    - 🌾 Đồng lúa chuyển động nhẹ (wind effect)
    - 🎋 Tre rung trong gió
    - 💨 Khói từ bát phở nóng
    - 🍲 Food styling (cận cảnh món ăn)
    - 🏮 Đèn lồng lung linh
    - ⛅ Time-lapse mây trôi trên cánh đồng
    
    Nguồn GIF miễn phí:
    - GIPHY: https://giphy.com/ (tìm "vietnam", "cooking", "food")
    - Tenor: https://tenor.com/
    - Imgur: https://imgur.com/
    
    Video ngắn:
    - Pexels Videos: https://www.pexels.com/videos/
    - Pixabay: https://pixabay.com/videos/
    - Coverr: https://coverr.co/
    
    Tips:
    - GIF: < 5MB, loop smoothly
    - Video: < 10MB, 10-30 giây, loop
    - Tốc độ: Slow motion đẹp hơn
    - Màu sắc: Ấm áp, tông xanh/nâu
  */
  
  // ===== THAY ĐỔI Ở ĐÂY =====
  
  // Chọn loại: 'image' cho ảnh/GIF, 'video' cho video
  const backgroundType = 'image'; // Đổi thành 'video' nếu dùng video
  
  // URL ảnh/GIF/video của bạn
  const backgroundUrl = 'https://assets-v2.lottiefiles.com/a/bb6e4ee2-1176-11ee-b98f-cbfe002077ed/RPlsUiYnIk.gif';
  
  // Ví dụ GIF:
  // const backgroundType = 'image';
  // const backgroundUrl = 'https://media.giphy.com/media/xT0xeMA62E1XIlup68/giphy.gif';
  
  // Ví dụ Video:
  // const backgroundType = 'video';
  // const backgroundUrl = 'https://example.com/background-video.mp4';
  // const backgroundUrl = '/videos/vietnam-food.mp4';
  
  console.log('🎨 Background Type:', backgroundType);
  console.log('🖼️ Background URL:', backgroundUrl);
  
  // Nếu không có URL, return null
  if (!backgroundUrl || backgroundUrl.trim() === '') {
    console.log('❌ No background provided');
    return null;
  }

  console.log('✅ Rendering animated background');
  
  // Render video
  if (backgroundType === 'video') {
    return (
      <div className="animated-background">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="background-video"
        >
          <source src={backgroundUrl} type="video/mp4" />
          <source src={backgroundUrl.replace('.mp4', '.webm')} type="video/webm" />
        </video>
        <div className="background-overlay"></div>
      </div>
    );
  }
  
  // Render ảnh hoặc GIF
  return (
    <div 
      className="animated-background"
      style={{ 
        backgroundImage: `url('${backgroundUrl}')`
      }}
    >
      <div className="background-overlay"></div>
    </div>
  );
};

export default AnimatedBackground;

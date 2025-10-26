# 🌟 Professional Portfolio Website

Trang profile/portfolio chuyên nghiệp với thiết kế hiện đại, responsive và nhiều tính năng tương tác.

## ✨ Tính năng

- ✅ **Thiết kế hiện đại**: Giao diện gradient đẹp mắt, animations mượt mà
- ✅ **Responsive 100%**: Hoạt động hoàn hảo trên mọi thiết bị (Desktop, Tablet, Mobile)
- ✅ **Tối ưu SEO**: Meta tags và cấu trúc HTML semantic
- ✅ **Tương tác phong phú**: Animations, scroll effects, hover effects
- ✅ **Nút Download**: Tích hợp nút download CV và tools
- ✅ **Form liên hệ**: Form gửi tin nhắn với validation
- ✅ **Social Links**: Kết nối các trang mạng xã hội
- ✅ **Sections đầy đủ**:
  - Hero Section (Giới thiệu)
  - About (Về tôi)
  - Skills (Kỹ năng)
  - Projects (Dự án)
  - Tools (Công cụ với nút download)
  - Contact (Liên hệ)

## 🚀 Deploy lên GitHub Pages

### Bước 1: Tạo Repository mới
1. Đăng nhập vào [GitHub](https://github.com)
2. Tạo repository mới với tên: `username.github.io` (thay `username` bằng tên GitHub của bạn)
   - Hoặc tên bất kỳ nếu bạn muốn (ví dụ: `my-portfolio`)

### Bước 2: Upload code lên GitHub

#### Cách 1: Sử dụng Git (Khuyên dùng)
```bash
# Khởi tạo git repository
git init

# Add tất cả files
git add .

# Commit
git commit -m "Initial commit - Professional Portfolio"

# Thêm remote repository
git remote add origin https://github.com/username/username.github.io.git

# Push lên GitHub
git push -u origin main
```

#### Cách 2: Upload trực tiếp qua GitHub
1. Vào repository vừa tạo
2. Click "Add file" → "Upload files"
3. Kéo thả tất cả files (`index.html`, `styles.css`, `script.js`, `README.md`)
4. Click "Commit changes"

### Bước 3: Enable GitHub Pages
1. Vào repository của bạn trên GitHub
2. Click vào tab **Settings**
3. Scroll xuống phần **Pages** (trong menu bên trái)
4. Trong **Source**, chọn:
   - Branch: `main` (hoặc `master`)
   - Folder: `/ (root)`
5. Click **Save**

### Bước 4: Truy cập trang web
- Nếu repository tên là `username.github.io`: truy cập `https://username.github.io`
- Nếu repository tên khác: truy cập `https://username.github.io/repository-name`

Trang sẽ được deploy trong vòng 1-2 phút!

## 🎨 Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong `styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Màu chính */
    --secondary-color: #8b5cf6;    /* Màu phụ */
    --accent-color: #ec4899;       /* Màu nhấn */
    --dark-bg: #0f172a;            /* Nền tối */
    --light-bg: #1e293b;           /* Nền sáng */
}
```

### Thay đổi nội dung
1. **Thông tin cá nhân**: Mở `index.html` và tìm phần Hero Section
2. **Kỹ năng**: Sửa trong Skills Section
3. **Dự án**: Cập nhật Projects Section
4. **Liên hệ**: Thay đổi thông tin trong Contact Section

### Thêm ảnh đại diện
Thay thế phần `image-placeholder` trong `index.html`:

```html
<!-- Thay vì -->
<div class="image-placeholder">
    <i class="fas fa-user-circle"></i>
</div>

<!-- Sử dụng -->
<img src="path/to/your/image.jpg" alt="Your Name" class="profile-image">
```

### Thêm file CV thực để download
1. Tạo file PDF của CV (ví dụ: `CV-YourName.pdf`)
2. Upload file vào repository
3. Sửa link download trong `script.js`:

```javascript
document.getElementById('downloadCV').addEventListener('click', (e) => {
    e.preventDefault();
    
    // Thay đổi link này
    const link = document.createElement('a');
    link.href = 'CV-YourName.pdf';  // Đường dẫn đến file CV
    link.download = 'CV-YourName.pdf';
    link.click();
});
```

### Thêm tool để download
1. Upload file tool (zip, exe, etc.) vào repository
2. Cập nhật link trong `script.js`:

```javascript
document.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const toolName = btn.getAttribute('data-tool');
        
        // Map tool name to file
        const tools = {
            'tool1': 'tools/tool1.zip',
            'formatter': 'tools/formatter.zip',
            'palette': 'tools/palette.zip',
            // ... thêm tools khác
        };
        
        // Download file
        const link = document.createElement('a');
        link.href = tools[toolName];
        link.download = tools[toolName].split('/').pop();
        link.click();
    });
});
```

## 📱 Tương thích

- ✅ Chrome/Edge/Brave (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Cấu trúc thư mục

```
portfolio/
│
├── index.html          # Trang chính
├── styles.css          # Styling
├── script.js           # JavaScript logic
├── README.md           # Hướng dẫn
│
└── (Optional)
    ├── images/         # Thư mục chứa ảnh
    ├── tools/          # Thư mục chứa tools để download
    └── cv/             # Thư mục chứa CV
```

## 🔧 Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic
- **CSS3**: Flexbox, Grid, Animations, Custom Properties
- **JavaScript**: Vanilla JS (không dependencies)
- **Font Awesome 6.4.0**: Icons
- **Google Fonts**: Typography (có thể thêm)

## 💡 Tips

1. **Tối ưu ảnh**: Nén ảnh trước khi upload để trang load nhanh hơn
2. **Custom Domain**: Có thể kết nối domain riêng trong GitHub Pages Settings
3. **Analytics**: Thêm Google Analytics để theo dõi traffic
4. **SSL**: GitHub Pages tự động có HTTPS
5. **SEO**: Cập nhật meta description và title cho từng section

## 📝 License

MIT License - Bạn có thể tự do sử dụng và chỉnh sửa theo ý muốn.

## 🤝 Đóng góp

Nếu bạn có ý tưởng cải thiện hoặc phát hiện lỗi, hãy:
1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📧 Liên hệ

Nếu có câu hỏi hoặc cần hỗ trợ, hãy liên hệ qua:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Chúc bạn thành công với portfolio của mình! 🚀**


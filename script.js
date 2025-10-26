// Animate on Scroll
document.addEventListener('DOMContentLoaded', () => {
    // Add animation class to elements
    const animateElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => observer.observe(el));
});

// Download functionality
const downloadButtons = document.querySelectorAll('.btn-download');

downloadButtons.forEach(button => {
    button.addEventListener('click', async function() {
        const url = this.getAttribute('data-url');
        const toolName = this.getAttribute('data-name');
        
        // Check if URL is valid
        if (!url || url === '#') {
            showNotification(`${toolName} sẽ sớm có sẵn!`, 'warning');
            return;
        }
        
        // Prevent double click
        if (this.classList.contains('downloading')) {
            return;
        }
        
        // Change button state
        const originalHTML = this.innerHTML;
        this.classList.add('downloading');
        this.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Đang tải...</span>
            <div class="download-progress"></div>
        `;
        
        // Show downloading notification
        showNotification(`Đang tải ${toolName}...`, 'info');
        
        try {
            // Create a temporary link to trigger download
            const link = document.createElement('a');
            link.href = url;
            link.download = `${toolName}.zip`;
            link.style.display = 'none';
            document.body.appendChild(link);
            
            // Simulate download delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Trigger download
            link.click();
            document.body.removeChild(link);
            
            // Change to success state
            this.classList.remove('downloading');
            this.classList.add('success');
            this.innerHTML = `
                <i class="fas fa-check"></i>
                <span>Đã tải xuống!</span>
            `;
            
            showNotification(`${toolName} đã được tải xuống thành công!`, 'success');
            
            // Reset button after 3 seconds
            setTimeout(() => {
                this.classList.remove('success');
                this.innerHTML = originalHTML;
            }, 3000);
            
        } catch (error) {
            // Error handling
            this.classList.remove('downloading');
            this.innerHTML = originalHTML;
            showNotification(`Lỗi khi tải ${toolName}. Vui lòng thử lại!`, 'error');
            console.error('Download error:', error);
        }
    });
});

// Notification system
function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set icon based on type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="fas ${icons[type] || icons.info}"></i>
        <span>${message}</span>
    `;
    
    // Add to container
    container.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add hover effect sound (optional)
const toolCards = document.querySelectorAll('.tool-card');
toolCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScroll = (target) => {
        const targetPosition = target.offsetTop;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        const ease = (t, b, c, d) => {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        };
        
        requestAnimationFrame(animation);
    };
}

// Easter egg: Konami code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        showNotification('🎮 Konami Code activated! You are awesome!', 'success');
        document.body.style.animation = 'rainbow 2s ease infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// Console greeting
console.log('%c🛠️ Professional Tools Collection', 'font-size: 24px; color: #6366f1; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%c✨ Welcome Developer!', 'font-size: 16px; color: #8b5cf6; font-weight: bold;');
console.log('%cĐây là trang tools chuyên nghiệp. Tất cả tools đều miễn phí và an toàn!', 'font-size: 12px; color: #ec4899;');
console.log('%c🔗 GitHub: https://github.com', 'font-size: 12px; color: #cbd5e1;');

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${loadTime.toFixed(2)}ms`);
    
    if (loadTime > 3000) {
        console.warn('⚠️ Page load time is slow. Consider optimization.');
    } else {
        console.log('✅ Page load time is excellent!');
    }
});

// Add particle effect on click (optional visual enhancement)
document.addEventListener('click', (e) => {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: linear-gradient(135deg, #6366f1, #ec4899);
        border-radius: 50%;
        pointer-events: none;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        animation: particle-fade 0.8s ease-out forwards;
        z-index: 9999;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 800);
});

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particle-fade {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Track download statistics (could be extended to send to analytics)
let downloadStats = JSON.parse(localStorage.getItem('downloadStats') || '{}');

function trackDownload(toolName) {
    if (!downloadStats[toolName]) {
        downloadStats[toolName] = 0;
    }
    downloadStats[toolName]++;
    localStorage.setItem('downloadStats', JSON.stringify(downloadStats));
    console.log('📊 Download Stats:', downloadStats);
}

// Update download buttons with tracking
downloadButtons.forEach(button => {
    const originalClick = button.onclick;
    button.addEventListener('click', function() {
        const toolName = this.getAttribute('data-name');
        trackDownload(toolName);
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search (if you add search later)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        showNotification('🔍 Search feature coming soon!', 'info');
    }
    
    // Ctrl/Cmd + D to download featured tool
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        const featuredButton = document.querySelector('.tool-card .btn-download');
        if (featuredButton) {
            featuredButton.click();
        }
    }
});

// Dark/Light mode toggle preparation (for future enhancement)
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
console.log(`🌙 User prefers ${prefersDark.matches ? 'dark' : 'light'} mode`);

// Log loaded
console.log('✅ All scripts loaded successfully!');

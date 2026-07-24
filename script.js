// 花瓣飘落效果
function createPetals() {
    const petalContainer = document.createElement('div');
    petalContainer.className = 'petal-container';
    document.body.appendChild(petalContainer);
    
    const petalColors = ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FF1493', '#DB7093', '#FFE4E1', '#FCE4EC'];
    
    for (let i = 0; i < 20; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        // 随机颜色
        petal.style.backgroundColor = petalColors[Math.floor(Math.random() * petalColors.length)];
        
        // 随机位置
        petal.style.left = Math.random() * 100 + '%';
        
        // 随机大小
        const size = 15 + Math.random() * 20;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        
        // 随机动画时长
        const duration = 8 + Math.random() * 12;
        petal.style.animationDuration = duration + 's';
        
        // 随机延迟
        const delay = Math.random() * 10;
        petal.style.animationDelay = delay + 's';
        
        // 随机摇摆幅度
        const sway = Math.random() * 200 - 100;
        petal.style.setProperty('--sway', sway + 'px');
        
        petalContainer.appendChild(petal);
    }
}

// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    // 初始化花瓣效果
    createPetals();
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // 点击导航链接时关闭移动端菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });

    // 导航栏滚动高亮
    const sections = document.querySelectorAll('section');
    const navAnchor = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navAnchor.forEach(anchor => {
            anchor.classList.remove('active');
            if (anchor.getAttribute('href') === '#' + current) {
                anchor.classList.add('active');
            }
        });
    });

    // 分类点击效果
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            console.log('Selected category:', category);
            
            // 滚动到产品区域
            const featuredSection = document.getElementById('featured');
            if (featuredSection) {
                featuredSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 分类图片轮播效果
    const categorySliders = document.querySelectorAll('.category-image-slider');
    let sliderTimers = {};

    categoryItems.forEach((item, index) => {
        const slider = item.querySelector('.category-image-slider');
        const images = slider.querySelectorAll('img');
        let currentIndex = 0;

        // 鼠标悬停时开始轮播
        item.addEventListener('mouseenter', function() {
            if (images.length <= 1) return;
            
            // 清除之前的定时器
            if (sliderTimers[index]) {
                clearInterval(sliderTimers[index]);
            }

            // 设置定时器切换图片
            sliderTimers[index] = setInterval(() => {
                // 隐藏当前图片
                images[currentIndex].classList.remove('active');
                
                // 切换到下一张
                currentIndex = (currentIndex + 1) % images.length;
                
                // 显示新图片
                images[currentIndex].classList.add('active');
            }, 1500); // 1.5秒切换一次
        });

        // 鼠标离开时停止轮播，回到第一张
        item.addEventListener('mouseleave', function() {
            if (sliderTimers[index]) {
                clearInterval(sliderTimers[index]);
                sliderTimers[index] = null;
            }
            
            // 重置到第一张图片
            images.forEach((img, i) => {
                if (i === 0) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });
            currentIndex = 0;
        });
    });

    // 产品卡片交互 - 收藏和购物车
    const overlayBtns = document.querySelectorAll('.overlay-btn');
    const cartCount = document.querySelector('.cart-count');
    let cartNum = 0;

    overlayBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            
            // 收藏按钮
            if (icon.classList.contains('fa-heart')) {
                icon.classList.toggle('far');
                icon.classList.toggle('fas');
                icon.style.color = icon.classList.contains('fas') ? '#C2185B' : '';
            }
            
            // 购物车按钮
            if (icon.classList.contains('fa-shopping-bag')) {
                cartNum++;
                cartCount.textContent = cartNum;
                cartCount.style.opacity = '1';
                
                // 添加动画效果
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });

    // 表单提交处理
    const contactForm = document.querySelector('.contact-form form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const type = formData.get('type');
        const message = formData.get('message');

        // 简单验证
        if (!name || !phone) {
            alert('请填写姓名和联系电话');
            return;
        }

        // 模拟提交成功
        alert('预约提交成功！我们会尽快与您联系。');
        
        // 重置表单
        this.reset();
    });

    // 作品画廊点击放大效果
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const modal = document.createElement('div');
            modal.className = 'gallery-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <button class="modal-close">&times;</button>
                </div>
            `;
            document.body.appendChild(modal);

            // 关闭弹窗
            const closeBtn = modal.querySelector('.modal-close');
            closeBtn.addEventListener('click', () => {
                modal.remove();
            });

            // 点击背景关闭
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        });
    });

    // 添加画廊弹窗样式
    const style = document.createElement('style');
    style.textContent = `
        .gallery-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .modal-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            animation: zoomIn 0.3s ease;
        }

        @keyframes zoomIn {
            from { transform: scale(0.8); }
            to { transform: scale(1); }
        }

        .modal-content img {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 8px;
        }

        .modal-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 32px;
            cursor: pointer;
        }

        .modal-close:hover {
            color: #C2185B;
        }
    `;
    document.head.appendChild(style);

    // 页面加载动画
    const animateElements = document.querySelectorAll('.hero-content, .story-content, .product-card, .gallery-item, .review-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});
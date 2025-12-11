// components1/header.js
class AppHeader extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initStickyEffect();
        this.initMobileMenu();
    }

    render() {
        this.innerHTML = `
            <style>
                /* --- Header 樣式 --- */
                header {
                    /* [修改] 背景改為半透明黑色，讓 Header 區域 "深一點" */
                    background-color: rgba(0, 0, 0, 0.25); 
                    /* 也可以考慮加上漸層讓頂部更深：
                       background: linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0)); */
                       
                    box-shadow: none;
                    position: fixed;
                    top: 0;
                    width: 100%;
                    z-index: 1000;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(2px); /* 輕微模糊背景，增加質感 */
                }

                /* 當滾動時 (.scrolled)，變回 "白底深字" */
                body.scrolled header {
                    background-color: rgba(255, 255, 255, 0.95); /* 滾動後變白 */
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);      /* 加上陰影 */
                }

                .header-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 20px;
                    height: 100px;
                    transition: height 0.3s ease;
                }

                /* Logo 區域 */
                .logo-link img {
                    height: 80px;
                    transition: height 0.3s ease;
                    /* 如果 Logo 原本是深色字，可能需要濾鏡讓它在深底變白，視您的 Logo 圖檔而定 */
                    /* filter: brightness(0) invert(1); */ 
                }

                /* 導覽列容器 */
                .nav-menu {
                    display: flex;
                    align-items: center;
                    height: 100%;
                }

                /* 導覽項目樣式 */
                .nav-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-decoration: none;
                    
                    /* [修改] 預設文字顏色改為白色，因為背景變深了 */
                    color: #fff; 
                    
                    padding: 0 25px;
                    
                    /* [修改] 分隔線改為半透明白色 */
                    border-right: 1px solid rgba(255,255,255,0.3); 
                    
                    height: 60%;
                    transition: all 0.3s;
                }

                .nav-item:last-child {
                    border-right: none;
                }

                .nav-zh {
                    font-weight: bold;
                    font-size: 1.1rem;
                    margin-bottom: 2px;
                    letter-spacing: 1px;
                }

                .nav-en {
                    font-size: 0.8rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    /* [修改] 英文顏色改為淺灰白 */
                    color: rgba(255, 255, 255, 0.8); 
                }

                /* Hover 效果 (滑鼠移上去) */
                .nav-item:hover {
                     background-color: rgba(255, 255, 255, 0.1); /* 增加一個微弱的背景光 */
                }
                .nav-item:hover .nav-zh,
                .nav-item:hover .nav-en {
                    color: #FFD700; /* 金黃色 (Royal Gold) 或原本的紅色 */
                }

                /* --- Sticky 狀態下的顏色反轉 (白底深字) --- */
                body.scrolled .header-container {
                    height: 70px;
                }
                body.scrolled .logo-link img {
                    height: 50px;
                    /* filter: none;  如果上面有加濾鏡，這裡要取消 */
                }
                
                /* 滾動後：文字變回深色 */
                body.scrolled .nav-item {
                    color: #333; /* 深灰 */
                    border-right: 1px solid rgba(0,0,0,0.1); /* 分隔線變深 */
                }
                body.scrolled .nav-en {
                    display: none; /* 滾動時隱藏英文 */
                }
                /* 滾動後 Hover */
                body.scrolled .nav-item:hover {
                    background-color: transparent;
                }
                body.scrolled .nav-item:hover .nav-zh {
                    color: var(--royal-red); /* 變回品牌紅 */
                }

                /* 手機版隱藏桌機選單 */
                .mobile-menu-btn { display: none; }
                
                @media (max-width: 991px) {
                    .nav-menu { display: none; }
                    .mobile-menu-btn { 
                        display: block; 
                        font-size: 1.5rem; 
                        border:none; 
                        background:none;
                        color: #fff; /* 手機漢堡按鈕也改白色 */
                    }
                    /* 滾動後漢堡按鈕變深色 */
                    body.scrolled .mobile-menu-btn {
                        color: #333;
                    }
                    
                    header { background-color: rgba(255,255,255,0.95); } /* 手機版 Header 維持白底比較保險 */
                    .mobile-menu-btn { color: #333; } /* 手機版因為是白底，按鈕用深色 */
                }
            </style>

            <header>
                <div class="header-container">
                    <a href="#home" class="logo-link">
                        <img src="images/British_Royal_logo.png" alt="Logo">
                    </a>

                    <nav class="nav-menu">
                        <a href="#about" class="nav-item">
                            <span class="nav-zh">關於我們</span><span class="nav-en">About</span>
                        </a>
                        <a href="#news" class="nav-item">
                            <span class="nav-zh">最新消息</span><span class="nav-en">News</span>
                        </a>
                        <a href="#environment" class="nav-item">
                            <span class="nav-zh">教學環境</span><span class="nav-en">Environment</span>
                        </a>
                        <a href="#course" class="nav-item">
                            <span class="nav-zh">教學課程</span><span class="nav-en">Course</span>
                        </a>
                        <a href="#teacher" class="nav-item">
                            <span class="nav-zh">教學團隊</span><span class="nav-en">Team</span>
                        </a>
                        <a href="#article" class="nav-item">
                            <span class="nav-zh">學生作品</span><span class="nav-en">Work</span>
                        </a>
                         <a href="#contact" class="nav-item">
                            <span class="nav-zh">聯絡我們</span><span class="nav-en">Contact</span>
                        </a>
                    </nav>

                    <button class="mobile-menu-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu">
                        ☰
                    </button>
                </div>

                <div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu">
                    <div class="offcanvas-header">
                        <h5 class="offcanvas-title">選單</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>
                    </div>
                    <div class="offcanvas-body">
                        <a href="#about" class="nav-link p-3 border-bottom">關於我們</a>
                        <a href="#news" class="nav-link p-3 border-bottom">最新消息</a>
                        <a href="#environment" class="nav-link p-3 border-bottom">教學環境</a>
                        <a href="#course" class="nav-link p-3 border-bottom">教學課程</a>
                        <a href="#teacher" class="nav-link p-3 border-bottom">教學團隊</a>
                        <a href="#contact" class="nav-link p-3 border-bottom">聯絡我們</a>
                    </div>
                </div>
            </header>
        `;
    }

    // ... (initStickyEffect 和 initMobileMenu 函式保持不變，可直接複製) ...
    initStickyEffect() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                document.body.classList.add('scrolled');
            } else {
                document.body.classList.remove('scrolled');
            }
        });
    }

    initMobileMenu() {
        const links = this.querySelectorAll('.offcanvas-body a');
        const offcanvasElement = document.getElementById('mobileMenu');
        links.forEach(link => {
            link.addEventListener('click', () => {
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
                if (bsOffcanvas) bsOffcanvas.hide();
            });
        });
    }
}
customElements.define('app-header', AppHeader);
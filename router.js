// router.js
class Router {
    constructor() {
        this.routes = {
            '': 'home-page',        // 首頁
            '#home': 'home-page',
            '#about': 'about-page',
            '#news': 'news-page',
            '#environment': 'environment-page',
            '#course': 'course-page',
            '#teacher': 'teacher-page',
            '#article': 'article-page',
            '#contact': 'contact-page'
        };

        // 監聽網址 Hash 變化 [cite: 36]
        window.addEventListener('hashchange', () => this.loadRoute());
        // 初始載入
        window.addEventListener('DOMContentLoaded', () => this.loadRoute());
    }

    loadRoute() {
        const appContent = document.getElementById('app-content');
        const hash = window.location.hash || ''; // 取得當前 Hash
        const componentName = this.routes[hash] || 'home-page'; // 預設首頁或 404

        // 簡單的路由切換：清空內容 -> 插入新標籤
        appContent.innerHTML = `<${componentName}></${componentName}>`;

        // 滾動回頂端
        window.scrollTo(0, 0);

        console.log(`Router: Loaded ${componentName}`);
    }
}

// 啟動路由 [cite: 101]
new Router();
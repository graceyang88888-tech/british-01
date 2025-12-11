// pages/environment_page.js
class EnvironmentPage extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="container py-5">
                <h2 class="text-center mb-5" style="color: var(--royal-blue);">教學環境</h2>
                <div class="row g-4">
                    <div class="col-md-4"><img src="images/index.jpg" class="img-fluid rounded shadow hover-zoom"></div>
                    <div class="col-md-4"><img src="images/2.jpg" class="img-fluid rounded shadow hover-zoom"></div>
                    <div class="col-md-4"><img src="images/5.jpg" class="img-fluid rounded shadow hover-zoom"></div>
                    <div class="col-md-4 bg-light d-flex align-items-center justify-content-center text-muted" style="height:200px">教室一角</div>
                    <div class="col-md-4 bg-light d-flex align-items-center justify-content-center text-muted" style="height:200px">戶外遊樂區</div>
                    <div class="col-md-4 bg-light d-flex align-items-center justify-content-center text-muted" style="height:200px">圖書室</div>
                </div>
            </div>
        `;
    }
}
customElements.define('environment-page', EnvironmentPage);
// pages/contact_page.js
class ContactPage extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <div class="bg-light py-5 text-center">
                <div class="container">
                    <h2 class="fw-bold" style="color: var(--royal-blue);">聯絡我們</h2>
                    <p class="lead">歡迎預約參觀，讓我們為您詳細介紹校園環境</p>
                </div>
            </div>

            <div class="container py-5">
                <div class="row">
                    <div class="col-md-5 mb-4">
                        <h4 class="mb-3">英國皇家幼兒園</h4>
                        <ul class="list-unstyled">
                            <li class="mb-3">
                                <i class="bi bi-geo-alt-fill text-danger me-2"></i>
                                <strong>地址：</strong><br>
                                桃園市八德區廣福路278號1-2樓
                            </li>
                            <li class="mb-3">
                                <i class="bi bi-telephone-fill text-danger me-2"></i>
                                <strong>電話：</strong><br>
                                03-3643310
                            </li>
                            <li class="mb-3">
                                <i class="bi bi-clock-fill text-danger me-2"></i>
                                <strong>服務時間：</strong><br>
                                週一至週五 08:00 - 18:00
                            </li>
                        </ul>
                        <div class="alert alert-primary mt-4">
                            <strong><i class="bi bi-info-circle"></i> 溫馨提醒：</strong>
                            參觀前請先來電預約，以免影響上課活動。
                        </div>
                    </div>

                    <div class="col-md-7">
                        <div class="card shadow-sm">
                            <div class="card-body p-4">
                                <h4 class="card-title mb-4">線上預約 / 留言</h4>
                                <form onsubmit="alert('感謝您的留言！我們會盡快與您聯繫。'); return false;">
                                    <div class="mb-3">
                                        <label class="form-label">家長姓名</label>
                                        <input type="text" class="form-control" required>
                                    </div>
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">聯絡電話</label>
                                            <input type="tel" class="form-control" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Email</label>
                                            <input type="email" class="form-control">
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <label class="form-label">留言內容</label>
                                        <textarea class="form-control" rows="4"></textarea>
                                    </div>
                                    <button type="submit" class="btn btn-danger w-100">送出訊息</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="map-container w-100">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.997676757123!2d121.2945!3d24.966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU3JzU3LjYiTiAxMjHCsDE3JzQwLjIiRQ!5e0!3m2!1szh-TW!2stw!4v1620000000000!5m2!1szh-TW!2stw" 
                    width="100%" 
                    height="450" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        `;
    }
}
customElements.define('contact-page', ContactPage);
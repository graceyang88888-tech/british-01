// components1/footer.js
class AppFooter extends HTMLElement {
    connectedCallback() {
        // Light DOM [cite: 50]
        this.innerHTML = `
            <footer class="text-center">
                <div class="container">
                    <div class="row">
                        <div class="col-md-12 mb-3">
                            <a href="#home" class="text-white mx-2">首頁</a> | 
                             <a href="#contact" class="text-white mx-2">聯絡我們</a>
                        </div>
                        <div class="col-md-12">
                            <p class="mb-1">地址 : 桃園市八德區廣福路278號1-2樓</p>
                            <p class="mb-1">電話 : 03-3643310</p>
                            <p class="small mt-3">© 2024 英國皇家幼兒園 (British Royal Kindergarten). All Rights Reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}
customElements.define('app-footer', AppFooter);
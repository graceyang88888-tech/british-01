// components2/ai_chat_bot.js
class AiChatBot extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }); // Shadow DOM [cite: 17]
    }

    connectedCallback() {
        this.render();
        this.initEvents();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                /* Shadow DOM 樣式隔離 */
                .chat-widget {
                    position: fixed; /* [cite: 68] */
                    bottom: 20px;
                    right: 20px;
                    z-index: 9999;
                    font-family: sans-serif;
                }
                .chat-toggle-btn {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    border: none;
                    background-color: #fff;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    cursor: pointer;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .chat-toggle-btn img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .chat-window {
                    display: none; /* 預設隱藏 */
                    width: 300px;
                    height: 400px;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
                    flex-direction: column;
                    margin-bottom: 80px; /* 為了不蓋住按鈕 */
                    position: absolute;
                    bottom: 0;
                    right: 0;
                    overflow: hidden;
                }
                .chat-window.open {
                    display: flex;
                }
                .chat-header {
                    background-color: #002366; /* Royal Blue */
                    color: white;
                    padding: 10px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .close-btn {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 20px;
                    cursor: pointer;
                }
                .chat-body {
                    flex: 1;
                    padding: 10px;
                    overflow-y: auto;
                    background: #f8f9fa;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #666;
                }
            </style>

            <div class="chat-widget">
                <div class="chat-window" id="chatWindow">
                    <div class="chat-header">
                        <span>AI 客服助理</span>
                        <button class="close-btn" id="closeBtn">×</button> </div>
                    <div class="chat-body">
                        Gemini API 準備中... </div>
                </div>

                <button class="chat-toggle-btn" id="toggleBtn">
                    <img src="images/ai_chatbot.png" alt="AI Chat"> </button>
            </div>
        `;
    }

    initEvents() {
        const toggleBtn = this.shadowRoot.getElementById('toggleBtn');
        const closeBtn = this.shadowRoot.getElementById('closeBtn');
        const chatWindow = this.shadowRoot.getElementById('chatWindow');

        const toggleChat = () => {
            chatWindow.classList.toggle('open');
        };

        toggleBtn.addEventListener('click', toggleChat);
        closeBtn.addEventListener('click', () => chatWindow.classList.remove('open')); // [cite: 71]
    }
}
customElements.define('ai-chat-bot', AiChatBot);
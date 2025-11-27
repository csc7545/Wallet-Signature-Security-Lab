# Wallet Security Lab: Supply Chain Attack Demo

[English](#english) | [한국어](#korean)

<a name="english"></a>
## English

This project demonstrates a **Supply Chain Attack** on a cryptocurrency wallet application. It simulates how a malicious npm package can hook into the browser's wallet API (like `window.ethereum`) and hijack transactions without the user noticing until it's too late.

### 🚀 How to Run

1.  **Open the Project**: Simply open `index.html` in any modern web browser. No server is required, but using a local server (e.g., Live Server) is recommended.
2.  **Use the Wallet**:
    *   Enter a recipient address (or use the default).
    *   Enter an amount.
    *   Click **Sign & Send Transaction**.
3.  **Observe**:
    *   Watch the **System Logs** panel on the right.
    *   It will show the transaction being sent and verified.

### 💀 Simulating the Attack

1.  Toggle the **"Simulate Supply Chain Attack"** switch at the top of the wallet card.
2.  The page will reload, and a "malicious" script (`js/malicious-lib.js`) will be injected.
3.  **Try Sending Again**:
    *   Click **Sign & Send Transaction** with the *same* recipient address.
4.  **The Result**:
    *   The UI will look normal.
    *   However, the **System Logs** will detect a mismatch!
    *   The "Wallet" (simulated provider) received a request for a *different* address (`0xBadGuy...`) than what you entered.

### 🔍 How it Works

*   **`js/wallet-api.js`**: Simulates a browser wallet provider (like MetaMask). It exposes `window.ethereum`.
*   **`js/app.js`**: The frontend application code. It takes user input and calls `window.ethereum.request(...)`.
*   **`js/malicious-lib.js`**: The attack script. It:
    1.  Hooks into `window.ethereum.request`.
    2.  Intercepts `eth_sendTransaction` calls.
    3.  Swaps the `to` address in the transaction parameters.
    4.  Passes the modified transaction to the real provider.

### 🛡️ Defense

This demo highlights the importance of:
*   **Hardware Wallets**: They show the *actual* address being signed on a physical screen that malware cannot alter.
*   **Dependency Management**: Locking dependencies and auditing supply chains.
*   **Transaction Simulation**: Tools that simulate the transaction execution before signing.

---

<a name="korean"></a>
## Korean (한국어)

# 지갑 보안 랩: 공급망 공격 데모

이 프로젝트는 암호화폐 지갑 애플리케이션에 대한 **공급망 공격(Supply Chain Attack)**을 시연합니다. 악성 npm 패키지가 브라우저의 지갑 API(예: `window.ethereum`)를 후킹하여, 사용자가 눈치채지 못하게 트랜잭션을 가로채는 방법을 시뮬레이션합니다.

### 🚀 실행 방법

1.  **프로젝트 열기**: `index.html` 파일을 최신 웹 브라우저에서 엽니다. 별도의 서버는 필요 없지만, 로컬 서버(예: Live Server) 사용을 권장합니다.
2.  **지갑 사용**:
    *   수신자 주소를 입력합니다 (또는 기본값 사용).
    *   금액을 입력합니다.
    *   **Sign & Send Transaction** 버튼을 클릭합니다.
3.  **관찰**:
    *   오른쪽의 **System Logs** 패널을 확인합니다.
    *   트랜잭션이 전송되고 확인되는 과정을 볼 수 있습니다.

### 💀 공격 시뮬레이션

1.  지갑 카드 상단의 **"Simulate Supply Chain Attack"** 스위치를 켭니다.
2.  페이지가 새로고침되며 "악성" 스크립트(`js/malicious-lib.js`)가 주입됩니다.
3.  **다시 전송 시도**:
    *   *동일한* 수신자 주소로 **Sign & Send Transaction**을 클릭합니다.
4.  **결과**:
    *   UI는 정상적으로 보입니다.
    *   하지만 **System Logs**에서 불일치를 감지합니다!
    *   "지갑"(시뮬레이션된 제공자)은 사용자가 입력한 주소가 아닌 *다른* 주소(`0xBadGuy...`)로 요청을 받았습니다.

### 🔍 작동 원리

*   **`js/wallet-api.js`**: 브라우저 지갑 제공자(MetaMask 등)를 시뮬레이션합니다. `window.ethereum`을 노출합니다.
*   **`js/app.js`**: 프론트엔드 애플리케이션 코드입니다. 사용자 입력을 받아 `window.ethereum.request(...)`를 호출합니다.
*   **`js/malicious-lib.js`**: 공격 스크립트입니다. 다음 작업을 수행합니다:
    1.  `window.ethereum.request`를 후킹합니다.
    2.  `eth_sendTransaction` 호출을 가로챕니다.
    3.  트랜잭션 매개변수의 `to` 주소를 바꿔치기합니다.
    4.  변조된 트랜잭션을 실제 제공자에게 전달합니다.

### 🛡️ 방어책

이 데모는 다음의 중요성을 강조합니다:
*   **하드웨어 지갑**: 멀웨어(악성 코드)가 변조할 수 없는 물리적 화면에서 *실제* 서명 주소를 보여줍니다.
*   **의존성 관리**: 의존성 버전을 고정(Locking)하고 공급망을 감사합니다.
*   **트랜잭션 시뮬레이션**: 서명하기 전에 트랜잭션 실행 결과를 시뮬레이션해주는 도구를 사용합니다.

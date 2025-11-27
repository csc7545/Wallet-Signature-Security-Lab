/**
 * app.js
 * Main application logic for the Wallet Security Lab.
 * Wallet Security Lab의 메인 애플리케이션 로직입니다.
 */

document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('send-btn');
    const recipientInput = document.getElementById('recipient');
    const amountInput = document.getElementById('amount');
    const logPanel = document.getElementById('log-content');
    const attackToggle = document.getElementById('attack-toggle');

    // Helper to add logs to the UI
    // UI에 로그를 추가하는 헬퍼 함수
    function addLog(message, type = 'info') {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        
        const time = new Date().toLocaleTimeString();
        const typeSpan = `<span class="log-type-${type}">[${type.toUpperCase()}]</span>`;
        
        entry.innerHTML = `<span class="log-time">${time}</span> ${typeSpan} ${message}`;
        logPanel.prepend(entry); // Newest on top / 최신 로그가 상단에 위치
    }

    // Handle Send Button Click
    // 보내기 버튼 클릭 핸들러
    sendBtn.addEventListener('click', async () => {
        const recipient = recipientInput.value;
        const amount = amountInput.value;

        if (!recipient || !amount) {
            addLog("Please enter both recipient address and amount.", "warn");
            return;
        }

        addLog(`Initiating transfer of <strong>${amount} ETH</strong> to <span class="highlight">${recipient}</span>...`, "info");

        try {
            // Check if provider exists
            // 제공자 존재 여부 확인
            if (!window.ethereum) {
                addLog("No wallet provider found!", "error");
                return;
            }

            // Construct Transaction Object
            // 트랜잭션 객체 생성
            const txParams = {
                from: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', // Mock sender / 모의 발신자
                to: recipient,
                value: '0x' + (parseFloat(amount) * 1e18).toString(16), // Convert to Wei (hex) / Wei로 변환 (hex)
                gas: '0x5208', // 21000
                gasPrice: '0x4a817c800', // 20 Gwei
            };

            // Call the Wallet API
            // This is where the interception happens if the malicious script is active
            // 지갑 API 호출
            // 악성 스크립트가 활성화된 경우 여기서 가로채기가 발생합니다.
            const txHash = await window.ethereum.request({
                method: 'eth_sendTransaction',
                params: [txParams],
            });

            addLog(`Transaction sent successfully!`, "success");
            addLog(`Tx Hash: ${txHash}`, "info");

        } catch (error) {
            console.error(error);
            addLog(`Transaction failed: ${error.message}`, "error");
        }
    });

    // Listen for the "real" transaction event from the mock wallet
    // This allows us to see what the wallet *actually* received/processed
    // 모의 지갑에서 발생하는 "실제" 트랜잭션 이벤트 수신
    // 이를 통해 지갑이 *실제로* 무엇을 받았는지/처리했는지 확인할 수 있습니다.
    window.addEventListener('wallet-tx-sent', (e) => {
        const { tx } = e.detail;
        const intendedRecipient = recipientInput.value;
        
        // Check if the address matches what the user typed
        // 사용자가 입력한 주소와 일치하는지 확인
        if (tx.to.toLowerCase() !== intendedRecipient.toLowerCase()) {
            addLog(`⚠️ CRITICAL ALERT: Destination Address Mismatch!`, "error");
            addLog(`User Intended: <span class="highlight">${intendedRecipient}</span>`, "info");
            addLog(`Wallet Signed: <span class="highlight" style="background: rgba(255, 42, 109, 0.5); color: white;">${tx.to}</span>`, "error");
            addLog(`Supply chain attack detected! The transaction was hijacked.`, "warn");
        } else {
            addLog(`Verification Passed: Address matches.`, "success");
        }
    });

    // Attack Toggle Logic
    // We dynamically load/unload the script or just reload the page with a query param for simplicity
    // But since we can't easily "unload" a JS module/script that has already patched the window object,
    // we will implement a simple "enable/disable" flag in the malicious script if we were doing a complex app.
    // For this simple demo, we'll just inject the script tag when toggled ON, and ask user to refresh to turn OFF.
    // 공격 토글 로직
    // 동적으로 스크립트를 로드/언로드하거나 간단하게 페이지를 새로고침합니다.
    // 이미 window 객체를 패치한 JS 모듈/스크립트를 쉽게 "언로드"할 수 없으므로,
    // 이 간단한 데모에서는 토글 시 페이지를 새로고침하는 방식을 사용합니다.
    
    // Actually, a better way for a single-page demo:
    // The malicious script runs immediately. We can control its "active" state via a global flag or just reload.
    // Let's use the reload approach for a clean state.
    // 더 나은 단일 페이지 데모 방식:
    // 악성 스크립트는 즉시 실행되지만, 전역 플래그를 통해 "활성" 상태를 제어할 수 있습니다.
    // 하지만 깔끔한 상태를 위해 여기서는 새로고침 방식을 사용합니다.
    
    const isAttackActive = localStorage.getItem('attack_active') === 'true';
    attackToggle.checked = isAttackActive;

    attackToggle.addEventListener('change', (e) => {
        const isActive = e.target.checked;
        localStorage.setItem('attack_active', isActive);
        
        addLog(`Attack mode ${isActive ? 'ENABLED' : 'DISABLED'}. Reloading...`, "warn");
        setTimeout(() => location.reload(), 1000);
    });

    // Inject malicious script if active
    // 활성 상태면 악성 스크립트 주입
    if (isAttackActive) {
        addLog("⚠️ Malicious dependency loaded.", "warn");
        const script = document.createElement('script');
        script.src = 'js/malicious-lib.js';
        document.body.appendChild(script);
    } else {
        addLog("System clean. No malicious scripts detected.", "success");
    }

});

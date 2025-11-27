/**
 * wallet-api.js
 * Simulates a browser wallet provider (e.g., window.ethereum)
 * 브라우저 지갑 제공자(예: window.ethereum)를 시뮬레이션합니다.
 */

class MockWalletProvider {
    constructor() {
        this.isMetaMask = true;
        this.chainId = '0x1'; // Mainnet / 메인넷
        console.log("%c[WalletAPI] Provider initialized", "color: #05ffa1");
    }

    async request({ method, params }) {
        console.log(`%c[WalletAPI] Received request: ${method}`, "color: #00f3ff", params);

        // Simulate network delay
        // 네트워크 지연 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 800));

        if (method === 'eth_sendTransaction') {
            const tx = params[0];
            return this.handleSendTransaction(tx);
        }

        if (method === 'eth_accounts') {
            return ['0x71C7656EC7ab88b098defB751B7401B5f6d8976F']; // Mock user address / 모의 사용자 주소
        }

        throw new Error(`Method ${method} not implemented in mock provider`);
    }

    handleSendTransaction(tx) {
        // In a real wallet, this would open a popup for user confirmation.
        // Here we just "process" it and return a mock hash.
        // 실제 지갑에서는 여기서 사용자 확인 팝업을 띄웁니다.
        // 여기서는 단순히 "처리"하고 모의 해시를 반환합니다.
        
        console.log("%c[WalletAPI] Processing Transaction...", "color: #e0e0e0");
        console.table(tx);

        // Validate basic fields
        // 기본 필드 검증
        if (!tx.to || !tx.value) {
            throw new Error("Invalid transaction parameters");
        }

        // Generate a mock transaction hash
        // 모의 트랜잭션 해시 생성
        const txHash = "0x" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
        
        console.log(`%c[WalletAPI] Transaction Broadcasted! Hash: ${txHash}`, "color: #05ffa1; font-weight: bold");
        
        // Dispatch a custom event so the UI can react (for demo purposes)
        // UI가 반응할 수 있도록 커스텀 이벤트 발송 (데모 목적)
        window.dispatchEvent(new CustomEvent('wallet-tx-sent', { detail: { tx, txHash } }));

        return txHash;
    }
}

// Inject into window
// window 객체에 주입
window.ethereum = new MockWalletProvider();

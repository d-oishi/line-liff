document.addEventListener("DOMContentLoaded", function() {
    // LIFF IDをここに設定してください
    const LIFF_ID = "2008668608-AMMvYmzM";

    liff.init({
        liffId: LIFF_ID
    }).then(() => {
        if (!liff.isLoggedIn()) {
            liff.login();
        } else {
            initializeApp();
        }
    }).catch((err) => {
        console.error('LIFF Initialization failed', err);
        document.getElementById('error').classList.remove('hidden');
        document.getElementById('error-message').textContent = err.toString();
    });

    function initializeApp() {
        liff.getProfile().then(profile => {
            document.getElementById('profile').classList.remove('hidden');
            document.getElementById('pictureUrl').src = profile.pictureUrl;
            document.getElementById('displayName').textContent = profile.displayName;
            document.getElementById('userId').textContent = "UserID: " + profile.userId;
            document.getElementById('statusMessage').textContent = profile.statusMessage;
        }).catch(err => {
            console.error('Failed to get profile', err);
            document.getElementById('error').classList.remove('hidden');
            document.getElementById('error-message').textContent = "Profile Error: " + err.toString();
        });

        document.getElementById('btn-close').addEventListener('click', () => {
            if (liff.isInClient()) {
                liff.closeWindow();
            } else {
                alert('LINEアプリ内でのみ閉じることができます。');
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const STUDENT_NIM = '2581034';
    const lastTwoDigits = parseInt(STUDENT_NIM.slice(-2), 10);
    const postId = lastTwoDigits === 0 ? 100 : lastTwoDigits;
    const apiUrl = `https://jsonplaceholder.typicode.com/posts/${postId}`;

    const loadingState = document.getElementById('loading-state');
    const errorState = document.getElementById('error-state');
    const errorMessage = document.getElementById('error-message');
    const postCard = document.getElementById('post-card');
    const reloadBtn = document.getElementById('reload-post-btn');
    const retryBtn = document.getElementById('retry-btn');

    async function fetchPostData() {
        loadingState.classList.remove('hidden');
        errorState.classList.add('hidden');
        postCard.classList.add('hidden');

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP Error ${response.status}: Data postingan tidak ditemukan.`);
            }

            const data = await response.json();
            if (!data || !data.id) {
                throw new Error('Data yang diterima dari server kosong atau tidak valid.');
            }

            document.getElementById('post-id').textContent = data.id;
            document.getElementById('post-user-id').textContent = data.userId;
            document.getElementById('post-title').textContent = data.title;
            document.getElementById('post-body').textContent = data.body;

            document.getElementById('table-post-id').textContent = data.id;
            document.getElementById('table-post-title').textContent = data.title;
            document.getElementById('table-post-body').textContent = data.body;

            loadingState.classList.add('hidden');
            postCard.classList.remove('hidden');
        } catch (err) {
            loadingState.classList.add('hidden');
            errorMessage.textContent = err.message || 'Gagal mengambil data dari JSONPlaceholder API.';
            errorState.classList.remove('hidden');
        }
    }

    if (reloadBtn) reloadBtn.addEventListener('click', fetchPostData);
    if (retryBtn) retryBtn.addEventListener('click', fetchPostData);

    fetchPostData();
});

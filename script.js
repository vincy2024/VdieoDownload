document.addEventListener('DOMContentLoaded', function() {
    // Password verification
    const passwordContainer = document.getElementById('password-container');
    const mainContainer = document.getElementById('main-container');
    const passwordInput = document.getElementById('password-input');
    const passwordSubmit = document.getElementById('password-submit');
    const passwordError = document.getElementById('password-error');
    
    // Main functionality elements
    const shareLinkInput = document.getElementById('share-link');
    const parseBtn = document.getElementById('parse-btn');
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const errorMessage = document.getElementById('error-message');
    const errorText = document.querySelector('.error-text');
    
    // Result elements
    const videoTitle = document.getElementById('video-title');
    const coverPreview = document.getElementById('cover-preview');
    const videoPreview = document.getElementById('video-preview');
    const downloadCover = document.getElementById('download-cover');
    const downloadVideo = document.getElementById('download-video');
    
    // API key - replace with your actual key
    const apiKey = 'd16dbd7c73c1445bb3832c243b03e3aa'; // Replace with your actual API key
    
    // Password verification
    passwordSubmit.addEventListener('click', function() {
        const password = passwordInput.value.trim();
        if (password === '123456') {
            passwordContainer.classList.add('hidden');
            mainContainer.classList.remove('hidden');
        } else {
            passwordError.textContent = '密码错误，请重试';
        }
    });
    
    // Enter key for password
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            passwordSubmit.click();
        }
    });
    
    // Extract URL from share text using regex
    function extractUrl(text) {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const matches = text.match(urlRegex);
        return matches ? matches[0] : null;
    }
    
    // Parse button click event
    parseBtn.addEventListener('click', function() {
        const shareText = shareLinkInput.value.trim();
        const url = extractUrl(shareText);
        
        if (!url) {
            showError('无法识别链接，请确保包含有效的分享链接');
            return;
        }
        
        // Show loading
        loading.classList.remove('hidden');
        result.classList.add('hidden');
        errorMessage.classList.add('hidden');
        
        // Call API to parse the video
        parseVideo(url);
    });
    
    // Parse video function
    function parseVideo(url) {
        const apiUrl = `https://api.guijianpan.com/waterRemoveDetail/xxmQsyByAk?ak=${apiKey}&link=${encodeURIComponent(url)}`;
        
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                loading.classList.add('hidden');
                
                if (data.code === '10000' && data.content && data.content.success) {
                    displayResult(data.content);
                } else {
                    showError(`解析失败: ${data.msg || '未知错误'}`);
                }
            })
            .catch(error => {
                loading.classList.add('hidden');
                showError(`请求出错: ${error.message}`);
            });
    }
    
    // Display result function
    function displayResult(content) {
        // Set video title
        videoTitle.textContent = content.title || '未知标题';
        
        // Set cover image
        if (content.cover) {
            coverPreview.src = content.cover;
            downloadCover.dataset.url = content.cover;
            downloadCover.disabled = false;
        } else {
            coverPreview.src = '';
            downloadCover.disabled = true;
        }
        
        // Set video
        if (content.url) {
            videoPreview.src = content.url;
            downloadVideo.dataset.url = content.url;
            downloadVideo.disabled = false;
        } else {
            videoPreview.src = '';
            downloadVideo.disabled = true;
        }
        
        // Show result
        result.classList.remove('hidden');
    }
    
    // Show error function
    function showError(message) {
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
    }
    
    // Download functions
    downloadCover.addEventListener('click', function() {
        if (this.dataset.url) {
            downloadFile(this.dataset.url, '封面图片.jpg');
        }
    });
    
    downloadVideo.addEventListener('click', function() {
        if (this.dataset.url) {
            downloadFile(this.dataset.url, '无水印视频.mp4');
        }
    });
    
    // Download file function
    function downloadFile(url, filename) {
        // Create a temporary anchor element
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
});
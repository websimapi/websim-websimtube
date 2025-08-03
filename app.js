const videoGrid = document.querySelector('.video-grid');

const videos = [
    {
        thumbnail: 'thumbnail1.png',
        avatar: 'avatar1.png',
        title: 'Exploring the Majestic Mountains - A Grand Adventure in the Alps',
        channel: 'NatureWalks',
        views: '1.2M views',
        timestamp: '2 weeks ago'
    },
    {
        thumbnail: 'thumbnail2.png',
        avatar: 'avatar2.png',
        title: 'Building the Ultimate Gaming PC in 2024 (4K BEAST)',
        channel: 'TechSource',
        views: '890K views',
        timestamp: '5 days ago'
    },
    {
        thumbnail: 'thumbnail3.png',
        avatar: 'avatar3.png',
        title: 'How to Cook the Perfect Ribeye Steak Every Time',
        channel: 'GoodEats',
        views: '3.1M views',
        timestamp: '1 month ago'
    },
    {
        thumbnail: 'thumbnail4.png',
        avatar: 'avatar4.png',
        title: 'A Deep Dive into JavaScript Promises and Async/Await',
        channel: 'CodeWizard',
        views: '300K views',
        timestamp: '3 weeks ago'
    },
    {
        thumbnail: 'thumbnail5.png',
        avatar: 'avatar5.png',
        title: 'My 5 AM Morning Routine for Maximum Productivity',
        channel: 'LifeHacks',
        views: '550K views',
        timestamp: '1 week ago'
    },
    {
        thumbnail: 'thumbnail6.png',
        avatar: 'avatar6.png',
        title: 'The Rise and Fall of the Roman Empire: A Complete History',
        channel: 'HistoryBuff',
        views: '2.5M views',
        timestamp: '2 months ago'
    },
    {
        thumbnail: 'thumbnail7.png',
        avatar: 'avatar1.png',
        title: 'Coastal Wonders: A Journey Along the Pacific Highway',
        channel: 'NatureWalks',
        views: '780K views',
        timestamp: '1 day ago'
    },
    {
        thumbnail: 'thumbnail8.png',
        avatar: 'avatar2.png',
        title: 'Is This Budget Laptop ACTUALLY Good?',
        channel: 'TechSource',
        views: '412K views',
        timestamp: '10 days ago'
    }
];

function renderVideos() {
    if (!videoGrid) return;
    videoGrid.innerHTML = videos.map(video => `
        <div class="video-card">
            <div class="thumbnail">
                <img src="${video.thumbnail}" alt="Video thumbnail">
            </div>
            <div class="video-info">
                <div class="channel-avatar">
                    <img src="${video.avatar}" alt="Channel avatar">
                </div>
                <div class="video-details">
                    <h3 class="video-title">${video.title}</h3>
                    <p class="channel-name">${video.channel}</p>
                    <p class="video-stats">${video.views} &bull; ${video.timestamp}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function handleMobileNav() {
    const menuIcon = document.querySelector('.left-section .material-icons');
    const sidebar = document.querySelector('.sidebar');

    if (menuIcon && sidebar) {
        menuIcon.addEventListener('click', () => {
            sidebar.classList.toggle('visible');
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderVideos();
    handleMobileNav();
});
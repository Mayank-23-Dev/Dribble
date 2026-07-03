document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const popularBtn = document.getElementById('popularBtn');
    const popularMenu = document.getElementById('popularMenu');

    if (popularBtn && popularMenu) {
        popularBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            popularMenu.classList.toggle('open');
        });

        const dropdownItems = popularMenu.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                dropdownItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                popularBtn.innerHTML = `${item.textContent.trim()} <i class="ri-arrow-down-s-line"></i>`;
                popularMenu.classList.remove('open');
            });
        });
    }

    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            categoryLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    const filterBtn = document.getElementById('filterBtn');
    const filterPanel = document.getElementById('filterPanel');

    if (filterBtn && filterPanel) {
        filterBtn.addEventListener('click', () => {
            filterBtn.classList.toggle('active');
            filterPanel.classList.toggle('open');
        });
    }

    document.querySelectorAll('.filter-opt-tag').forEach(tag => {
        tag.addEventListener('click', () => tag.classList.toggle('active'));
    });

    const colorDots = document.querySelectorAll('.color-dot');
    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            colorDots.forEach(d => {
                if (d !== dot) d.classList.remove('active');
            });
            dot.classList.toggle('active');
        });
    });

    document.querySelectorAll('.shot-media-container').forEach(container => {
        const video = container.querySelector('video');
        if (video) {
            container.addEventListener('mouseenter', () => {
                video.play().catch(() => {});
            });
            container.addEventListener('mouseleave', () => video.pause());
        }
    });

    const cards = document.querySelectorAll('.shot-card');
    cards.forEach(card => {
        const overlayLikeBtn = card.querySelector('.shot-overlay .ri-heart-3-line, .shot-overlay .ri-heart-3-fill');
        const bottomLikeContainer = card.querySelector('.shot-stats .stat-item:first-child');
        const likeCountSpan = bottomLikeContainer ? bottomLikeContainer.querySelector('span') : null;

        let liked = false;
        let originalCount = likeCountSpan ? parseInt(likeCountSpan.textContent.trim(), 10) || 0 : 0;

        function toggleLike(e) {
            if (e) e.stopPropagation();
            liked = !liked;

            if (overlayLikeBtn) {
                overlayLikeBtn.className = liked ? 'ri-heart-3-fill p-3' : 'ri-heart-3-line p-3';
                overlayLikeBtn.style.color = liked ? 'var(--primary)' : 'black';
            }

            if (bottomLikeContainer) {
                bottomLikeContainer.classList.toggle('like-active', liked);
            }

            if (likeCountSpan) {
                likeCountSpan.textContent = liked ? originalCount + 1 : originalCount;
            }
        }

        if (overlayLikeBtn) overlayLikeBtn.parentElement.addEventListener('click', toggleLike);
        if (bottomLikeContainer) bottomLikeContainer.addEventListener('click', toggleLike);

        const overlayBookmarkBtn = card.querySelector('.shot-overlay .ri-bookmark-line, .shot-overlay .ri-bookmark-fill');
        let bookmarked = false;

        if (overlayBookmarkBtn) {
            overlayBookmarkBtn.parentElement.addEventListener('click', (e) => {
                e.stopPropagation();
                bookmarked = !bookmarked;
                overlayBookmarkBtn.className = bookmarked ? 'ri-bookmark-fill p-3' : 'ri-bookmark-line p-3';
                overlayBookmarkBtn.style.color = bookmarked ? 'var(--primary)' : 'black';
            });
        }
    });

    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    document.addEventListener('click', (e) => {
        if (popularMenu && !popularBtn.contains(e.target) && !popularMenu.contains(e.target)) {
            popularMenu.classList.remove('open');
        }
    });
});

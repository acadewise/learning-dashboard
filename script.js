document.addEventListener('DOMContentLoaded', function() {
    const continueBtns = document.querySelectorAll('.continue-btn');
    const navItems = document.querySelectorAll('.nav-item');
    const searchInput = document.querySelector('.search-box input');
    const iconBtn = document.querySelector('.icon-btn');
    
    continueBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const courseName = this.closest('.course-progress-item').querySelector('h4').textContent;
            this.textContent = 'Loading...';
            this.style.opacity = '0.7';
            
            setTimeout(() => {
                this.textContent = 'Launching...';
                setTimeout(() => {
                    console.log('Continuing course:', courseName);
                    alert(`Launching: ${courseName}`);
                    this.textContent = 'Continue';
                    this.style.opacity = '1';
                }, 500);
            }, 800);
        });
    });
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            const section = this.querySelector('span').textContent;
            console.log('Navigating to:', section);
        });
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim()) {
            console.log('Searching for:', this.value);
            alert(`Searching for: ${this.value}`);
        }
    });
    
    iconBtn.addEventListener('click', function() {
        alert('You have 3 new notifications:\n\n1. New course assignment posted\n2. Live session starts in 30 minutes\n3. You earned a new achievement!');
    });
    
    const progressBars = document.querySelectorAll('.progress-fill');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
            }
        });
    }, observerOptions);
    
    progressBars.forEach(bar => observer.observe(bar));
    
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    const userProfile = document.querySelector('.user-profile');
    userProfile.addEventListener('click', function() {
        alert('Profile menu would open here');
    });
    
    const courseItems = document.querySelectorAll('.course-progress-item');
    courseItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!e.target.classList.contains('continue-btn')) {
                const courseName = this.querySelector('h4').textContent;
                console.log('Course clicked:', courseName);
            }
        });
    });
    
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    leaderboardItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease-out';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
});

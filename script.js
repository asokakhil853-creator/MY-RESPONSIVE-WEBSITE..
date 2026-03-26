// Sidebar interaction
const menuItems = document.querySelectorAll('.menu-item');

// Function to remove active class from all menu items
const changeActiveItem = () => {
    menuItems.forEach(item => {
        item.classList.remove('active');
    })
}

// Add click event to each menu item
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        changeActiveItem();
        item.classList.add('active');
        // Hide notifications count when clicked
        if (item.id != 'notifications') {
            const notifCount = document.querySelector('.notification-count');
            if(notifCount) notifCount.style.display = 'block';
        } else {
            const notifCount = document.querySelector('.notification-count');
            if(notifCount) notifCount.style.display = 'none';
        }
    })
})

// Simulated like button interaction
const interactionButtons = document.querySelectorAll('.interaction-buttons span:first-child');
interactionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        // Toggle like state
        if (icon.classList.contains('bx-heart')) {
            icon.classList.remove('bx-heart');
            icon.classList.add('bxs-heart');
            icon.style.color = '#ff6b6b'; // Danger color for like
            // Add a punch animation
            icon.style.transform = 'scale(1.2)';
            setTimeout(() => icon.style.transform = 'scale(1)', 200);
        } else {
            icon.classList.add('bx-heart');
            icon.classList.remove('bxs-heart');
            icon.style.color = ''; // Reset to default
        }
    })
})

// Bookmark interaction
const bookmarkButtons = document.querySelectorAll('.bookmark span');
bookmarkButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        if (icon.classList.contains('bx-bookmark')) {
            icon.classList.remove('bx-bookmark');
            icon.classList.add('bxs-bookmark');
            icon.style.color = 'var(--color-primary)';
        } else {
            icon.classList.add('bx-bookmark');
            icon.classList.remove('bxs-bookmark');
            icon.style.color = '';
        }
    })
})

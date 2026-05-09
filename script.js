/**
 * Toggles the visibility of a detail panel.
 * Only one panel is allowed to be open at a time within the same phase or globally.
 * @param {string} id - The ID of the panel to toggle.
 */
function toggle(id) {
    const el = document.getElementById(id);
    const isCurrentlyOpen = el.classList.contains('open');

    // Close all open panels
    const allPanels = document.querySelectorAll('.detail-panel');
    allPanels.forEach(panel => {
        panel.classList.remove('open');
    });

    // If it wasn't open, open it now
    if (!isCurrentlyOpen) {
        el.classList.add('open');
        
        // Optional: Smooth scroll to the panel if it's on mobile
        if (window.innerWidth < 600) {
            setTimeout(() => {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    }
}

/**
 * Closes a specific panel by ID.
 * @param {string} id - The ID of the panel to close.
 */
function close_panel(id) {
    const el = document.getElementById(id);
    if (el) {
        el.classList.remove('open');
    }
}

// Add event listener to close panels when clicking outside (Optional Enhancement)
document.addEventListener('click', function(event) {
    const isTopicCard = event.target.closest('.topic-card');
    const isDetailPanel = event.target.closest('.detail-content');
    
    if (!isTopicCard && !isDetailPanel) {
        const allPanels = document.querySelectorAll('.detail-panel');
        allPanels.forEach(panel => {
            panel.classList.remove('open');
        });
    }
});
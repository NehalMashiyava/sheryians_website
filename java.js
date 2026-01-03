<script>
const buttons = document.querySelectorAll('.expand-btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const content = button.parentElement.nextElementSibling;
    const isOpen = content.style.display === 'block';
    
    // Hide all others (optional)
    document.querySelectorAll('.course-content').forEach(c => c.style.display = 'none');
    document.querySelectorAll('.expand-btn').forEach(b => b.textContent = 'Expand ▼');
    
    // Toggle current one
    if (!isOpen) {
      content.style.display = 'block';
      button.textContent = 'Collapse ▲';
    }
  });
});
</script>

(function() {
    // Create the toggle button
    const btn = document.createElement('button');
    btn.textContent = 'Enable Visual Edit';
    btn.id = 'ddc-visual-editor-toggle';
    
    // Apply styles to the button
    Object.assign(btn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: '999999',
        padding: '12px 24px',
        backgroundColor: '#E07B39', // Accent color from CSS
        color: '#ffffff',
        border: 'none',
        borderRadius: '50px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        fontFamily: '"Montserrat", sans-serif',
        fontWeight: '600',
        fontSize: '13px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        transition: 'all 0.3s ease'
    });

    document.body.appendChild(btn);

    let isEditing = false;
    
    // Elements to make editable
    const selector = 'h1, h2, h3, h4, h5, p, span, a, li, blockquote, div.ddc-hero-stat-value, div.ddc-hero-stat-label';

    btn.addEventListener('click', () => {
        isEditing = !isEditing;
        
        const elements = document.querySelectorAll(selector);

        if (isEditing) {
            btn.textContent = 'Save & Disable';
            btn.style.backgroundColor = '#1B365D'; // Primary color
            
            elements.forEach(el => {
                // Prevent making the toggle button editable
                if (btn.contains(el) || el === btn) return;
                
                // Only make elements with direct text content editable or specific wrappers
                // This is a heuristic to avoid breaking complex layout structures
                if (el.children.length === 0 || el.tagName.match(/^H\d$/)) {
                    el.contentEditable = 'true';
                    el.style.outline = '1px dashed rgba(224, 123, 57, 0.3)';
                    el.style.cursor = 'text';
                }
            });
            
            console.log('Visual Editor Mode: ON');
        } else {
            btn.textContent = 'Enable Visual Edit';
            btn.style.backgroundColor = '#E07B39';
            
            elements.forEach(el => {
                el.contentEditable = 'false';
                el.style.outline = 'none';
                el.style.cursor = 'inherit';
            });
            
            console.log('Visual Editor Mode: OFF');
            alert('Visual Mode Disabled. (Note: Changes are local to the browser session and not saved to file)');
        }
    });
    
    // Hover effects
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 6px 20px rgba(0,0,0,0.25)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
        btn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    });

})();

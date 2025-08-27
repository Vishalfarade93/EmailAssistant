// content.js

const getemailContent = () => {

     const selectors = [
        '.h7', 
        '.a3s.aiL',
        'gmail_quote',
        '[role="presentation"]',
    ]

    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
           return content.innerText.trim();
        }
    }
    return ' '

}
const findComposeToolbar = () => {
    const selectors = [
        '.aDh', 
        '.btC',
        '[role="dialog"]',
        '.gu.Up'
    ]

    for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
           return element;
        }
    }
}
const createAIBtn = () => {
    const btn = document.createElement('button');
    // Use Gmail's reply button classes for perfect match
    btn.className = 'T-I J-J5-Ji T-I-ax7 L3 ai-btn'; // same as reply
    btn.textContent = 'AI Reply';
    btn.setAttribute('role', 'button');
    btn.setAttribute('data-tooltip', 'Generate Reply');
    btn.type = 'button';
    btn.style.backgroundColor = '#1b61d1'; 
    btn.style.padding = '8px 16px';
    btn.style.fontSize = '14px';    
    btn.style.fontWeight = 'bold';
    btn.style.border = 'none';
    btn.style.cursor = 'pointer';
    btn.style.marginLeft = '8px';
    btn.style

    btn.style.color = 'white'; 
    btn.style.boxShadow = '0 1px 3px rgba(0,0,0,0.2)';
    btn.style.borderRadius = '10px';
    return btn;
}

const injectBtn = () => {
    const existingBtn = document.querySelector('.ai-btn');
    if (existingBtn) existingBtn.remove();

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log('Toolbar not found');
        return;
    }

    // Find the native reply button to place AI Reply next to it
    const replyBtn = toolbar.querySelector('.T-I.J-J5-Ji.T-I-ax7.L3:not(.ai-btn)');
    const btn = createAIBtn();

    btn.addEventListener('click', async () => {
        btn.textContent = 'Generating...';
        btn.disabled = true;
        try {
            const emailContent = getemailContent();
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ emailContent: emailContent, tone: "concise" })
            });

            if (!response.ok) throw new Error('API Request Failed');
            const data = await response.json();
            const replyText = data.reply || '';

            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
            if (composeBox) {
                // Clear existing content in the compose box
                composeBox.innerHTML = '';
                composeBox.focus();
                document.execCommand('insertText', false, replyText);
            } else {
                console.error('Compose box not found');
            }
        } catch (error) {
            console.error('Error during button click:', error);
            alert('An error occurred while generating the reply. Please try again later.');
        } finally {
            btn.textContent = 'AI Reply';
            btn.disabled = false;
        }
    });

    if (replyBtn && replyBtn.parentNode) {
        replyBtn.parentNode.insertBefore(btn, replyBtn.nextSibling);
    } else {
        toolbar.insertBefore(btn, toolbar.firstChild);
    }
};

const observer = new MutationObserver((mutations) => {
    for (const mut of mutations) {
        const addedNodes = Array.from(mut.addedNodes);

        const hasComposedElement = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposedElement) {
            console.log('A matching element was added to the DOM.');
            setTimeout(() => {
                injectBtn();
            }, 500);
        }
    }
});


observer.observe(document.body, {
    childList: true,
    subtree: true
});
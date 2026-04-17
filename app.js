// app.js - Interactive logic for Gen UI Tool

document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('home-screen');
    const workspaceScreen = document.getElementById('workspace-screen');
    const enterBtn = document.getElementById('enter-btn');
    const newBtn = document.getElementById('new-btn');
    const mainPrompt = document.getElementById('main-prompt');
    const promptDisplay = document.querySelector('.current-prompt-display');
    const mockUiContainer = document.querySelector('.mock-generated-ui');
    
    // Parameters
    const paramRegion = document.getElementById('param-region');
    const paramDecline = document.getElementById('param-decline');
    const paramHealth = document.getElementById('param-health');
    const refinePrompt = document.getElementById('refine-prompt');
    const applyBtn = document.querySelector('.prompt-refine button');
    
    // Reasoning elements
    const logicAppliedEl = document.querySelector('.reasoning-item:nth-child(1) p');
    const designDecisionsEl = document.querySelector('.reasoning-item:nth-child(2) p');
    const regionalNuancesEl = document.querySelector('.reasoning-item:nth-child(3) p');

    // Transition to Workspace
    enterBtn.addEventListener('click', () => {
        const promptValue = mainPrompt.value || "Generate payment recovery flows";
        promptDisplay.textContent = `"${promptValue}"`;
        
        // Switch screens
        homeScreen.classList.remove('active');
        workspaceScreen.classList.add('active');
        
        // Generate UI based on current parameters
        generateUI();
    });

    // Transition back to Home
    newBtn.addEventListener('click', () => {
        workspaceScreen.classList.remove('active');
        homeScreen.classList.add('active');
    });

    // Handle Enter key in input
    mainPrompt.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            enterBtn.click();
        }
    });

    // Listen to parameter changes for instant feedback
    paramRegion.addEventListener('change', generateUI);
    paramDecline.addEventListener('change', generateUI);
    paramHealth.addEventListener('input', generateUI);
    applyBtn.addEventListener('click', generateUI);

    function generateUI() {
        const region = paramRegion.value;
        const decline = paramDecline.value;
        const health = parseInt(paramHealth.value);
        
        // Show loading spinner briefly to simulate AI work
        mockUiContainer.innerHTML = `
            <div style="color: #aaa; text-align: center; padding-top: 50%;">
                <div class="spinner"></div>
                <p>Generating UI with agents...</p>
            </div>
        `;

        // Short delay to simulate generation
        setTimeout(() => {
            renderGeneratedContent(region, decline, health);
        }, 500);
    }

    function renderGeneratedContent(region, decline, health) {
        let declineMessage = "Insufficient funds. Try another method.";
        if (decline === 'expired') declineMessage = "Card expired. Update details or use another method.";
        if (decline === 'fraud') declineMessage = "Transaction declined for security. Use another card.";
        if (decline === 'sca') declineMessage = "Strong Customer Authentication required.";

        let uiContent = '';
        let logicReasoning = '';
        let decisionReasoning = 'Using BottomSheet container. Enforcing sentence case on all labels. Using `--color-primary` for the main action button.';
        let regionalReasoning = 'No specific regional nuances applied.';

        if (region === 'APAC') {
            regionalReasoning = 'APAC users prefer eWallets. Prioritizing eWallet options if available.';
        } else if (region === 'US') {
            regionalReasoning = 'US users prefer Credit Cards. Prioritizing card recovery options.';
        }

        // Cart Item (Common component shown in all cases)
        const cartItemHtml = `
            <!-- Cart Item -->
            <div style="display: flex; align-items: center; gap: 16px; padding: 12px; border: 1px solid #C4C7C5; border-radius: 8px;">
                <div style="width: 48px; height: 48px; background: #eee; border-radius: 4px; display: flex; align-items: center; justify-content: center;">📦</div>
                <div style="flex: 1;">
                    <p style="font-weight: 700; margin: 0;">Premium Subscription</p>
                    <p style="font-size: 14px; color: #444746; margin: 0;">Monthly Plan</p>
                </div>
                <div style="text-align: right;"><p style="font-weight: 700; margin: 0;">$9.99</p></div>
            </div>
        `;

        // Logic based on Health Score
        if (health > 4) {
            // Scenario 1: 1 existing FOP (Health Score > 4)
            logicReasoning = "User has 1 existing FOP with health score > 4. Recommending fixing the FOP as per rules.";
            
            uiContent = `
                <div style="padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 16px; overflow-y: auto;">
                    <!-- Headline -->
                    <div>
                        <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 4px 0;">Payment declined with Visa •••• 1234</h1>
                        <p style="font-size: 14px; color: #444746; margin: 0;">${declineMessage}</p>
                    </div>
                    
                    ${cartItemHtml}
                    
                    <!-- FOP List Item -->
                    <div style="display: flex; align-items: center; gap: 16px; padding: 16px; background: #F0F4F9; border-radius: 16px;">
                        <div style="width: 40px; height: 24px; background: #5C3BFF; color: white; border-radius: 4px; font-size: 10px; display: flex; align-items: center; justify-content: center;">Shop Pay</div>
                        <div style="flex: 1;">
                            <p style="font-weight: 700; margin: 0;">Shop Pay</p>
                            <p style="font-size: 12px; color: #444746; margin: 0;">hello@gmail.com</p>
                            <p style="font-size: 12px; color: #B3261E; margin: 0;">${declineMessage}</p>
                        </div>
                        <div style="width: 10px; height: 10px; border-top: 2px solid #444746; border-right: 2px solid #444746; transform: rotate(45deg);"></div>
                    </div>
                    
                    <!-- ToS -->
                    <p style="font-size: 12px; color: #444746; line-height: 1.4;">
                        By continuing, you agree to the Google Payments <a href="#" style="color: #0E57D0; text-decoration: underline;">Terms of Service</a>.
                    </p>
                </div>
                
                <div style="padding: 16px; border-top: 1px solid #C4C7C5;">
                    <button style="width: 100%; background-color: #0E57D0; color: white; border: none; border-radius: 9999px; padding: 12px; font-size: 16px; font-weight: 500; cursor: pointer;">Fix payment method</button>
                </div>
            `;
        } else if (health >= 2 && health <= 4) {
            // Scenario 2: Multiple existing FOPs
            logicReasoning = "User has multiple FOPs. Recommending selecting a healthy one or fixing the declined one.";
            
            uiContent = `
                <div style="padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 16px; overflow-y: auto;">
                    <!-- Headline -->
                    <div>
                        <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 4px 0;">Payment declined</h1>
                        <p style="font-size: 14px; color: #444746; margin: 0;">Choose a different payment method</p>
                    </div>
                    
                    ${cartItemHtml}
                    
                    <!-- FOP List -->
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <!-- Selected Healthy FOP -->
                        <div style="display: flex; align-items: center; gap: 16px; padding: 16px; background: #F0F4F9; border-radius: 16px; border: 2px solid #0E57D0;">
                            <div style="width: 40px; height: 24px; background: #000; color: white; border-radius: 4px; font-size: 10px; display: flex; align-items: center; justify-content: center;">Card</div>
                            <div style="flex: 1;">
                                <p style="font-weight: 700; margin: 0;">Visa •••• 5678</p>
                                <p style="font-size: 12px; color: #0E57D0; margin: 0;">Recommended</p>
                            </div>
                            <div style="width: 20px; height: 20px; border-radius: 50%; border: 2px solid #0E57D0; display: flex; align-items: center; justify-content: center;"><div style="width: 10px; height: 10px; background: #0E57D0; border-radius: 50%;"></div></div>
                        </div>
                        
                        <!-- Declined FOP -->
                        <div style="display: flex; align-items: center; gap: 16px; padding: 16px; background: #F0F4F9; border-radius: 16px; opacity: 0.7;">
                            <div style="width: 40px; height: 24px; background: #5C3BFF; color: white; border-radius: 4px; font-size: 10px; display: flex; align-items: center; justify-content: center;">Shop Pay</div>
                            <div style="flex: 1;">
                                <p style="font-weight: 700; margin: 0;">Shop Pay</p>
                                <p style="font-size: 12px; color: #B3261E; margin: 0;">${declineMessage}</p>
                            </div>
                            <div style="width: 20px; height: 20px; border-radius: 50%; border: 2px solid #747775;"></div>
                        </div>
                    </div>
                </div>
                
                <div style="padding: 16px; border-top: 1px solid #C4C7C5;">
                    <button style="width: 100%; background-color: #0E57D0; color: white; border: none; border-radius: 9999px; padding: 12px; font-size: 16px; font-weight: 500; cursor: pointer;">Continue with Visa</button>
                </div>
            `;
        } else {
            // Scenario 3: No FOPs (or all unhealthy)
            logicReasoning = "No healthy FOPs available. Recommending adding a new payment method.";
            
            uiContent = `
                <div style="padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 16px; overflow-y: auto;">
                    <!-- Headline -->
                    <div>
                        <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 4px 0;">Payment declined</h1>
                        <p style="font-size: 14px; color: #444746; margin: 0;">Add a new payment method to continue</p>
                    </div>
                    
                    ${cartItemHtml}
                    
                    <!-- Add FOP Options -->
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 16px; padding: 16px; background: #F0F4F9; border-radius: 16px; cursor: pointer;">
                            <div style="width: 40px; height: 24px; border: 1px dashed #747775; border-radius: 4px; display: flex; align-items: center; justify-content: center;">💳</div>
                            <p style="font-weight: 700; margin: 0; flex: 1;">Add credit or debit card</p>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 16px; padding: 16px; background: #F0F4F9; border-radius: 16px; cursor: pointer;">
                            <div style="width: 40px; height: 24px; border: 1px dashed #747775; border-radius: 4px; display: flex; align-items: center; justify-content: center;">🅿️</div>
                            <p style="font-weight: 700; margin: 0; flex: 1;">Add PayPal</p>
                        </div>
                    </div>
                </div>
            `;
        }

        // Wrap in BottomSheet structure
        mockUiContainer.innerHTML = `
            <div class="bottom-sheet" style="height: 100%; border-radius: 0; display: flex; flex-direction: column; background: #fff; color: #1F1F1F;">
                <div style="display: flex; justify-content: center; padding: 8px 0;">
                    <div style="width: 32px; height: 4px; background-color: #C4C7C5; border-radius: 9999px;"></div>
                </div>
                
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; border-bottom: 1px solid #C4C7C5;">
                    <span style="font-size: 20px; cursor: pointer;">✕</span>
                    <h2 style="font-size: 20px; font-weight: 700; margin: 0; flex: 1; text-align: center;">Payment</h2>
                    <span style="font-size: 20px; cursor: pointer;">⋮</span>
                </div>
                
                ${uiContent}
            </div>
        `;

        // Update Reasoning View
        logicAppliedEl.textContent = logicReasoning;
        designDecisionsEl.textContent = decisionReasoning;
        regionalNuancesEl.textContent = regionalReasoning;
    }
});

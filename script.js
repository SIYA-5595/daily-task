function showPage(pageId, element) {
    // 1. Hide all page sections
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. Show the specific page selected
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // 3. Update the Nav Link Styling (Active State)
    if (element) {
        const navLinks = document.querySelectorAll('.nav-item');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        element.classList.add('active');
    }
}

// Initial Setup: ensure one tab is open if none are handled by default HTML (though HTML has manual "active" classes)
document.addEventListener('DOMContentLoaded', () => {
    // Optional: could force load the dashboard here if needed, but HTML hardcodes it for faster first paint
});
 


let userBalance = 5000;
let pinAttempts = 0;
const secretPIN = "1234";
const transactionHistory = ["Withdraw: ₹500", "Deposit: ₹2000", "Transfer: ₹100"];

// 1. PIN Validation Function (While/If-Else Logic)
function validatePIN(inputPIN) {
    // Attempt counter check (While loop logic simulation)
    if (pinAttempts >= 3) {
        return "❌ Card Blocked! Too many incorrect attempts.";
    }

    if (inputPIN === secretPIN) {
        pinAttempts = 0; // Reset attempts on success
        return "✅ Access Granted!";
    } else {
        pinAttempts++;
        let remaining = 3 - pinAttempts;
        return `❌ Incorrect PIN! Remaining attempts: ${remaining}`;
    }
}

// 2. Mini Statement Function (For Loop Logic)
function getMiniStatement() {
    console.log("--- Last 3 Transactions ---");
    
    // For Loop: Array-la irukura history-ah iterate panni print pannum
    for (let i = 0; i < transactionHistory.length; i++) {
        console.log(`${i + 1}. ${transactionHistory[i]}`);
    }
}

// 3. Withdraw Function (If-Else Logic)
function withdrawCash(amount) {
    if (amount <= 0) {
        return "Please enter a valid amount.";
    }
    
    // Check eligibility
    if (amount > userBalance) {
        return "❌ Insufficient Balance!";
    } else {
        userBalance -= amount;
        transactionHistory.push(`Withdraw: ₹${amount}`); // New history add panrom
        return `✅ Withdrawal Successful! Remaining Balance: ₹${userBalance}`;
    }
}

// 4. Main Simulation Function (Do-While Logic)
function runATM() {
    let sessionActive = true;

    // Do-While: Kandippa oru thadava menu-va kaatum
    // Real-time console prompt simulation
    console.log("Welcome to Smart ATM");
    
    // Logic Flow Example:
    let loginStatus = validatePIN("1234");
    console.log(loginStatus);

    if (loginStatus === "✅ Access Granted!") {
        console.log(withdrawCash(1000));
        getMiniStatement();
    }
}

// start atm 
function startATM(              ) {
    const pin = document.getElementById("pinInput").value;
    const screen = document.getElementById("screen");

    let result = validatePIN(pin);

    if (result.includes("Access Granted")) {
        screen.innerHTML = `<span class="success">${result}</span><br>Balance: ₹${userBalance}`;
        console.log(result, "Remaining Balance:$",userBalance);
    } else {
        screen.innerHTML = `<span class="error">${result}</span>`;
    }
}







// ==========================================
// HERO CAROUSEL LOGIC
// ==========================================

const heroImages = [
    '../assets/dress.jpg',
    '../assets/hero_banner.png',
    '../assets/lehenga.png',
    '../assets/kurtis.jpeg',
    '../assets/top.jpg',
    '../assets/brand_sport.png',
    '../assets/brand_sneakers.png'
];

let currentSlide = 0;
const slideIntervalTime = 15000; // 15 seconds

function initCarousel() {
    const heroImg = document.querySelector('.hero-img');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    if (!heroImg || dots.length === 0) return;

    function showSlide(index) {
        // Validation
        if (index < 0) index = heroImages.length - 1;
        if (index >= heroImages.length) index = 0;
        
        currentSlide = index;
        
        // Update Image
        heroImg.src = heroImages[currentSlide];
        
        // Update Dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    // Auto Slide
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, slideIntervalTime);

    // Dot Click Events
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
}

// Check if DOM is loaded or add event listener
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarousel);
} else {
    // If we are already loaded, run it.
    // Note: If script is at bottom of body, this runs immediately.
    initCarousel();
}

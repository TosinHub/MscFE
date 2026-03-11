// Bond Calculator Module

class BondCalculator {
    constructor() {
        this.initializeCalculator();
    }

    initializeCalculator() {
        // Set up event listeners when calculator is loaded
        if (document.getElementById('bondCalculator')) {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Bond Price Calculator
        const priceInputs = ['faceValue', 'couponRate', 'discountRate', 'yearsToMaturity', 'paymentFrequency'];
        priceInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', () => this.calculateBondPrice());
            }
        });

        // YTM Calculator
        const ytmInputs = ['ytmFaceValue', 'ytmBondPrice', 'ytmCouponRate', 'ytmYearsToMaturity', 'ytmPaymentFrequency'];
        ytmInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', () => this.calculateYTM());
            }
        });

        // Reset buttons
        const resetPriceBtn = document.getElementById('resetPriceCalc');
        const resetYTMBtn = document.getElementById('resetYTMCalc');
        if (resetPriceBtn) resetPriceBtn.addEventListener('click', () => this.resetPriceCalculator());
        if (resetYTMBtn) resetYTMBtn.addEventListener('click', () => this.resetYTMCalculator());
    }

    // Calculate Bond Price
    calculateBondPrice() {
        const faceValue = parseFloat(document.getElementById('faceValue')?.value) || 0;
        const couponRate = parseFloat(document.getElementById('couponRate')?.value) || 0;
        const discountRate = parseFloat(document.getElementById('discountRate')?.value) || 0;
        const yearsToMaturity = parseFloat(document.getElementById('yearsToMaturity')?.value) || 0;
        const paymentFrequency = parseInt(document.getElementById('paymentFrequency')?.value) || 1;

        if (!faceValue || !yearsToMaturity) {
            document.getElementById('bondPriceResult').textContent = 'Enter valid values';
            return;
        }

        let bondPrice = 0;
        const periods = yearsToMaturity * paymentFrequency;
        const periodicCouponRate = couponRate / 100 / paymentFrequency;
        const periodicDiscountRate = discountRate / 100 / paymentFrequency;
        const periodicCouponPayment = faceValue * periodicCouponRate;

        // Calculate present value of coupon payments
        if (periodicDiscountRate > 0) {
            const pvCoupons = periodicCouponPayment * (1 - Math.pow(1 + periodicDiscountRate, -periods)) / periodicDiscountRate;
            const pvPrincipal = faceValue / Math.pow(1 + periodicDiscountRate, periods);
            bondPrice = pvCoupons + pvPrincipal;
        } else {
            // If discount rate is 0, price is just face value + total coupons
            bondPrice = faceValue + (periodicCouponPayment * periods);
        }

        // Generate cash flow table
        this.generatePriceCashFlowTable(faceValue, couponRate, discountRate, yearsToMaturity, paymentFrequency, bondPrice);

        // Display result
        document.getElementById('bondPriceResult').textContent = `$${bondPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        
        // Show comparison to par
        const comparison = bondPrice - faceValue;
        const comparisonText = comparison > 0 
            ? `Above par by $${Math.abs(comparison).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : comparison < 0
            ? `Below par by $${Math.abs(comparison).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : 'Trading at par';
        
        document.getElementById('bondPriceComparison').textContent = comparisonText;
    }

    generatePriceCashFlowTable(faceValue, couponRate, discountRate, yearsToMaturity, paymentFrequency, bondPrice) {
        const tableBody = document.getElementById('priceCashFlowTable');
        if (!tableBody) return;

        const periods = yearsToMaturity * paymentFrequency;
        const periodicCouponRate = couponRate / 100 / paymentFrequency;
        const periodicDiscountRate = discountRate / 100 / paymentFrequency;
        const periodicCouponPayment = faceValue * periodicCouponRate;

        let html = '';
        let totalPV = 0;

        for (let t = 1; t <= periods; t++) {
            const isLastPeriod = t === periods;
            const couponPayment = periodicCouponPayment;
            const principalPayment = isLastPeriod ? faceValue : 0;
            const cashFlow = couponPayment + principalPayment;
            const discountFactor = 1 / Math.pow(1 + periodicDiscountRate, t);
            const presentValue = cashFlow * discountFactor;
            totalPV += presentValue;

            const periodLabel = paymentFrequency === 1 
                ? `Year ${t}` 
                : `Period ${t} (${(t / paymentFrequency).toFixed(1)} years)`;

            html += `
                <tr>
                    <td>${periodLabel}</td>
                    <td>$${couponPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>$${principalPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>$${cashFlow.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>${discountFactor.toFixed(10)}</td>
                    <td>$${presentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
            `;
        }

        html += `
            <tr class="total-row">
                <td><strong>Total</strong></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td><strong>$${totalPV.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></td>
            </tr>
        `;

        tableBody.innerHTML = html;
    }

    // Calculate YTM using Newton-Raphson method
    calculateYTM() {
        const faceValue = parseFloat(document.getElementById('ytmFaceValue')?.value) || 0;
        const bondPrice = parseFloat(document.getElementById('ytmBondPrice')?.value) || 0;
        const couponRate = parseFloat(document.getElementById('ytmCouponRate')?.value) || 0;
        const yearsToMaturity = parseFloat(document.getElementById('ytmYearsToMaturity')?.value) || 0;
        const paymentFrequency = parseInt(document.getElementById('ytmPaymentFrequency')?.value) || 1;

        if (!faceValue || !bondPrice || !yearsToMaturity) {
            document.getElementById('ytmResult').textContent = 'Enter valid values';
            return;
        }

        // Use Newton-Raphson to find YTM
        const ytm = this.solveYTM(faceValue, bondPrice, couponRate, yearsToMaturity, paymentFrequency);
        const ytmPercent = ytm * 100;

        // Generate cash flow table with calculated YTM
        this.generateYTMCashFlowTable(faceValue, couponRate, yearsToMaturity, paymentFrequency, ytm, bondPrice);

        // Display result
        document.getElementById('ytmResult').textContent = `${ytmPercent.toFixed(4)}%`;
        
        // Show comparison to coupon rate
        const comparison = ytmPercent - couponRate;
        const comparisonText = comparison > 0 
            ? `${Math.abs(comparison).toFixed(2)}% above coupon rate`
            : comparison < 0
            ? `${Math.abs(comparison).toFixed(2)}% below coupon rate`
            : 'Equal to coupon rate';
        
        document.getElementById('ytmComparison').textContent = comparisonText;
    }

    solveYTM(faceValue, bondPrice, couponRate, yearsToMaturity, paymentFrequency) {
        const periods = yearsToMaturity * paymentFrequency;
        const periodicCouponRate = couponRate / 100 / paymentFrequency;
        const periodicCouponPayment = faceValue * periodicCouponRate;

        // Initial guess: use coupon rate as starting point
        let ytm = couponRate / 100 / paymentFrequency;
        const maxIterations = 100;
        const tolerance = 1e-8;

        for (let i = 0; i < maxIterations; i++) {
            const price = this.calculatePriceAtYTM(faceValue, periodicCouponPayment, periods, ytm);
            const priceDerivative = this.calculatePriceDerivative(faceValue, periodicCouponPayment, periods, ytm);
            
            const error = price - bondPrice;
            
            if (Math.abs(error) < tolerance) {
                break;
            }

            // Newton-Raphson: ytm_new = ytm_old - f(ytm)/f'(ytm)
            ytm = ytm - error / priceDerivative;

            // Prevent negative or extreme values
            if (ytm < 0) ytm = 0.001;
            if (ytm > 1) ytm = 0.99;
        }

        return ytm * paymentFrequency; // Convert back to annual rate
    }

    calculatePriceAtYTM(faceValue, periodicCouponPayment, periods, periodicYTM) {
        if (periodicYTM === 0) {
            return faceValue + (periodicCouponPayment * periods);
        }
        const pvCoupons = periodicCouponPayment * (1 - Math.pow(1 + periodicYTM, -periods)) / periodicYTM;
        const pvPrincipal = faceValue / Math.pow(1 + periodicYTM, periods);
        return pvCoupons + pvPrincipal;
    }

    calculatePriceDerivative(faceValue, periodicCouponPayment, periods, periodicYTM) {
        if (periodicYTM === 0) {
            return -periods * (periodicCouponPayment * periods + faceValue) / (1 + periods);
        }
        const term1 = -periodicCouponPayment * periods / Math.pow(1 + periodicYTM, periods + 1);
        const term2 = -periodicCouponPayment * (1 - Math.pow(1 + periodicYTM, -periods)) / (periodicYTM * periodicYTM);
        const term3 = -faceValue * periods / Math.pow(1 + periodicYTM, periods + 1);
        return term1 + term2 + term3;
    }

    generateYTMCashFlowTable(faceValue, couponRate, yearsToMaturity, paymentFrequency, ytm, bondPrice) {
        const tableBody = document.getElementById('ytmCashFlowTable');
        if (!tableBody) return;

        const periods = yearsToMaturity * paymentFrequency;
        const periodicCouponRate = couponRate / 100 / paymentFrequency;
        const periodicYTM = ytm / 100 / paymentFrequency;
        const periodicCouponPayment = faceValue * periodicCouponRate;

        let html = '';
        let totalPV = 0;

        for (let t = 1; t <= periods; t++) {
            const isLastPeriod = t === periods;
            const couponPayment = periodicCouponPayment;
            const principalPayment = isLastPeriod ? faceValue : 0;
            const cashFlow = couponPayment + principalPayment;
            const discountFactor = 1 / Math.pow(1 + periodicYTM, t);
            const presentValue = cashFlow * discountFactor;
            totalPV += presentValue;

            const periodLabel = paymentFrequency === 1 
                ? `Year ${t}` 
                : `Period ${t} (${(t / paymentFrequency).toFixed(1)} years)`;

            html += `
                <tr>
                    <td>${periodLabel}</td>
                    <td>$${couponPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>$${principalPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>$${cashFlow.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>${discountFactor.toFixed(10)}</td>
                    <td>$${presentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
            `;
        }

        html += `
            <tr class="total-row">
                <td><strong>Total</strong></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td><strong>$${totalPV.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></td>
            </tr>
        `;

        tableBody.innerHTML = html;
    }

    resetPriceCalculator() {
        document.getElementById('faceValue').value = '1000000';
        document.getElementById('couponRate').value = '4.5';
        document.getElementById('discountRate').value = '5.0';
        document.getElementById('yearsToMaturity').value = '5';
        document.getElementById('paymentFrequency').value = '1';
        this.calculateBondPrice();
    }

    resetYTMCalculator() {
        document.getElementById('ytmFaceValue').value = '1000';
        document.getElementById('ytmBondPrice').value = '950';
        document.getElementById('ytmCouponRate').value = '4';
        document.getElementById('ytmYearsToMaturity').value = '4';
        document.getElementById('ytmPaymentFrequency').value = '1';
        this.calculateYTM();
    }
}

// Initialize calculator when DOM is ready
let bondCalculator;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        bondCalculator = new BondCalculator();
    });
} else {
    bondCalculator = new BondCalculator();
}

// Make available globally
window.bondCalculator = bondCalculator;


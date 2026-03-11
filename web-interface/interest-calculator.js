// Interest Calculator Module
const interestCalculator = {
    // Format currency
    formatCurrency: (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    },

    // Format percentage
    formatPercent: (value, decimals = 2) => {
        return (value * 100).toFixed(decimals) + '%';
    },

    // Calculate Future Value - Simple Interest
    futureValueSimple: (principal, rate, time) => {
        return principal * (1 + rate * time);
    },

    // Calculate Future Value - Compound Interest
    futureValueCompound: (principal, rate, time, compounding) => {
        if (compounding === 'continuous') {
            return principal * Math.exp(rate * time);
        }
        const n = parseFloat(compounding);
        return principal * Math.pow(1 + rate / n, n * time);
    },

    // Calculate Present Value
    presentValue: (futureValue, rate, time, compounding) => {
        if (compounding === 'continuous') {
            return futureValue / Math.exp(rate * time);
        }
        const n = parseFloat(compounding);
        return futureValue / Math.pow(1 + rate / n, n * time);
    },

    // Calculate Interest Rate
    calculateRate: (presentValue, futureValue, time, compounding) => {
        if (compounding === 'continuous') {
            return Math.log(futureValue / presentValue) / time;
        }
        const n = parseFloat(compounding);
        return n * (Math.pow(futureValue / presentValue, 1 / (n * time)) - 1);
    },

    // Calculate Time Period (helper function)
    calculateTimePeriod: (principal, futureValue, rate, compounding) => {
        if (compounding === 'continuous') {
            return Math.log(futureValue / principal) / rate;
        }
        const n = parseFloat(compounding);
        return Math.log(futureValue / principal) / (n * Math.log(1 + rate / n));
    },

    // Calculate Real Interest Rate (Exact)
    realRateExact: (nominalRate, inflationRate) => {
        return (1 + nominalRate) / (1 + inflationRate) - 1;
    },

    // Calculate Real Interest Rate (Approximate)
    realRateApprox: (nominalRate, inflationRate) => {
        return nominalRate - inflationRate;
    },

    // Calculate Forward Rate
    forwardRate: (rate1, time1, rate2, time2) => {
        const numerator = Math.pow(1 + rate2, time2);
        const denominator = Math.pow(1 + rate1, time1);
        return Math.pow(numerator / denominator, 1 / (time2 - time1)) - 1;
    },

    // Future Value Calculator
    calculateFutureValue: function() {
        const principal = parseFloat(document.getElementById('fvPrincipal').value);
        const rate = parseFloat(document.getElementById('fvRate').value) / 100;
        const time = parseFloat(document.getElementById('fvTime').value);
        const type = document.getElementById('fvType').value;
        const compounding = document.getElementById('fvCompounding').value;

        if (!principal || !rate || !time || time <= 0) {
            alert('Please enter valid values for all fields.');
            return;
        }

        let futureValue, interestEarned;
        let breakdown = '';

        if (type === 'simple') {
            futureValue = interestCalculator.futureValueSimple(principal, rate, time);
            interestEarned = futureValue - principal;
            breakdown = `
                <div class="breakdown-item">
                    <span class="breakdown-label">Principal:</span>
                    <span class="breakdown-value">${this.formatCurrency(principal)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Interest Earned:</span>
                    <span class="breakdown-value">${this.formatCurrency(interestEarned)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Formula:</span>
                    <span class="breakdown-formula">FV = P(1 + rt) = ${principal.toFixed(2)} × (1 + ${this.formatPercent(rate)} × ${time})</span>
                </div>
            `;
        } else if (type === 'continuous') {
            futureValue = interestCalculator.futureValueCompound(principal, rate, time, 'continuous');
            interestEarned = futureValue - principal;
            breakdown = `
                <div class="breakdown-item">
                    <span class="breakdown-label">Principal:</span>
                    <span class="breakdown-value">${interestCalculator.formatCurrency(principal)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Interest Earned:</span>
                    <span class="breakdown-value">${interestCalculator.formatCurrency(interestEarned)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Formula:</span>
                    <span class="breakdown-formula">FV = P × e^(rt) = ${principal.toFixed(2)} × e^(${interestCalculator.formatPercent(rate)} × ${time})</span>
                </div>
            `;
        } else {
            futureValue = interestCalculator.futureValueCompound(principal, rate, time, compounding);
            interestEarned = futureValue - principal;
            const n = parseFloat(compounding);
            const compoundingNames = {
                '1': 'Annual',
                '2': 'Semi-Annual',
                '4': 'Quarterly',
                '12': 'Monthly',
                '52': 'Weekly',
                '365': 'Daily'
            };
            breakdown = `
                <div class="breakdown-item">
                    <span class="breakdown-label">Principal:</span>
                    <span class="breakdown-value">${interestCalculator.formatCurrency(principal)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Interest Earned:</span>
                    <span class="breakdown-value">${interestCalculator.formatCurrency(interestEarned)}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Compounding:</span>
                    <span class="breakdown-value">${compoundingNames[compounding] || 'Custom'}</span>
                </div>
                <div class="breakdown-item">
                    <span class="breakdown-label">Formula:</span>
                    <span class="breakdown-formula">FV = P(1 + r/n)^(nt) = ${principal.toFixed(2)} × (1 + ${interestCalculator.formatPercent(rate)}/${n})^(${n} × ${time})</span>
                </div>
            `;
        }

        document.getElementById('fvResult').textContent = interestCalculator.formatCurrency(futureValue);
        document.getElementById('fvBreakdown').innerHTML = breakdown;

        // Generate year-by-year breakdown for compound interest
        if (type === 'compound' || type === 'continuous') {
            interestCalculator.generateYearlyBreakdown(principal, rate, time, type, compounding);
        }
    },

    // Generate yearly breakdown chart
    generateYearlyBreakdown: function(principal, rate, time, type, compounding) {
        let chartHTML = '<h3>Year-by-Year Growth</h3><div class="yearly-breakdown">';
        
        for (let year = 0; year <= Math.min(time, 20); year++) {
            let value;
            if (type === 'continuous') {
                value = interestCalculator.futureValueCompound(principal, rate, year, 'continuous');
            } else {
                value = interestCalculator.futureValueCompound(principal, rate, year, compounding);
            }
            chartHTML += `
                <div class="yearly-item">
                    <span class="yearly-year">Year ${year}:</span>
                    <span class="yearly-value">${interestCalculator.formatCurrency(value)}</span>
                </div>
            `;
        }
        
        if (time > 20) {
            const finalValue = type === 'continuous' 
                ? interestCalculator.futureValueCompound(principal, rate, time, 'continuous')
                : interestCalculator.futureValueCompound(principal, rate, time, compounding);
            chartHTML += `
                <div class="yearly-item">
                    <span class="yearly-year">Year ${time}:</span>
                    <span class="yearly-value">${interestCalculator.formatCurrency(finalValue)}</span>
                </div>
            `;
        }
        
        chartHTML += '</div>';
        document.getElementById('fvChart').innerHTML = chartHTML;
    },

    // Present Value Calculator
    calculatePresentValue: function() {
        const futureValue = parseFloat(document.getElementById('pvFutureValue').value);
        const rate = parseFloat(document.getElementById('pvRate').value) / 100;
        const time = parseFloat(document.getElementById('pvTime').value);
        const compounding = document.getElementById('pvCompounding').value;

        if (!futureValue || !rate || !time || time <= 0) {
            alert('Please enter valid values for all fields.');
            return;
        }

        const presentValue = interestCalculator.presentValue(futureValue, rate, time, compounding);
        const discount = futureValue - presentValue;

        let formula;
        if (compounding === 'continuous') {
            formula = `PV = FV / e^(rt) = ${futureValue.toFixed(2)} / e^(${this.formatPercent(rate)} × ${time})`;
        } else {
            const n = parseFloat(compounding);
            formula = `PV = FV / (1 + r/n)^(nt) = ${futureValue.toFixed(2)} / (1 + ${this.formatPercent(rate)}/${n})^(${n} × ${time})`;
        }

        const breakdown = `
            <div class="breakdown-item">
                <span class="breakdown-label">Future Value:</span>
                <span class="breakdown-value">${this.formatCurrency(futureValue)}</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Discount:</span>
                <span class="breakdown-value">${this.formatCurrency(discount)}</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Formula:</span>
                <span class="breakdown-formula">${formula}</span>
            </div>
        `;

        document.getElementById('pvResult').textContent = interestCalculator.formatCurrency(presentValue);
        document.getElementById('pvBreakdown').innerHTML = breakdown;
    },

    // Interest Rate Calculator
    calculateInterestRate: function() {
        const presentValue = parseFloat(document.getElementById('irPresentValue').value);
        const futureValue = parseFloat(document.getElementById('irFutureValue').value);
        const time = parseFloat(document.getElementById('irTime').value);
        const compounding = document.getElementById('irCompounding').value;

        if (!presentValue || !futureValue || !time || time <= 0 || presentValue <= 0 || futureValue <= presentValue) {
            alert('Please enter valid values. Future value must be greater than present value.');
            return;
        }

        const rate = interestCalculator.calculateRate(presentValue, futureValue, time, compounding);
        const totalReturn = ((futureValue / presentValue - 1) * 100).toFixed(2);

        let formula;
        if (compounding === 'continuous') {
            formula = `r = ln(FV/PV) / t = ln(${futureValue.toFixed(2)}/${presentValue.toFixed(2)}) / ${time}`;
        } else {
            const n = parseFloat(compounding);
            formula = `r = n × [(FV/PV)^(1/(nt)) - 1] = ${n} × [(${futureValue.toFixed(2)}/${presentValue.toFixed(2)})^(1/(${n}×${time})) - 1]`;
        }

        const breakdown = `
            <div class="breakdown-item">
                <span class="breakdown-label">Total Return:</span>
                <span class="breakdown-value">${totalReturn}%</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Formula:</span>
                <span class="breakdown-formula">${formula}</span>
            </div>
        `;

        document.getElementById('irResult').textContent = interestCalculator.formatPercent(rate);
        document.getElementById('irBreakdown').innerHTML = breakdown;
    },

    // Time Period Calculator
    calculateTime: function() {
        const principal = parseFloat(document.getElementById('timePrincipal').value);
        const futureValue = parseFloat(document.getElementById('timeFutureValue').value);
        const rate = parseFloat(document.getElementById('timeRate').value) / 100;
        const compounding = document.getElementById('timeCompounding').value;

        if (!principal || !futureValue || !rate || principal <= 0 || futureValue <= principal) {
            alert('Please enter valid values. Future value must be greater than principal.');
            return;
        }

        const time = interestCalculator.calculateTimePeriod(principal, futureValue, rate, compounding);
        const years = Math.floor(time);
        const months = Math.round((time - years) * 12);

        let formula;
        if (compounding === 'continuous') {
            formula = `t = ln(FV/P) / r = ln(${futureValue.toFixed(2)}/${principal.toFixed(2)}) / ${this.formatPercent(rate)}`;
        } else {
            const n = parseFloat(compounding);
            formula = `t = ln(FV/P) / (n × ln(1 + r/n)) = ln(${futureValue.toFixed(2)}/${principal.toFixed(2)}) / (${n} × ln(1 + ${this.formatPercent(rate)}/${n}))`;
        }

        const breakdown = `
            <div class="breakdown-item">
                <span class="breakdown-label">Time:</span>
                <span class="breakdown-value">${years} years, ${months} months</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Rule of 72 Approximation:</span>
                <span class="breakdown-value">${(72 / (rate * 100)).toFixed(1)} years to double</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Formula:</span>
                <span class="breakdown-formula">${formula}</span>
            </div>
        `;

        document.getElementById('timeResult').textContent = time.toFixed(2) + ' years';
        document.getElementById('timeBreakdown').innerHTML = breakdown;
    },

    // Compounding Comparison
    compareCompounding: function() {
        const principal = parseFloat(document.getElementById('compPrincipal').value);
        const rate = parseFloat(document.getElementById('compRate').value) / 100;
        const time = parseFloat(document.getElementById('compTime').value);

        if (!principal || !rate || !time || time <= 0) {
            alert('Please enter valid values for all fields.');
            return;
        }

        const frequencies = [
            { name: 'Annual', value: 1 },
            { name: 'Semi-Annual', value: 2 },
            { name: 'Quarterly', value: 4 },
            { name: 'Monthly', value: 12 },
            { name: 'Weekly', value: 52 },
            { name: 'Daily', value: 365 },
            { name: 'Continuous', value: 'continuous' }
        ];

        let tableHTML = `
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Compounding Frequency</th>
                        <th>Future Value</th>
                        <th>Interest Earned</th>
                        <th>Difference from Annual</th>
                    </tr>
                </thead>
                <tbody>
        `;

        const annualFV = interestCalculator.futureValueCompound(principal, rate, time, 1);

        frequencies.forEach(freq => {
            let fv;
            if (freq.value === 'continuous') {
                fv = interestCalculator.futureValueCompound(principal, rate, time, 'continuous');
            } else {
                fv = interestCalculator.futureValueCompound(principal, rate, time, freq.value);
            }
            const interest = fv - principal;
            const difference = fv - annualFV;

            tableHTML += `
                <tr>
                    <td>${freq.name}</td>
                    <td>${interestCalculator.formatCurrency(fv)}</td>
                    <td>${interestCalculator.formatCurrency(interest)}</td>
                    <td class="${difference >= 0 ? 'positive' : 'negative'}">${interestCalculator.formatCurrency(difference)}</td>
                </tr>
            `;
        });

        tableHTML += '</tbody></table>';
        document.getElementById('compComparison').innerHTML = tableHTML;
    },

    // Real Rate Calculator
    calculateRealRate: function() {
        const nominalRate = parseFloat(document.getElementById('realNominalRate').value) / 100;
        const inflationRate = parseFloat(document.getElementById('realInflation').value) / 100;

        if (isNaN(nominalRate) || isNaN(inflationRate)) {
            alert('Please enter valid values for both rates.');
            return;
        }

        const exact = interestCalculator.realRateExact(nominalRate, inflationRate);
        const approx = interestCalculator.realRateApprox(nominalRate, inflationRate);
        const difference = Math.abs(exact - approx);

        const breakdown = `
            <div class="breakdown-item">
                <span class="breakdown-label">Exact Formula:</span>
                <span class="breakdown-formula">r_real = (1 + r_nominal) / (1 + π) - 1</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Approximate Formula:</span>
                <span class="breakdown-formula">r_real ≈ r_nominal - π</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Difference:</span>
                <span class="breakdown-value">${this.formatPercent(difference)}</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Interpretation:</span>
                <span class="breakdown-value">${exact >= 0 ? 'Positive real return - purchasing power increases' : 'Negative real return - purchasing power decreases'}</span>
            </div>
        `;

        document.getElementById('realRateExact').textContent = this.formatPercent(exact);
        document.getElementById('realRateApprox').textContent = this.formatPercent(approx);
        document.getElementById('realRateBreakdown').innerHTML = breakdown;
    },

    // Forward Rate Calculator
    calculateForwardRate: function() {
        const rate1 = parseFloat(document.getElementById('forwardRate1').value) / 100;
        const time1 = parseFloat(document.getElementById('forwardTime1').value);
        const rate2 = parseFloat(document.getElementById('forwardRate2').value) / 100;
        const time2 = parseFloat(document.getElementById('forwardTime2').value);

        if (!rate1 || !rate2 || !time1 || !time2 || time2 <= time1) {
            alert('Please enter valid values. t₂ must be greater than t₁.');
            return;
        }

        const forwardRate = interestCalculator.forwardRate(rate1, time1, rate2, time2);

        const breakdown = `
            <div class="breakdown-item">
                <span class="breakdown-label">Spot Rate at t₁:</span>
                <span class="breakdown-value">${this.formatPercent(rate1)}</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Spot Rate at t₂:</span>
                <span class="breakdown-value">${this.formatPercent(rate2)}</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Formula:</span>
                <span class="breakdown-formula">f_{t₁,t₂} = [(1 + r_{t₂})^t₂ / (1 + r_{t₁})^t₁]^(1/(t₂ - t₁)) - 1</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-label">Interpretation:</span>
                <span class="breakdown-value">The market expects the interest rate from year ${time1} to year ${time2} to be ${this.formatPercent(forwardRate)}</span>
            </div>
        `;

        document.getElementById('forwardRateResult').textContent = interestCalculator.formatPercent(forwardRate);
        document.getElementById('forwardRateBreakdown').innerHTML = breakdown;
    },

    // Reset functions
    resetFutureValue: () => {
        document.getElementById('fvPrincipal').value = 10000;
        document.getElementById('fvRate').value = 5;
        document.getElementById('fvTime').value = 10;
        document.getElementById('fvType').value = 'compound';
        document.getElementById('fvCompounding').value = 2;
    },

    resetPresentValue: () => {
        document.getElementById('pvFutureValue').value = 20000;
        document.getElementById('pvRate').value = 6;
        document.getElementById('pvTime').value = 5;
        document.getElementById('pvCompounding').value = 2;
    },

    resetInterestRate: () => {
        document.getElementById('irPresentValue').value = 10000;
        document.getElementById('irFutureValue').value = 20000;
        document.getElementById('irTime').value = 10;
        document.getElementById('irCompounding').value = 2;
    },

    resetTime: () => {
        document.getElementById('timePrincipal').value = 10000;
        document.getElementById('timeFutureValue').value = 20000;
        document.getElementById('timeRate').value = 7;
        document.getElementById('timeCompounding').value = 2;
    },

    resetCompounding: () => {
        document.getElementById('compPrincipal').value = 10000;
        document.getElementById('compRate').value = 6;
        document.getElementById('compTime').value = 10;
    },

    resetRealRate: () => {
        document.getElementById('realNominalRate').value = 5;
        document.getElementById('realInflation').value = 3;
    },

    resetForwardRate: () => {
        document.getElementById('forwardRate1').value = 4;
        document.getElementById('forwardTime1').value = 1;
        document.getElementById('forwardRate2').value = 5;
        document.getElementById('forwardTime2').value = 2;
    }
};

// Make interestCalculator globally available
window.interestCalculator = interestCalculator;

// Tab switching function
function switchInterestTab(tabName) {
    // Hide all panels
    document.querySelectorAll('.calculator-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected panel
    const panelMap = {
        'future-value': 'futureValueCalc',
        'present-value': 'presentValueCalc',
        'interest-rate': 'interestRateCalc',
        'time': 'timeCalc',
        'compounding': 'compoundingCalc',
        'real-rate': 'realRateCalc',
        'forward-rate': 'forwardRateCalc'
    };

    const panel = document.getElementById(panelMap[tabName]);
    if (panel) {
        panel.classList.add('active');
    }
    
    // Add active class to clicked tab button
    if (event && event.target) {
        event.target.classList.add('active');
    } else {
        // If event not available, find the button by data attribute or text
        document.querySelectorAll('.tab-btn').forEach(btn => {
            if (btn.textContent.includes(tabName.replace('-', ' ')) || 
                btn.getAttribute('onclick')?.includes(tabName)) {
                btn.classList.add('active');
            }
        });
    }

    // Show/hide compounding frequency based on interest type
    if (tabName === 'future-value') {
        const type = document.getElementById('fvType').value;
        document.getElementById('fvCompoundingGroup').style.display = 
            (type === 'compound') ? 'block' : 'none';
    }
}

// Make switchInterestTab globally available
window.switchInterestTab = switchInterestTab;

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Show/hide compounding frequency based on interest type
    const fvTypeSelect = document.getElementById('fvType');
    if (fvTypeSelect) {
        fvTypeSelect.addEventListener('change', function() {
            const compoundingGroup = document.getElementById('fvCompoundingGroup');
            compoundingGroup.style.display = (this.value === 'compound') ? 'block' : 'none';
        });
    }
});

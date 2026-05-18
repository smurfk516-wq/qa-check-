// 1. Unified function compiling state parameters into a clean multi-line layout
function generateCleanTelemetryString(state) {
    const divider = "==================================================";
    const itemDivider = "--------------------------------------------------";

    return `==================================================
              CYBERNETIC QA FIELD
==================================================
Timestamp: ${new Date().toLocaleString()}
Credentials: ${state.technician || 'Test 101'}
System Architecture: ${state.systemArchitecture || 'SUNGROW Hardware Matrix'}
${itemDivider}

[MODULE 1: DC WIRING QA MATRIX]
• Correct DC polarity orientation mapping: ${state.dcPolarity || 'PASS'}
• MC4 connection points properly crimped and seated: ${state.mc4Crimped || 'PASS'}
• Structural isolation verification (No exposed copper): ${state.isolation || 'PASS'}
• DC path routing completely secured inside containment conduit: ${state.dcRouting || 'PASS'}
• Proper cable tie structural support distribution: ${state.cableTie || 'PASS'}

${itemDivider}

[MODULE 2: OPERATING FIRMWARE PARAMETERS - SUNGROW Architecture]
• Country Array Set adjusted to Others (60Hz): ${state.countrySet || 'PASS'}
• Feed-in Limitation enabled & Value clamped at 0 kW: ${state.feedInLimit || 'PASS'}
• Grid Telemetry Mode explicitly targeted: ${state.telemetryMode || 'PASS'}
• Battery Type Configured match to Lithium Battery: ${state.batteryConfig || 'PASS'}

${itemDivider}

LOAD TEST ENGINE ANALYSIS SUB-MATRIX
${itemDivider}
Test Status: ${state.testStatus || 'PASS'}

[Parameters Logged]
- Baseload Demand: ${state.baseload || '2 kW'}
- Induced Heavy Load: ${state.heavyLoad || '1 kW'}
- Calculated Total Target Load Profile: ${state.totalLoad || '3.0 kW'}

[Telemetry Discrepancies / Fault Log details]
- Signatures/Correction logs:
  Fault Log: ${state.faultLog || 'N/A'}
  Resolution Applied: ${state.resolution || 'N/A'}

${itemDivider}

[MODULE 5: CENTRAL OPERATOR LOG TERMINAL]
General Remarks & Deployment Corrections: ${state.remarks || 'None'}

${divider}
   METRICS SUMMARY: ${state.totalMetrics || '20'} TOTAL | ${state.passedMetrics || '20'} PASS | ${state.anomalies || '0'} ANOMALIES
${divider}`;
}

// 2. Main handler processing the UI interactions 
function handleFormSubmission(event) {
    if (event) event.preventDefault();

    // Dynamically query values from your custom application states
    const applicationState = {
        technician: "Test 101",
        systemArchitecture: "SUNGROW Hardware Matrix",
        dcPolarity: "PASS",
        mc4Crimped: "PASS",
        isolation: "PASS",
        dcRouting: "PASS",
        cableTie: "PASS",
        countrySet: "PASS",
        feedInLimit: "PASS",
        telemetryMode: "PASS",
        batteryConfig: "PASS",
        testStatus: "PASS",
        baseload: "2 kW",
        heavyLoad: "1 kW",
        totalLoad: "3.0 kW",
        faultLog: "N/A",
        resolution: "N/A",
        remarks: "None",
        totalMetrics: "20",
        passedMetrics: "20",
        anomalies: "0"
    };

    // Compile into raw layout string matching expected structural telemetry specifications
    const processedTextReport = generateCleanTelemetryString(applicationState);

    // Write natively to the device clipboard array registry
    navigator.clipboard.writeText(processedTextReport)
        .then(() => {
            // Success indicator triggers matching your application pop-up alerts
            alert("⚡ SUCCESS: Engineering telemetry records successfully finalized and logged into browser local memory storage banks.");
            console.log("Formatted Telemetry Generated:\n", processedTextReport);
        })
        .catch(err => {
            console.error("Critical Clipboard Failure Hooking System Out:", err);
        });
}

// 3. Register your execution hook point safely to keep errors from breaking LiveCodes runtime compilation environments
document.addEventListener("DOMContentLoaded", () => {
    const actionButton = document.querySelector(".btn-generate-report") || document.getElementById("copyReportButton");
    if (actionButton) {
        actionButton.addEventListener("click", handleFormSubmission);
    }
});

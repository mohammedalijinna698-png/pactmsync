/**
 * PactumSync — AI-Powered Contract & Invoice Auditor
 * Frontend Application Controller (Demo Prototype)
 * 
 * Note: All data presented represents a synthetic simulation for prototype testing.
 * Algorithmic flags require human auditor verification. No active ERP connections.
 */

(function () {
  'use strict';

  // Backend REST API Configuration (Express + SQLite on port 5000)
  const API_BASE_URL = (window.location.hostname === 'localhost' && window.location.port === '5000')
    ? ''
    : 'http://localhost:5000';

  // =========================================================================
  // State & Synthetic Enterprise Data Store
  // =========================================================================

  const AppData = {
    stats: {
      totalContracts: 48,
      invoicesReviewed: 312,
      potentialDiscrepancies: 14,
      flaggedAmount: 342850.00
    },

    contracts: [
      {
        id: 'MSA-2024-089',
        vendor: 'DataCore Cloud Systems',
        title: 'Master Cloud Infrastructure Agreement',
        category: 'Cloud & Hosting',
        effectiveDate: '2024-01-15',
        renewalDate: '2027-01-14',
        annualValue: '$650,000.00',
        activeRules: [
          'Clause 4.3: Annual rate escalation capped at lesser of 3.0% or CPI-U',
          'Clause 9.1: Tier-3 Service Downtime credit: 5% monthly fee per 0.1% breach under 99.95%',
          'Clause 12.2: Net-45 payment terms; 1.5% prompt payment rebate if settled in 10 days'
        ]
      },
      {
        id: 'MSA-2023-142',
        vendor: 'Apex Logistics & Freight',
        title: 'Global Carrier Services MSA',
        category: 'Supply Chain & Logistics',
        effectiveDate: '2023-06-01',
        renewalDate: '2026-05-31',
        annualValue: '$1,200,000.00',
        activeRules: [
          'Clause 8.4: Fuel surcharge pegged strictly to EIA Midwest Retail On-Highway index',
          'Clause 14.1: Volume rebate: 4% retroactive credit when quarterly freight spend exceeds $250k'
        ]
      },
      {
        id: 'MSA-2024-011',
        vendor: 'Nexus Enterprise Software',
        title: 'Global ERP & Analytics License Agreement',
        category: 'Enterprise Software',
        effectiveDate: '2024-03-01',
        renewalDate: '2027-02-28',
        annualValue: '$890,000.00',
        activeRules: [
          'Clause 3.2: Named user tier pricing fixed at $85/seat/month; no minimum seat increase during Year 1',
          'Clause 7.5: Implementation consulting services capped at blended rate of $185/hour'
        ]
      },
      {
        id: 'MSA-2023-205',
        vendor: 'Veritas Legal & Compliance Partners',
        title: 'Retainer & Legal Defense Services',
        category: 'Professional Services',
        effectiveDate: '2023-11-15',
        renewalDate: '2025-11-14',
        annualValue: '$420,000.00',
        activeRules: [
          'Clause 6.1: Document review work strictly capped at associate rate ($350/hr); partner rate ($850/hr) restricted to court appearances',
          'Clause 6.4: Travel and administrative overhead billed at cost with 0% markup'
        ]
      }
    ],

    audits: [
      {
        id: 'AUD-9821',
        invoiceRef: 'INV-9821',
        invoiceDate: 'Oct 12, 2026',
        vendor: 'DataCore Cloud Systems',
        contractId: 'MSA-2024-089',
        contractTitle: 'Master Cloud Infrastructure Agreement',
        category: 'escalation',
        invoicedAmount: 133125.00,
        expectedAmount: 125000.00,
        variance: 8125.00,
        variancePercent: '+6.5%',
        flagCategory: 'Price Escalation Breach',
        severity: 'critical',
        status: 'needs-review', // 'needs-review', 'verified', 'disputed'
        clauseCitation: 'Clause 4.3 — Price Escalation Cap',
        clauseText: 'Annual rate increases shall be capped at the lesser of 3.0% or the annualized Consumer Price Index (CPI-U), applicable only upon the 12-month anniversary of the Effective Date.',
        lineItemDesc: 'Dedicated Enterprise Cloud Cluster — Q3 Fixed Fee',
        appliedCalc: 'Vendor applied +6.50% unilateral index increase (+3.5% over contractual 3.0% ceiling).',
        ruleFormula: 'Max_Permitted = Base * (1 + 0.030) = $125,000.00',
        auditTrace: 'Invoice #INV-9821 applies an unindexed rate of $133,125.00 for Q3. Under Clause 4.3 of Master Agreement MSA-2024-089, the maximum permitted quarterly charge is $125,000.00. The $8,125.00 excess constitutes an unauthorized escalation not covered by any signed amendment.'
      },
      {
        id: 'AUD-9819',
        invoiceRef: 'INV-4402',
        invoiceDate: 'Oct 10, 2026',
        vendor: 'Apex Logistics & Freight',
        contractId: 'MSA-2023-142',
        contractTitle: 'Global Carrier Services MSA',
        category: 'volume',
        invoicedAmount: 288400.00,
        expectedAmount: 276864.00,
        variance: 11536.00,
        variancePercent: '+4.0%',
        flagCategory: 'Volume Rebate Omission',
        severity: 'critical',
        status: 'needs-review',
        clauseCitation: 'Clause 14.1 — Quarterly Tier Rebate',
        clauseText: 'When cumulative freight spend across all shipping lanes exceeds $250,000 in a single calendar quarter, Carrier shall apply a retroactive 4.0% rebate credit to the subsequent invoice.',
        lineItemDesc: 'Q3 Continental Consolidated Freight Run (14 Shipments)',
        appliedCalc: 'Quarterly spend hit $288,400 (> $250k threshold). Invoice failed to credit the contractual 4.0% volume rebate ($11,536.00).',
        ruleFormula: 'Rebate_Credit = $288,400.00 * 0.04 = $11,536.00',
        auditTrace: 'AP records indicate total Q3 logistics spend with Apex reached $288,400. Clause 14.1 obligates vendor to apply a 4.0% rebate credit once spend surpasses $250k. Invoice #INV-4402 omits the credit deduction.'
      },
      {
        id: 'AUD-9815',
        invoiceRef: 'INV-7719',
        invoiceDate: 'Oct 08, 2026',
        vendor: 'Nexus Enterprise Software',
        contractId: 'MSA-2024-011',
        contractTitle: 'Global ERP License Agreement',
        category: 'escalation',
        invoicedAmount: 74250.00,
        expectedAmount: 74250.00,
        variance: 0.00,
        variancePercent: '0.0%',
        flagCategory: 'Verified Compliant',
        severity: 'none',
        status: 'verified',
        clauseCitation: 'Clause 3.2 — Seat License True-Up',
        clauseText: 'Named user tier pricing fixed at $85/seat/month; no minimum seat increase during Year 1.',
        lineItemDesc: '875 Named Active Enterprise Seats — October 2026',
        appliedCalc: 'Billed exactly 875 seats @ $85.00/seat = $74,250.00. Verified against Okta SSO directory.',
        ruleFormula: 'Expected = 875 * $85.00 = $74,250.00',
        auditTrace: 'Calculated seat count from enterprise SSO directory aligns exactly with invoiced line count. Unit price matches Clause 3.2 fixed rate.'
      },
      {
        id: 'AUD-9808',
        invoiceRef: 'INV-6129',
        invoiceDate: 'Oct 05, 2026',
        vendor: 'Veritas Legal & Compliance Partners',
        contractId: 'MSA-2023-205',
        contractTitle: 'Retainer & Legal Defense Services',
        category: 'escalation',
        invoicedAmount: 48500.00,
        expectedAmount: 29000.00,
        variance: 19500.00,
        variancePercent: '+67.2%',
        flagCategory: 'Staffing Rate Tier Mismatch',
        severity: 'critical',
        status: 'needs-review',
        clauseCitation: 'Clause 6.1 — Staffing Classification Cap',
        clauseText: 'All document discovery, OCR verification, and routine compliance audit preparation shall be billed exclusively at the Associate Rate ($350/hr). Senior Partner Rate ($850/hr) is restricted strictly to active courtroom or arbitration appearances.',
        lineItemDesc: 'Antitrust Document Review & Metadata Indexing (39.0 hours)',
        appliedCalc: 'Vendor billed 39 hours of document review at Partner rate ($850/hr = $33,150) instead of contractual Associate rate ($350/hr = $13,650).',
        ruleFormula: 'Permitted_Cap = 39 hrs * $350/hr = $13,650.00 (Overbilled by $19,500.00)',
        auditTrace: 'Timesheet descriptions submitted with Invoice #INV-6129 explicitly specify "regulatory document index review and OCR check". Under Clause 6.1, this task is categorized under Associate rates.'
      },
      {
        id: 'AUD-9801',
        invoiceRef: 'INV-3290',
        invoiceDate: 'Sep 29, 2026',
        vendor: 'DataCore Cloud Systems',
        contractId: 'MSA-2024-089',
        contractTitle: 'Master Cloud Infrastructure Agreement',
        category: 'sla',
        invoicedAmount: 95000.00,
        expectedAmount: 85500.00,
        variance: 9500.00,
        variancePercent: '+10.0%',
        flagCategory: 'Unapplied SLA Downtime Penalty',
        severity: 'high',
        status: 'disputed',
        clauseCitation: 'Clause 9.1 — SLA Downtime Credit Schedule',
        clauseText: 'If monthly availability drops below 99.95%, Client shall receive a 5.0% credit per 0.1% downtime increment against the monthly hosting charge.',
        lineItemDesc: 'Multi-Region High Availability Production Cluster — September 2026',
        appliedCalc: 'Datadog telemetry verified 99.72% monthly uptime (0.23% below threshold = 2 penalty increments = 10% credit of $9,500.00).',
        ruleFormula: 'Penalty_Credit = $95,000 * 10% = $9,500.00',
        auditTrace: 'Formal dispute notice sent on Oct 02, 2026 with attached telemetry graphs. Awaiting vendor revised credit memo.'
      },
      {
        id: 'AUD-9794',
        invoiceRef: 'INV-1184',
        invoiceDate: 'Sep 24, 2026',
        vendor: 'Apex Logistics & Freight',
        contractId: 'MSA-2023-142',
        contractTitle: 'Global Carrier Services MSA',
        category: 'sla',
        invoicedAmount: 42100.00,
        expectedAmount: 42100.00,
        variance: 0.00,
        variancePercent: '0.0%',
        flagCategory: 'Verified Compliant',
        severity: 'none',
        status: 'verified',
        clauseCitation: 'Clause 8.4 — Fuel Surcharge Index',
        clauseText: 'Fuel surcharge pegged strictly to EIA Midwest Retail On-Highway index.',
        lineItemDesc: 'Regional Distribution Haulage — September Cycle',
        appliedCalc: 'Fuel surcharge indexed precisely to $3.68/gal as published by EIA on September 15.',
        ruleFormula: 'Index_Rate = $3.68/gal (Exact Match)',
        auditTrace: 'Automated lookup against EIA government energy index verified. Zero rate discrepancy detected.'
      },
      {
        id: 'AUD-9788',
        invoiceRef: 'INV-5521',
        invoiceDate: 'Sep 18, 2026',
        vendor: 'Nexus Enterprise Software',
        contractId: 'MSA-2024-011',
        contractTitle: 'Global ERP License Agreement',
        category: 'escalation',
        invoicedAmount: 22500.00,
        expectedAmount: 22500.00,
        variance: 0.00,
        variancePercent: '0.0%',
        flagCategory: 'Verified Compliant',
        severity: 'none',
        status: 'verified',
        clauseCitation: 'Clause 7.5 — Consulting Rate Cap',
        clauseText: 'Implementation consulting services capped at blended rate of $185/hour.',
        lineItemDesc: 'Custom ERP Module Integration (121.6 hours)',
        appliedCalc: 'Billed blended consulting rate of $185.00/hr exactly.',
        ruleFormula: 'Expected = 121.6 hrs * $185.00 = $22,500.00 (Rounded)',
        auditTrace: 'Consulting rate matches contract cap. Timesheets verified.'
      },
      {
        id: 'AUD-9780',
        invoiceRef: 'INV-9014',
        invoiceDate: 'Sep 11, 2026',
        vendor: 'DataCore Cloud Systems',
        contractId: 'MSA-2024-089',
        contractTitle: 'Master Cloud Infrastructure Agreement',
        category: 'volume',
        invoicedAmount: 84000.00,
        expectedAmount: 82740.00,
        variance: 1260.00,
        variancePercent: '+1.5%',
        flagCategory: 'Prompt Payment Rebate Overcharge',
        severity: 'high',
        status: 'needs-review',
        clauseCitation: 'Clause 12.2 — Early Payment Settlement Discount',
        clauseText: 'A 1.5% prompt payment discount shall apply if invoice is settled within 10 calendar days of electronic submission.',
        lineItemDesc: 'Object Storage & Egress Data Transfer — August 2026',
        appliedCalc: 'AP settled payment within 6 business days. Vendor invoice #INV-9014 fails to recognize early settlement discount.',
        ruleFormula: 'Discount = $84,000 * 0.015 = $1,260.00',
        auditTrace: 'Treasury confirmation confirms wire settlement on Day 6. Vendor ledger reflects full balance without 1.5% discount credit.'
      }
    ]
  };

  // Active filter state
  let currentView = 'dashboard';
  let activeStatusFilter = 'all';
  let activeAlertFilter = 'all';
  let currentSearchQuery = '';
  let activeAuditModalItem = null;

  // =========================================================================
  // DOM Element Selectors
  // =========================================================================

  const DOM = {
    // Top banner
    envBanner: document.getElementById('envBanner'),
    dismissBannerBtn: document.getElementById('dismissBannerBtn'),

    // Sidebar & View
    sidebar: document.getElementById('sidebar'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navItems: document.querySelectorAll('.nav-item'),
    viewPanels: document.querySelectorAll('.view-panel'),
    currentViewTitle: document.getElementById('currentViewTitle'),
    currentViewSubtitle: document.getElementById('currentViewSubtitle'),

    // Header Search & Actions
    globalSearchInput: document.getElementById('globalSearchInput'),
    simulateBatchBtn: document.getElementById('simulateBatchBtn'),
    newAuditUploadBtn: document.getElementById('newAuditUploadBtn'),
    addContractBtn: document.getElementById('addContractBtn'),

    // KPIs
    kpiTotalContracts: document.getElementById('kpiTotalContracts'),
    kpiInvoicesReviewed: document.getElementById('kpiInvoicesReviewed'),
    kpiPotentialDiscrepancies: document.getElementById('kpiPotentialDiscrepancies'),
    kpiFlaggedAmount: document.getElementById('kpiFlaggedAmount'),

    // Alerts Stream
    alertsStream: document.getElementById('alertsStream'),
    alertCountTag: document.getElementById('alertCountTag'),
    alertCategoryFilters: document.getElementById('alertCategoryFilters'),

    // Tables
    auditTableBody: document.getElementById('auditTableBody'),
    statusFilterControl: document.getElementById('statusFilterControl'),
    tableRecordCount: document.getElementById('tableRecordCount'),
    exportAuditSummaryBtn: document.getElementById('exportAuditSummaryBtn'),

    // Other Views & Invoices
    contractsGrid: document.getElementById('contractsGrid'),
    invoicesListBody: document.getElementById('invoicesListBody'),
    invoiceFilterInput: document.getElementById('invoiceFilterInput'),
    findingsQueueList: document.getElementById('findingsQueueList'),
    findingsQueueCount: document.getElementById('findingsQueueCount'),
    invoicesRecordCountBadge: document.getElementById('invoicesRecordCountBadge'),
    kpiCardInvoicesReviewed: document.getElementById('kpiCardInvoicesReviewed'),

    // Invoice Checker Elements
    btnToggleInvoiceChecker: document.getElementById('btnToggleInvoiceChecker'),
    btnToggleCheckerText: document.getElementById('btnToggleCheckerText'),
    btnCloseInvoiceChecker: document.getElementById('btnCloseInvoiceChecker'),
    invoiceCheckerPanel: document.getElementById('invoiceCheckerPanel'),
    invoiceCheckerForm: document.getElementById('invoiceCheckerForm'),
    invVendorName: document.getElementById('invVendorName'),
    invInvoiceNumber: document.getElementById('invInvoiceNumber'),
    invContractRef: document.getElementById('invContractRef'),
    invContractAmount: document.getElementById('invContractAmount'),
    invInvoiceAmount: document.getElementById('invInvoiceAmount'),
    btnCheckInvoice: document.getElementById('btnCheckInvoice'),
    btnResetCheckerForm: document.getElementById('btnResetCheckerForm'),
    checkerResultWrapper: document.getElementById('checkerResultWrapper'),
    presetDiscrepancy: document.getElementById('presetDiscrepancy'),
    presetCompliant: document.getElementById('presetCompliant'),
    presetUnderBilling: document.getElementById('presetUnderBilling'),

    // Settings
    saveRulesBtn: document.getElementById('saveRulesBtn'),

    // Modals
    auditModalBackdrop: document.getElementById('auditModalBackdrop'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalSeverityBadge: document.getElementById('modalSeverityBadge'),
    modalContractTitle: document.getElementById('modalContractTitle'),
    modalReferenceSubtitle: document.getElementById('modalReferenceSubtitle'),
    modalClauseCitation: document.getElementById('modalClauseCitation'),
    modalClauseText: document.getElementById('modalClauseText'),
    modalRuleFormula: document.getElementById('modalRuleFormula'),
    modalInvoiceCitation: document.getElementById('modalInvoiceCitation'),
    modalLineItemDescription: document.getElementById('modalLineItemDescription'),
    modalLineItemAmount: document.getElementById('modalLineItemAmount'),
    modalAppliedCalculation: document.getElementById('modalAppliedCalculation'),
    modalVarianceAmount: document.getElementById('modalVarianceAmount'),
    modalAuditTrace: document.getElementById('modalAuditTrace'),
    btnApproveException: document.getElementById('btnApproveException'),
    btnDraftDispute: document.getElementById('btnDraftDispute'),

    // Upload / Scenario Modal
    uploadModalBackdrop: document.getElementById('uploadModalBackdrop'),
    uploadModalCloseBtn: document.getElementById('uploadModalCloseBtn'),
    demoDropzone: document.getElementById('demoDropzone'),
    scenarioSlaBreach: document.getElementById('scenarioSlaBreach'),
    scenarioEscalation: document.getElementById('scenarioEscalation'),
    scenarioRebate: document.getElementById('scenarioRebate'),

    // Toasts
    toastContainer: document.getElementById('toastContainer')
  };

  // =========================================================================
  // Formatting Helpers
  // =========================================================================

  function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(num);
  }

  // =========================================================================
  // Toast Notifications
  // =========================================================================

  function showToast(message, type = 'info', duration = 4000) {
    if (!DOM.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'warning') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else if (type === 'danger') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <span>${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }

  // Expose toast helper globally for inline buttons if needed
  window.PactumApp = {
    showToast: showToast
  };

  // =========================================================================
  // Navigation & View Switching
  // =========================================================================

  const viewMetadata = {
    dashboard: {
      title: 'Continuous Contract & Invoice Auditor',
      subtitle: 'Real-time discrepancy detection across active vendor agreements and inbound billing'
    },
    contracts: {
      title: 'Master Agreements & Stipulated Rules',
      subtitle: 'Indexed contract repository with extracted mathematical constraints and escalation caps'
    },
    invoices: {
      title: 'Inbound Invoices & AP Telemetry',
      subtitle: 'Transactional billing ledger ingested from ERP and AP feeds'
    },
    findings: {
      title: 'Audit Findings & Human Review Queue',
      subtitle: 'Algorithmic variance flags requiring human confirmation and dispute memo dispatch'
    },
    settings: {
      title: 'Audit Engine Parameters & Integrations',
      subtitle: 'Configure mathematical variance tolerances and simulated ERP connector endpoints'
    }
  };

  function switchView(viewName) {
    if (!viewMetadata[viewName]) return;

    currentView = viewName;

    // Update active nav button
    DOM.navItems.forEach(item => {
      if (item.dataset.view === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update view panels
    DOM.viewPanels.forEach(panel => {
      const panelId = 'view' + viewName.charAt(0).toUpperCase() + viewName.slice(1);
      if (panel.id === panelId) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    // Update page headings
    if (DOM.currentViewTitle) DOM.currentViewTitle.textContent = viewMetadata[viewName].title;
    if (DOM.currentViewSubtitle) DOM.currentViewSubtitle.textContent = viewMetadata[viewName].subtitle;

    // Close mobile drawer if open
    if (DOM.sidebar) DOM.sidebar.classList.remove('mobile-open');

    // Trigger view-specific render
    if (viewName === 'contracts') renderContractsGrid();
    if (viewName === 'invoices') renderInvoicesList();
    if (viewName === 'findings') renderFindingsQueue();
  }

  // =========================================================================
  // Render: KPI Summary Cards
  // =========================================================================

  function updateKpiCards() {
    const unverifiedAlerts = AppData.audits.filter(a => a.status === 'needs-review');
    const flaggedSum = unverifiedAlerts.reduce((acc, curr) => acc + curr.variance, 0);

    if (DOM.kpiTotalContracts) DOM.kpiTotalContracts.textContent = AppData.stats.totalContracts;
    if (DOM.kpiInvoicesReviewed) DOM.kpiInvoicesReviewed.textContent = AppData.stats.invoicesReviewed;
    if (DOM.kpiPotentialDiscrepancies) DOM.kpiPotentialDiscrepancies.textContent = unverifiedAlerts.length;
    if (DOM.kpiFlaggedAmount) DOM.kpiFlaggedAmount.textContent = formatCurrency(flaggedSum);

    // Update nav counters
    const navAlertCount = document.getElementById('navAlertCount');
    if (navAlertCount) navAlertCount.textContent = `${unverifiedAlerts.length} Flagged`;

    const navContractCount = document.getElementById('navContractCount');
    if (navContractCount) navContractCount.textContent = AppData.stats.totalContracts;

    const navInvoiceCount = document.getElementById('navInvoiceCount');
    if (navInvoiceCount) navInvoiceCount.textContent = AppData.stats.invoicesReviewed;

    if (DOM.alertCountTag) DOM.alertCountTag.textContent = `${unverifiedAlerts.length} Critical`;
    if (DOM.findingsQueueCount) DOM.findingsQueueCount.textContent = `${unverifiedAlerts.length} Pending Action`;
  }

  // =========================================================================
  // Render: High-Priority Discrepancy Alerts
  // =========================================================================

  function renderAlertsStream() {
    if (!DOM.alertsStream) return;

    let items = AppData.audits.filter(a => a.variance > 0 && a.status === 'needs-review');

    if (activeAlertFilter !== 'all') {
      items = items.filter(a => a.category === activeAlertFilter);
    }

    if (items.length === 0) {
      DOM.alertsStream.innerHTML = `
        <div style="padding: 2.5rem 1.5rem; text-align: center; color: var(--text-muted);">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 12px; color: #10b981;">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <div style="font-weight: 600; color: #ffffff; font-size: 1rem;">No Unresolved Discrepancies in this category</div>
          <p style="font-size: 0.8125rem; margin-top: 4px;">All inbound invoices align with active contractual formulas.</p>
        </div>
      `;
      return;
    }

    DOM.alertsStream.innerHTML = items.map(alert => `
      <div class="alert-item" data-id="${alert.id}">
        <div class="alert-severity-indicator ${alert.severity === 'critical' ? 'critical' : 'high'}">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        
        <div class="alert-info-col">
          <div class="alert-headline-row">
            <span class="alert-contract-name">${alert.vendor}</span>
            <span class="alert-vendor-tag">• Ref: ${alert.invoiceRef}</span>
            <span class="alert-rule-badge">${alert.clauseCitation}</span>
          </div>
          <p class="alert-explanation">
            ${alert.appliedCalc} <strong>Requires auditor validation.</strong>
          </p>
        </div>

        <div class="alert-actions-col">
          <div class="alert-variance-pill">
            <div class="variance-amount">+${formatCurrency(alert.variance)}</div>
            <div class="variance-label">Calculated Variance</div>
          </div>
          <button class="btn btn-sm btn-secondary inspect-audit-btn" data-id="${alert.id}">
            <span>Inspect & Diff</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `).join('');

    // Attach click handlers
    DOM.alertsStream.querySelectorAll('.inspect-audit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        openAuditModal(id);
      });
    });
  }

  // =========================================================================
  // Render: Recent Audit Table
  // =========================================================================

  function renderAuditTable() {
    if (!DOM.auditTableBody) return;

    let records = AppData.audits;

    // Apply status filter
    if (activeStatusFilter === 'flagged') {
      records = records.filter(r => r.status === 'needs-review');
    } else if (activeStatusFilter === 'verified') {
      records = records.filter(r => r.status === 'verified');
    } else if (activeStatusFilter === 'disputed') {
      records = records.filter(r => r.status === 'disputed');
    }

    // Apply search filter
    if (currentSearchQuery.trim() !== '') {
      const q = currentSearchQuery.toLowerCase();
      records = records.filter(r => 
        r.invoiceRef.toLowerCase().includes(q) ||
        r.vendor.toLowerCase().includes(q) ||
        r.contractTitle.toLowerCase().includes(q) ||
        r.flagCategory.toLowerCase().includes(q)
      );
    }

    if (DOM.tableRecordCount) {
      DOM.tableRecordCount.textContent = `Showing ${records.length} of ${AppData.audits.length} records`;
    }

    if (records.length === 0) {
      DOM.auditTableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
            No audit records match the selected filter or search term.
          </td>
        </tr>
      `;
      return;
    }

    DOM.auditTableBody.innerHTML = records.map(record => {
      let statusBadge = '';
      if (record.status === 'needs-review') {
        statusBadge = `<span class="status-tag needs-review">Needs Review</span>`;
      } else if (record.status === 'verified') {
        statusBadge = `<span class="status-tag verified">Verified Match</span>`;
      } else if (record.status === 'disputed') {
        statusBadge = `<span class="status-tag disputed">Disputed</span>`;
      }

      let varianceContent = '';
      if (record.variance > 0) {
        varianceContent = `<span class="variance-cell overcharge">+${formatCurrency(record.variance)} (${record.variancePercent})</span>`;
      } else {
        varianceContent = `<span class="variance-cell match">$0.00 (Match)</span>`;
      }

      return `
        <tr>
          <td>
            <div class="invoice-cell">
              <span class="invoice-ref">${record.invoiceRef}</span>
              <span class="invoice-date">${record.invoiceDate}</span>
            </div>
          </td>
          <td>
            <div class="contract-cell">
              <span class="contract-name">${record.vendor}</span>
              <span class="contract-vendor">${record.contractTitle}</span>
            </div>
          </td>
          <td class="amount-cell">${formatCurrency(record.invoicedAmount)}</td>
          <td class="amount-cell text-muted">${formatCurrency(record.expectedAmount)}</td>
          <td>${varianceContent}</td>
          <td>
            <span style="font-size: 0.75rem; color: #cbd5e1;">${record.flagCategory}</span>
          </td>
          <td>${statusBadge}</td>
          <td class="text-right">
            <button class="btn btn-sm btn-ghost inspect-row-btn" data-id="${record.id}" title="Inspect Contract Clause Diff">
              <span>Inspect</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    // Attach inspect buttons
    DOM.auditTableBody.querySelectorAll('.inspect-row-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        openAuditModal(id);
      });
    });
  }

  // =========================================================================
  // Render: Contracts Grid View
  // =========================================================================

  function renderContractsGrid() {
    if (!DOM.contractsGrid) return;

    DOM.contractsGrid.innerHTML = AppData.contracts.map(contract => `
      <div class="contract-card">
        <div class="contract-card-header">
          <div>
            <div class="contract-title">${contract.title}</div>
            <div class="contract-vendor-sub">${contract.vendor} • <code style="color: #60a5fa;">${contract.id}</code></div>
          </div>
          <span class="badge neutral">${contract.category}</span>
        </div>

        <div class="contract-rules-list">
          <div style="font-size: 0.6875rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">
            Executable Contract Rules:
          </div>
          ${contract.activeRules.map(rule => `
            <div class="contract-rule-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>${rule}</span>
            </div>
          `).join('')}
        </div>

        <div class="contract-card-footer">
          <span>Est. Annual: <strong style="color: #ffffff;">${contract.annualValue}</strong></span>
          <span>Renews: ${contract.renewalDate}</span>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // Render: Invoices List View
  // =========================================================================

  function renderInvoicesList(highlightId = null) {
    if (!DOM.invoicesListBody) return;

    let filterText = DOM.invoiceFilterInput ? DOM.invoiceFilterInput.value.toLowerCase().trim() : '';

    let items = AppData.audits;
    if (filterText) {
      items = items.filter(item => 
        item.invoiceRef.toLowerCase().includes(filterText) ||
        item.vendor.toLowerCase().includes(filterText) ||
        (item.contractId && item.contractId.toLowerCase().includes(filterText))
      );
    }

    if (DOM.invoicesRecordCountBadge) {
      DOM.invoicesRecordCountBadge.textContent = `${items.length} Invoices Listed`;
    }

    if (items.length === 0) {
      DOM.invoicesListBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
            No invoice records found matching "${filterText}".
          </td>
        </tr>
      `;
      return;
    }

    DOM.invoicesListBody.innerHTML = items.map(inv => `
      <tr class="${highlightId && inv.id === highlightId ? 'row-just-added' : ''}">
        <td>
          <div class="invoice-cell">
            <span class="invoice-ref">${inv.invoiceRef}</span>
            <span class="invoice-date">${inv.invoiceDate}</span>
          </div>
        </td>
        <td>
          <div class="contract-cell">
            <span style="font-weight: 600; color: #ffffff;">${inv.vendor}</span>
            <span style="font-size: 0.6875rem; color: var(--text-muted);">${inv.contractId || ''}</span>
          </div>
        </td>
        <td style="color: var(--text-muted); font-size: 0.75rem;">Monthly Billing Cycle</td>
        <td class="amount-cell">${formatCurrency(inv.invoicedAmount)}</td>
        <td>
          ${inv.variance > 0 
            ? `<span class="badge danger-badge">Potential Discrepancy (+${formatCurrency(inv.variance)})</span>`
            : `<span class="badge positive">Matched Stipulations</span>`
          }
        </td>
        <td>
          <span style="font-size: 0.75rem; color: #34d399;">● SAP S/4 Synced</span>
        </td>
        <td class="text-right">
          <button class="btn btn-sm btn-ghost inspect-inv-btn" data-id="${inv.id}" title="View Audit Details">View Audit</button>
        </td>
      </tr>
    `).join('');

    DOM.invoicesListBody.querySelectorAll('.inspect-inv-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        openAuditModal(e.currentTarget.dataset.id);
      });
    });
  }

  // =========================================================================
  // Feature: Automated Invoice Checker Engine
  // =========================================================================

  function validateInvoiceChecker() {
    let isValid = true;

    const setFieldValidation = (inputId, groupId, errorId, validCondition, message) => {
      const input = document.getElementById(inputId);
      const group = document.getElementById(groupId);
      const errorEl = document.getElementById(errorId);
      if (!input || !group) return;

      if (!validCondition) {
        isValid = false;
        input.classList.add('is-invalid');
        group.classList.add('has-error');
        if (errorEl && message) errorEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        group.classList.remove('has-error');
      }
    };

    // 1. Vendor Name
    const vendor = DOM.invVendorName ? DOM.invVendorName.value.trim() : '';
    setFieldValidation('invVendorName', 'groupVendorName', 'errVendorName', vendor.length > 0, 'Please enter a vendor or counterparty name.');

    // 2. Invoice Number
    const invoiceNum = DOM.invInvoiceNumber ? DOM.invInvoiceNumber.value.trim() : '';
    setFieldValidation('invInvoiceNumber', 'groupInvoiceNumber', 'errInvoiceNumber', invoiceNum.length > 0, 'Please enter an invoice reference number.');

    // 3. Contract Reference
    const contractRef = DOM.invContractRef ? DOM.invContractRef.value.trim() : '';
    setFieldValidation('invContractRef', 'groupContractRef', 'errContractRef', contractRef.length > 0, 'Please enter a contract reference ID.');

    // 4. Contract Amount
    const contractAmtRaw = DOM.invContractAmount ? DOM.invContractAmount.value.trim() : '';
    const contractAmt = parseFloat(contractAmtRaw);
    const contractValid = contractAmtRaw !== '' && !isNaN(contractAmt) && isFinite(contractAmt) && contractAmt >= 0;
    setFieldValidation('invContractAmount', 'groupContractAmount', 'errContractAmount', contractValid, 'Contract amount must be a valid non-negative number.');

    // 5. Invoice Amount
    const invoiceAmtRaw = DOM.invInvoiceAmount ? DOM.invInvoiceAmount.value.trim() : '';
    const invoiceAmt = parseFloat(invoiceAmtRaw);
    const invoiceValid = invoiceAmtRaw !== '' && !isNaN(invoiceAmt) && isFinite(invoiceAmt) && invoiceAmt >= 0;
    setFieldValidation('invInvoiceAmount', 'groupInvoiceAmount', 'errInvoiceAmount', invoiceValid, 'Invoice amount must be a valid non-negative number.');

    return isValid;
  }

  function clearInvoiceCheckerErrors() {
    ['invVendorName', 'invInvoiceNumber', 'invContractRef', 'invContractAmount', 'invInvoiceAmount'].forEach(id => {
      const input = document.getElementById(id);
      if (input) input.classList.remove('is-invalid');
    });
    ['groupVendorName', 'groupInvoiceNumber', 'groupContractRef', 'groupContractAmount', 'groupInvoiceAmount'].forEach(id => {
      const group = document.getElementById(id);
      if (group) group.classList.remove('has-error');
    });
  }

  function handleCheckInvoice(e) {
    if (e && e.preventDefault) e.preventDefault();

    if (!validateInvoiceChecker()) {
      showToast('Validation failed. Please correct the highlighted invoice fields.', 'danger');
      return;
    }

    const vendorName = DOM.invVendorName.value.trim();
    const invoiceNumber = DOM.invInvoiceNumber.value.trim().toUpperCase();
    const contractRef = DOM.invContractRef.value.trim();
    const contractAmount = parseFloat(DOM.invContractAmount.value);
    const invoiceAmount = parseFloat(DOM.invInvoiceAmount.value);

    // Actual JavaScript Arithmetic:
    // Difference = Invoice Amount - Contract Amount
    const difference = parseFloat((invoiceAmount - contractAmount).toFixed(2));
    const isDiscrepancy = difference > 0;
    const variancePercent = contractAmount > 0 
      ? Math.abs((difference / contractAmount) * 100).toFixed(2)
      : '0.00';

    // Status strings conforming to prompt instructions:
    // - Positive: Potential Discrepancy – Requires Human Review
    // - Zero or negative: No Positive Amount Variance Detected
    const statusText = isDiscrepancy 
      ? 'Potential Discrepancy – Requires Human Review' 
      : 'No Positive Amount Variance Detected';

    let explanationText = '';
    if (isDiscrepancy) {
      explanationText = `The billed invoice amount of ${formatCurrency(invoiceAmount)} exceeds the stipulated contract baseline (${formatCurrency(contractAmount)}) by +${formatCurrency(difference)} (+${variancePercent}%). Because this variance constitutes an unauthorized rate escalation over contractual caps, human auditor verification is required prior to Accounts Payable disbursement.`;
    } else if (difference === 0) {
      explanationText = `The billed invoice amount of ${formatCurrency(invoiceAmount)} matches the stipulated contract baseline (${formatCurrency(contractAmount)}) exactly. Difference: $0.00 (0.00%). No positive amount variance detected. The charge satisfies all agreed contractual pricing schedules.`;
    } else {
      explanationText = `The billed invoice amount of ${formatCurrency(invoiceAmount)} is within the stipulated contract baseline (${formatCurrency(contractAmount)}) with a favorable delta of ${formatCurrency(difference)} (-${variancePercent}%). No positive amount variance detected. The invoice conforms to contractual billing parameters.`;
    }

    // Generate unique Audit ID
    let newAuditId = 'AUD-' + Math.floor(1000 + Math.random() * 9000);

    // Render the live calculation result box immediately
    renderCheckerResult({
      id: newAuditId,
      vendorName,
      invoiceNumber,
      contractRef,
      contractAmount,
      invoiceAmount,
      difference,
      isDiscrepancy,
      variancePercent,
      statusText,
      explanationText
    });

    // Match contract title if available
    const matchedContract = AppData.contracts.find(c => 
      c.id.toLowerCase() === contractRef.toLowerCase() || 
      contractRef.toLowerCase().includes(c.id.toLowerCase())
    );

    // Create new audit record and add dynamically to Invoices Reviewed
    const newInvoiceRecord = {
      id: newAuditId,
      invoiceRef: invoiceNumber,
      invoiceDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      vendor: vendorName,
      contractId: matchedContract ? matchedContract.id : contractRef,
      contractTitle: matchedContract ? matchedContract.title : `${vendorName} Agreement`,
      category: isDiscrepancy ? 'escalation' : 'verified',
      invoicedAmount: invoiceAmount,
      expectedAmount: contractAmount,
      variance: isDiscrepancy ? difference : 0.00,
      variancePercent: isDiscrepancy ? `+${variancePercent}%` : '0.0%',
      flagCategory: statusText,
      severity: isDiscrepancy ? (difference > 10000 ? 'critical' : 'high') : 'none',
      status: isDiscrepancy ? 'needs-review' : 'verified',
      clauseCitation: isDiscrepancy 
        ? 'Clause 4.2 — Price Cap & Baseline Reconciliation' 
        : 'Clause 3.1 — Contract Rate Card Compliance',
      clauseText: `Invoiced charges must not exceed stipulated contract rate or baseline cap of ${formatCurrency(contractAmount)}.`,
      lineItemDesc: `Direct Invoice Entry (${invoiceNumber}) vs Contract Baseline (${contractRef})`,
      appliedCalc: isDiscrepancy 
        ? `Billed ${formatCurrency(invoiceAmount)} vs contractual cap ${formatCurrency(contractAmount)} (Difference: +${formatCurrency(difference)}). ${statusText}.`
        : `Billed ${formatCurrency(invoiceAmount)} within contractual baseline ${formatCurrency(contractAmount)} (Difference: ${formatCurrency(difference)}). ${statusText}.`,
      ruleFormula: `Difference = Invoice Amount (${formatCurrency(invoiceAmount)}) - Contract Amount (${formatCurrency(contractAmount)}) = ${difference >= 0 ? '+' : ''}${formatCurrency(difference)}`,
      auditTrace: isDiscrepancy
        ? `Invoice Checker calculated a positive variance of +${formatCurrency(difference)} for Invoice #${invoiceNumber} against Contract Reference #${contractRef}. Flagged as: ${statusText}.`
        : `Invoice Checker calculated a zero/negative variance of ${formatCurrency(difference)} for Invoice #${invoiceNumber} against Contract Reference #${contractRef}. Verified as: ${statusText}.`
    };

    // Add dynamically to state
    AppData.audits.unshift(newInvoiceRecord);
    AppData.stats.invoicesReviewed += 1;

    // Update UI components
    updateKpiCards();
    renderInvoicesList(newAuditId);
    renderAuditTable();
    renderAlertsStream();
    if (currentView === 'findings') renderFindingsQueue();

    // Persist to SQLite Backend via REST API (POST /api/invoices)
    fetch(`${API_BASE_URL}/api/invoices`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        vendor: vendorName,
        invoice_number: invoiceNumber,
        contract_ref: contractRef,
        contract_amount: contractAmount,
        invoice_amount: invoiceAmount
      })
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data.success && data.audit) {
          // Sync backend-assigned ID
          newInvoiceRecord.id = data.audit.id;
          newAuditId = data.audit.id;
          renderInvoicesList(newAuditId);
          showToast(`Invoice #${invoiceNumber} checked & saved permanently to SQLite database.`, isDiscrepancy ? 'warning' : 'success');
        }
      })
      .catch(err => {
        console.warn('[PactumSync] Backend offline or request failed; saved in local session state.', err);
        if (isDiscrepancy) {
          showToast(`Invoice #${invoiceNumber} checked: Potential Discrepancy (+${formatCurrency(difference)}) flagged.`, 'warning');
        } else {
          showToast(`Invoice #${invoiceNumber} checked: No Positive Amount Variance Detected.`, 'success');
        }
      });
  }

  // =========================================================================
  // Backend Integration: Fetch SQLite Data on Startup
  // =========================================================================

  async function loadBackendData() {
    try {
      const [invoicesRes, auditsRes, contractsRes, statsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/invoices`).catch(() => null),
        fetch(`${API_BASE_URL}/api/audits`).catch(() => null),
        fetch(`${API_BASE_URL}/api/contracts`).catch(() => null),
        fetch(`${API_BASE_URL}/api/stats`).catch(() => null)
      ]);

      let backendConnected = false;

      if (contractsRes && contractsRes.ok) {
        const contractsJson = await contractsRes.json();
        if (contractsJson.success && Array.isArray(contractsJson.data) && contractsJson.data.length > 0) {
          AppData.contracts = contractsJson.data;
          renderContractsGrid();
          backendConnected = true;
        }
      }

      if (auditsRes && auditsRes.ok) {
        const auditsJson = await auditsRes.json();
        if (auditsJson.success && Array.isArray(auditsJson.data) && auditsJson.data.length > 0) {
          AppData.audits = auditsJson.data;
          backendConnected = true;
        }
      }

      if (statsRes && statsRes.ok) {
        const statsJson = await statsRes.json();
        if (statsJson.success && statsJson.data) {
          AppData.stats.totalContracts = statsJson.data.totalContracts;
          AppData.stats.invoicesReviewed = statsJson.data.invoicesReviewed;
          AppData.stats.potentialDiscrepancies = statsJson.data.potentialDiscrepancies;
          AppData.stats.flaggedAmount = statsJson.data.flaggedAmount;
          backendConnected = true;
        }
      }

      if (backendConnected) {
        updateKpiCards();
        renderAlertsStream();
        renderAuditTable();
        renderInvoicesList();

        const statusSub = document.querySelector('.system-status-pill .status-sub');
        if (statusSub) statusSub.textContent = 'SQLite Backend Synced (Port 5000)';
        console.log('[PactumSync] Successfully loaded saved invoices and records from SQLite.');
      }
    } catch (err) {
      console.warn('[PactumSync] Backend offline; retaining default demo records.', err);
    }
  }

  function renderCheckerResult(data) {
    if (!DOM.checkerResultWrapper) return;

    const formattedDiff = data.difference > 0 
      ? `+${formatCurrency(data.difference)}`
      : (data.difference === 0 ? '$0.00 (Match)' : formatCurrency(data.difference));

    const diffPctStr = data.difference > 0 
      ? `+${data.variancePercent}%` 
      : (data.difference === 0 ? '0.0%' : `-${data.variancePercent}%`);

    DOM.checkerResultWrapper.innerHTML = `
      <div class="result-banner ${data.isDiscrepancy ? 'discrepancy' : 'compliant'}">
        <div class="result-header">
          <div class="result-status-lockup">
            <div class="result-icon">
              ${data.isDiscrepancy 
                ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
                : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`
              }
            </div>
            <div>
              <div class="result-status-title">${data.statusText}</div>
              <div class="result-status-sub">
                ${data.isDiscrepancy 
                  ? 'Calculated variance exceeds contractual baseline cap. Flagged for FinOps verification.' 
                  : 'Billed amount is within contractual parameters. Zero unauthorized variance.'}
              </div>
            </div>
          </div>
          <div class="result-badge-wrap">
            <span class="badge ${data.isDiscrepancy ? 'danger-badge' : 'positive'}">
              ${data.isDiscrepancy ? 'REQUIRES AUDIT' : 'VERIFIED MATCH'}
            </span>
          </div>
        </div>

        <div class="result-metrics-grid">
          <div class="metric-card">
            <div class="metric-label">Contract Amount</div>
            <div class="metric-value font-mono">${formatCurrency(data.contractAmount)}</div>
            <div class="metric-sub">Agreed contractual baseline cap</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Invoice Amount</div>
            <div class="metric-value font-mono">${formatCurrency(data.invoiceAmount)}</div>
            <div class="metric-sub">Gross billed invoice amount</div>
          </div>
          <div class="metric-card ${data.isDiscrepancy ? 'highlight-danger' : 'highlight-success'}">
            <div class="metric-label">Calculated Difference</div>
            <div class="metric-value font-mono">
              ${formattedDiff}
              <span class="metric-pct">(${diffPctStr})</span>
            </div>
            <div class="metric-sub">Difference = Invoice Amount - Contract Amount</div>
          </div>
        </div>

        <div class="result-explanation-card">
          <div class="explanation-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>Detailed Audit Analysis & Reconciliation Trace</span>
          </div>
          <p class="explanation-text">${data.explanationText}</p>
        </div>

        <div class="result-footer">
          <div class="result-logged-pill">
            <span class="preset-dot ${data.isDiscrepancy ? 'danger' : 'success'}"></span>
            <span>Dynamically added to Invoices Reviewed table below</span>
          </div>
          <div class="result-actions">
            <button type="button" class="btn btn-sm btn-ghost inspect-result-btn" data-id="${data.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>View Audit Modal</span>
            </button>
            <button type="button" class="btn btn-sm btn-secondary" id="btnCheckAnother">
              <span>Check Another Invoice</span>
            </button>
          </div>
        </div>
      </div>
    `;

    DOM.checkerResultWrapper.style.display = 'block';

    // Attach inspect button inside result
    const inspectBtn = DOM.checkerResultWrapper.querySelector('.inspect-result-btn');
    if (inspectBtn) {
      inspectBtn.addEventListener('click', () => openAuditModal(data.id));
    }

    const checkAnotherBtn = DOM.checkerResultWrapper.querySelector('#btnCheckAnother');
    if (checkAnotherBtn) {
      checkAnotherBtn.addEventListener('click', () => {
        resetCheckerForm();
        if (DOM.invVendorName) DOM.invVendorName.focus();
      });
    }
  }

  function resetCheckerForm() {
    if (DOM.invoiceCheckerForm) DOM.invoiceCheckerForm.reset();
    clearInvoiceCheckerErrors();
    if (DOM.checkerResultWrapper) {
      DOM.checkerResultWrapper.innerHTML = '';
      DOM.checkerResultWrapper.style.display = 'none';
    }
  }

  function toggleInvoiceChecker(forceOpen = false) {
    if (!DOM.invoiceCheckerPanel) return;

    const isCollapsed = DOM.invoiceCheckerPanel.classList.contains('collapsed');
    if (forceOpen || isCollapsed) {
      DOM.invoiceCheckerPanel.classList.remove('collapsed');
      if (DOM.btnToggleCheckerText) DOM.btnToggleCheckerText.textContent = 'Hide Checker';
      if (DOM.invVendorName) DOM.invVendorName.focus();
    } else {
      DOM.invoiceCheckerPanel.classList.add('collapsed');
      if (DOM.btnToggleCheckerText) DOM.btnToggleCheckerText.textContent = 'Add New Invoice';
    }
  }

  function loadDemoPreset(scenario) {
    toggleInvoiceChecker(true);
    clearInvoiceCheckerErrors();

    if (scenario === 'discrepancy') {
      if (DOM.invVendorName) DOM.invVendorName.value = 'DataCore Cloud Systems';
      if (DOM.invInvoiceNumber) DOM.invInvoiceNumber.value = 'INV-9904';
      if (DOM.invContractRef) DOM.invContractRef.value = 'MSA-2024-089';
      if (DOM.invContractAmount) DOM.invContractAmount.value = '125000.00';
      if (DOM.invInvoiceAmount) DOM.invInvoiceAmount.value = '138500.00';
      showToast('Loaded Scenario 1: Overcharge Discrepancy (+$13,500.00). Click Check Invoice to evaluate.', 'info');
    } else if (scenario === 'compliant') {
      if (DOM.invVendorName) DOM.invVendorName.value = 'Nexus Enterprise Software';
      if (DOM.invInvoiceNumber) DOM.invInvoiceNumber.value = 'INV-7830';
      if (DOM.invContractRef) DOM.invContractRef.value = 'MSA-2024-011';
      if (DOM.invContractAmount) DOM.invContractAmount.value = '74250.00';
      if (DOM.invInvoiceAmount) DOM.invInvoiceAmount.value = '74250.00';
      showToast('Loaded Scenario 2: Compliant Baseline Match ($0.00). Click Check Invoice to evaluate.', 'info');
    } else if (scenario === 'underbilling') {
      if (DOM.invVendorName) DOM.invVendorName.value = 'Apex Logistics & Freight';
      if (DOM.invInvoiceNumber) DOM.invInvoiceNumber.value = 'INV-4510';
      if (DOM.invContractRef) DOM.invContractRef.value = 'MSA-2023-142';
      if (DOM.invContractAmount) DOM.invContractAmount.value = '42100.00';
      if (DOM.invInvoiceAmount) DOM.invInvoiceAmount.value = '40500.00';
      showToast('Loaded Scenario 3: Under-Billing Variance (-$1,600.00). Click Check Invoice to evaluate.', 'info');
    }
  }

  // =========================================================================
  // Render: Findings Queue View
  // =========================================================================

  function renderFindingsQueue() {
    if (!DOM.findingsQueueList) return;

    const pending = AppData.audits.filter(a => a.status === 'needs-review');

    if (pending.length === 0) {
      DOM.findingsQueueList.innerHTML = `
        <div class="card" style="padding: 3rem; text-align: center; color: var(--text-muted);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" style="margin: 0 auto 16px;">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <h3 style="color: #ffffff; font-size: 1.125rem;">All Flagged Invoices Have Been Resolved</h3>
          <p style="font-size: 0.8125rem; margin-top: 6px;">There are no unverified contract variances pending human review.</p>
        </div>
      `;
      return;
    }

    DOM.findingsQueueList.innerHTML = pending.map(item => `
      <div class="finding-card ${item.severity === 'critical' ? '' : 'warning-level'}">
        <div class="finding-card-header">
          <div class="finding-title-group">
            <span class="badge ${item.severity === 'critical' ? 'danger-badge' : 'warning-badge'}">
              ${item.severity.toUpperCase()}
            </span>
            <div class="finding-title">${item.vendor} — ${item.flagCategory}</div>
          </div>
          <div class="finding-amount-highlight">+${formatCurrency(item.variance)} Variance</div>
        </div>

        <div class="finding-details-grid">
          <div class="finding-detail-box">
            <h4>Stipulated Contractual Rule</h4>
            <p>${item.clauseCitation}: "${item.clauseText}"</p>
          </div>
          <div class="finding-detail-box">
            <h4>Billed Item vs Mathematical Cap</h4>
            <p>${item.lineItemDesc} billed at ${formatCurrency(item.invoicedAmount)} (Contract Cap: ${formatCurrency(item.expectedAmount)})</p>
          </div>
        </div>

        <div class="finding-action-row">
          <div class="finding-human-disclaimer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="12" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>Review required before dispute initiation</span>
          </div>

          <div style="display: flex; gap: 8px;">
            <button class="btn btn-sm btn-ghost open-diff-btn" data-id="${item.id}">Inspect Full Diff</button>
            <button class="btn btn-sm btn-primary quick-dispute-btn" data-id="${item.id}">Draft Dispute Memo</button>
          </div>
        </div>
      </div>
    `).join('');

    DOM.findingsQueueList.querySelectorAll('.open-diff-btn').forEach(b => {
      b.addEventListener('click', e => openAuditModal(e.currentTarget.dataset.id));
    });

    DOM.findingsQueueList.querySelectorAll('.quick-dispute-btn').forEach(b => {
      b.addEventListener('click', e => {
        const id = e.currentTarget.dataset.id;
        const item = AppData.audits.find(a => a.id === id);
        if (item) {
          item.status = 'disputed';
          showToast(`Dispute memo drafted for ${item.vendor} (${formatCurrency(item.variance)}).`, 'success');
          updateKpiCards();
          renderFindingsQueue();
          renderAlertsStream();
          renderAuditTable();
        }
      });
    });
  }

  // =========================================================================
  // Modal: Audit Inspection & Diff View
  // =========================================================================

  function openAuditModal(auditId) {
    const item = AppData.audits.find(a => a.id === auditId);
    if (!item) return;

    activeAuditModalItem = item;

    if (DOM.modalContractTitle) DOM.modalContractTitle.textContent = `${item.vendor} — ${item.contractTitle}`;
    if (DOM.modalReferenceSubtitle) DOM.modalReferenceSubtitle.textContent = `Invoice #${item.invoiceRef} • Master Agreement #${item.contractId}`;
    if (DOM.modalClauseCitation) DOM.modalClauseCitation.textContent = item.clauseCitation;
    if (DOM.modalClauseText) DOM.modalClauseText.textContent = `"${item.clauseText}"`;
    if (DOM.modalRuleFormula) DOM.modalRuleFormula.textContent = item.ruleFormula;

    if (DOM.modalInvoiceCitation) DOM.modalInvoiceCitation.textContent = `Invoice #${item.invoiceRef} • Line Item`;
    if (DOM.modalLineItemDescription) DOM.modalLineItemDescription.textContent = item.lineItemDesc;
    if (DOM.modalLineItemAmount) DOM.modalLineItemAmount.textContent = formatCurrency(item.invoicedAmount);
    if (DOM.modalAppliedCalculation) DOM.modalAppliedCalculation.textContent = item.appliedCalc;
    
    if (item.variance > 0) {
      if (DOM.modalVarianceAmount) DOM.modalVarianceAmount.textContent = `+${formatCurrency(item.variance)} (${item.variancePercent} over contractual expectation)`;
    } else {
      if (DOM.modalVarianceAmount) DOM.modalVarianceAmount.textContent = `$0.00 (Zero Variance - Verified)`;
    }

    if (DOM.modalAuditTrace) DOM.modalAuditTrace.textContent = item.auditTrace;

    // Severity badge
    if (DOM.modalSeverityBadge) {
      if (item.severity === 'critical') {
        DOM.modalSeverityBadge.className = 'modal-badge danger';
        DOM.modalSeverityBadge.textContent = 'CRITICAL DISCREPANCY';
      } else if (item.severity === 'high') {
        DOM.modalSeverityBadge.className = 'modal-badge danger';
        DOM.modalSeverityBadge.textContent = 'HIGH VARIANCE';
      } else {
        DOM.modalSeverityBadge.className = 'modal-badge positive';
        DOM.modalSeverityBadge.textContent = 'VERIFIED COMPLIANT';
      }
    }

    if (DOM.auditModalBackdrop) {
      DOM.auditModalBackdrop.classList.add('open');
      DOM.auditModalBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  function closeAuditModal() {
    if (DOM.auditModalBackdrop) {
      DOM.auditModalBackdrop.classList.remove('open');
      DOM.auditModalBackdrop.setAttribute('aria-hidden', 'true');
    }
    activeAuditModalItem = null;
  }

  // =========================================================================
  // Modal: Document Upload / Ingestion Simulation
  // =========================================================================

  function openUploadModal() {
    if (DOM.uploadModalBackdrop) {
      DOM.uploadModalBackdrop.classList.add('open');
      DOM.uploadModalBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  function closeUploadModal() {
    if (DOM.uploadModalBackdrop) {
      DOM.uploadModalBackdrop.classList.remove('open');
      DOM.uploadModalBackdrop.setAttribute('aria-hidden', 'true');
    }
  }

  function injectSyntheticAuditScenario(type) {
    closeUploadModal();

    if (type === 'sla') {
      const newAudit = {
        id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
        invoiceRef: 'INV-8831',
        invoiceDate: 'Oct 15, 2026',
        vendor: 'DataCore Cloud Systems',
        contractId: 'MSA-2024-089',
        contractTitle: 'Master Cloud Infrastructure Agreement',
        category: 'sla',
        invoicedAmount: 110000.00,
        expectedAmount: 99000.00,
        variance: 11000.00,
        variancePercent: '+10.0%',
        flagCategory: 'SLA Outage Penalty Omission',
        severity: 'critical',
        status: 'needs-review',
        clauseCitation: 'Clause 9.1 — SLA Downtime Credit Schedule',
        clauseText: 'If monthly availability drops below 99.95%, Client shall receive a 5.0% credit per 0.1% downtime increment.',
        lineItemDesc: 'Primary DB Cluster US-East Outage (1.4 hours uncompensated)',
        appliedCalc: 'Telemetry showed 99.75% uptime. Invoiced full price without applying mandatory 10% outage credit ($11,000.00).',
        ruleFormula: 'Credit = $110,000 * 0.10 = $11,000.00',
        auditTrace: 'Ingestion pipeline simulated. Datadog synthetic monitor confirmed outage match against invoice period.'
      };
      AppData.audits.unshift(newAudit);
      AppData.stats.invoicesReviewed += 1;
      showToast('Simulated Cloud SLA outage invoice ingested and flagged.', 'warning');
    } else if (type === 'escalation') {
      const newAudit = {
        id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
        invoiceRef: 'INV-9022',
        invoiceDate: 'Oct 15, 2026',
        vendor: 'Nexus Enterprise Software',
        contractId: 'MSA-2024-011',
        contractTitle: 'Global ERP License Agreement',
        category: 'escalation',
        invoicedAmount: 96000.00,
        expectedAmount: 88800.00,
        variance: 7200.00,
        variancePercent: '+8.1%',
        flagCategory: 'Premature Price Escalation',
        severity: 'critical',
        status: 'needs-review',
        clauseCitation: 'Clause 4.1 — Rate Escalation Moratorium',
        clauseText: 'Rates shall remain frozen for initial 12 months. Thereafter, annual increases cannot exceed 3%.',
        lineItemDesc: 'Enterprise Core License Renewal (Year 1 Month 8)',
        appliedCalc: 'Vendor applied 8.1% early price increase before contractual 1-year freeze expired.',
        ruleFormula: 'Max_Permitted = $88,800.00 (Current Rate)',
        auditTrace: 'Ingested invoice applied early rate escalation. Flagged for legal team review.'
      };
      AppData.audits.unshift(newAudit);
      AppData.stats.invoicesReviewed += 1;
      showToast('Simulated unauthorized price escalation invoice ingested.', 'warning');
    } else if (type === 'rebate') {
      const newAudit = {
        id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
        invoiceRef: 'INV-4920',
        invoiceDate: 'Oct 15, 2026',
        vendor: 'Apex Logistics & Freight',
        contractId: 'MSA-2023-142',
        contractTitle: 'Global Carrier Services MSA',
        category: 'volume',
        invoicedAmount: 145000.00,
        expectedAmount: 139200.00,
        variance: 5800.00,
        variancePercent: '+4.0%',
        flagCategory: 'Volume Tier Discount Omission',
        severity: 'high',
        status: 'needs-review',
        clauseCitation: 'Clause 14.1 — Volume Rebate Schedule',
        clauseText: '4.0% rebate applies once quarterly freight spend exceeds $250,000 threshold.',
        lineItemDesc: 'Dedicated Regional Logistics Route Consolidation',
        appliedCalc: 'Spend crossed $250,000 threshold; 4% rebate was not credited.',
        ruleFormula: 'Rebate = $145,000 * 0.04 = $5,800.00',
        auditTrace: 'Automated ledger audit detected spend threshold cross without corresponding discount line item.'
      };
      AppData.audits.unshift(newAudit);
      AppData.stats.invoicesReviewed += 1;
      showToast('Simulated missing volume rebate invoice ingested.', 'warning');
    }

    updateKpiCards();
    renderAlertsStream();
    renderAuditTable();
  }

  // =========================================================================
  // Event Listeners & Interactions
  // =========================================================================

  function setupEventListeners() {
    // Top banner dismissal
    if (DOM.dismissBannerBtn) {
      DOM.dismissBannerBtn.addEventListener('click', () => {
        if (DOM.envBanner) DOM.envBanner.classList.add('hidden');
      });
    }

    // Sidebar navigation
    DOM.navItems.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.dataset.view;
        switchView(view);
      });
    });

    // Mobile sidebar toggle
    if (DOM.mobileMenuBtn) {
      DOM.mobileMenuBtn.addEventListener('click', () => {
        if (DOM.sidebar) DOM.sidebar.classList.add('mobile-open');
      });
    }
    if (DOM.sidebarCloseBtn) {
      DOM.sidebarCloseBtn.addEventListener('click', () => {
        if (DOM.sidebar) DOM.sidebar.classList.remove('mobile-open');
      });
    }

    // Status filter control (table)
    if (DOM.statusFilterControl) {
      DOM.statusFilterControl.querySelectorAll('.segment-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          DOM.statusFilterControl.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          activeStatusFilter = e.currentTarget.dataset.status;
          renderAuditTable();
        });
      });
    }

    // Alert category filter chips
    if (DOM.alertCategoryFilters) {
      DOM.alertCategoryFilters.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
          DOM.alertCategoryFilters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
          e.currentTarget.classList.add('active');
          activeAlertFilter = e.currentTarget.dataset.filter;
          renderAlertsStream();
        });
      });
    }

    // Global Search Input
    if (DOM.globalSearchInput) {
      DOM.globalSearchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        if (currentView !== 'dashboard') {
          switchView('dashboard');
        }
        renderAuditTable();
      });
    }

    // Invoice Search Input
    if (DOM.invoiceFilterInput) {
      DOM.invoiceFilterInput.addEventListener('input', () => {
        renderInvoicesList();
      });
    }

    // Keyboard shortcut for search (Cmd+K / Ctrl+K)
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (DOM.globalSearchInput) {
          DOM.globalSearchInput.focus();
          DOM.globalSearchInput.select();
        }
      }
    });

    // Modals Close
    if (DOM.modalCloseBtn) {
      DOM.modalCloseBtn.addEventListener('click', closeAuditModal);
    }
    if (DOM.auditModalBackdrop) {
      DOM.auditModalBackdrop.addEventListener('click', (e) => {
        if (e.target === DOM.auditModalBackdrop) closeAuditModal();
      });
    }
    if (DOM.uploadModalCloseBtn) {
      DOM.uploadModalCloseBtn.addEventListener('click', closeUploadModal);
    }
    if (DOM.uploadModalBackdrop) {
      DOM.uploadModalBackdrop.addEventListener('click', (e) => {
        if (e.target === DOM.uploadModalBackdrop) closeUploadModal();
      });
    }

    // Modal Action: Approve as Permitted Exception
    if (DOM.btnApproveException) {
      DOM.btnApproveException.addEventListener('click', () => {
        if (activeAuditModalItem) {
          activeAuditModalItem.status = 'verified';
          activeAuditModalItem.flagCategory = 'Approved Exception (Auditor Confirmed)';
          showToast(`Invoice #${activeAuditModalItem.invoiceRef} approved as an authorized contract exception.`, 'success');
          
          // Sync with SQLite backend
          fetch(`${API_BASE_URL}/api/audits/${activeAuditModalItem.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: activeAuditModalItem.status,
              flagCategory: activeAuditModalItem.flagCategory
            })
          }).catch(err => console.warn('Audit status sync to backend deferred:', err));

          closeAuditModal();
          updateKpiCards();
          renderAlertsStream();
          renderAuditTable();
          if (currentView === 'findings') renderFindingsQueue();
        }
      });
    }

    // Modal Action: Confirm Discrepancy & Generate Dispute Memo
    if (DOM.btnDraftDispute) {
      DOM.btnDraftDispute.addEventListener('click', () => {
        if (activeAuditModalItem) {
          activeAuditModalItem.status = 'disputed';
          showToast(`Discrepancy confirmed. Generated formal legal dispute memo for ${activeAuditModalItem.vendor} (${formatCurrency(activeAuditModalItem.variance)}).`, 'success');

          // Sync with SQLite backend
          fetch(`${API_BASE_URL}/api/audits/${activeAuditModalItem.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: activeAuditModalItem.status,
              flagCategory: activeAuditModalItem.flagCategory
            })
          }).catch(err => console.warn('Audit status sync to backend deferred:', err));

          closeAuditModal();
          updateKpiCards();
          renderAlertsStream();
          renderAuditTable();
          if (currentView === 'findings') renderFindingsQueue();
        }
      });
    }

    // Header Action: Simulate Inbound Batch
    if (DOM.simulateBatchBtn) {
      DOM.simulateBatchBtn.addEventListener('click', () => {
        showToast('Simulating batch ingestion of 12 inbound invoices from NetSuite AP...', 'info');
        setTimeout(() => {
          AppData.stats.invoicesReviewed += 12;
          updateKpiCards();
          showToast('Batch reconciliation complete: 11 invoices verified, 1 new variance flagged.', 'success');
        }, 800);
      });
    }

    // Header Action: Upload / Ingest
    if (DOM.newAuditUploadBtn) {
      DOM.newAuditUploadBtn.addEventListener('click', openUploadModal);
    }
    if (DOM.addContractBtn) {
      DOM.addContractBtn.addEventListener('click', openUploadModal);
    }

    // Demo Scenarios Buttons
    if (DOM.scenarioSlaBreach) {
      DOM.scenarioSlaBreach.addEventListener('click', () => injectSyntheticAuditScenario('sla'));
    }
    if (DOM.scenarioEscalation) {
      DOM.scenarioEscalation.addEventListener('click', () => injectSyntheticAuditScenario('escalation'));
    }
    if (DOM.scenarioRebate) {
      DOM.scenarioRebate.addEventListener('click', () => injectSyntheticAuditScenario('rebate'));
    }
    if (DOM.demoDropzone) {
      DOM.demoDropzone.addEventListener('click', () => {
        injectSyntheticAuditScenario('escalation');
      });
    }

    // Export CSV Mock
    if (DOM.exportAuditSummaryBtn) {
      DOM.exportAuditSummaryBtn.addEventListener('click', () => {
        showToast('Generated audit reconciliation report (CSV) for FinOps export.', 'success');
      });
    }

    // Save Rules in Settings
    if (DOM.saveRulesBtn) {
      DOM.saveRulesBtn.addEventListener('click', () => {
        showToast('Audit sensitivity thresholds and compliance policies saved successfully.', 'success');
      });
    }

    // =======================================================================
    // Invoice Checker Engine Event Listeners
    // =======================================================================

    // Toggle / Expand Invoice Checker Card
    if (DOM.btnToggleInvoiceChecker) {
      DOM.btnToggleInvoiceChecker.addEventListener('click', () => {
        toggleInvoiceChecker();
      });
    }

    if (DOM.btnCloseInvoiceChecker) {
      DOM.btnCloseInvoiceChecker.addEventListener('click', () => {
        toggleInvoiceChecker(false);
      });
    }

    // Invoice Checker Form Submission
    if (DOM.invoiceCheckerForm) {
      DOM.invoiceCheckerForm.addEventListener('submit', (e) => {
        handleCheckInvoice(e);
      });
    }

    if (DOM.btnCheckInvoice) {
      DOM.btnCheckInvoice.addEventListener('click', (e) => {
        handleCheckInvoice(e);
      });
    }

    // Reset Form
    if (DOM.btnResetCheckerForm) {
      DOM.btnResetCheckerForm.addEventListener('click', resetCheckerForm);
    }

    // Demo Scenario Quick-Fill Chips
    if (DOM.presetDiscrepancy) {
      DOM.presetDiscrepancy.addEventListener('click', () => loadDemoPreset('discrepancy'));
    }
    if (DOM.presetCompliant) {
      DOM.presetCompliant.addEventListener('click', () => loadDemoPreset('compliant'));
    }
    if (DOM.presetUnderBilling) {
      DOM.presetUnderBilling.addEventListener('click', () => loadDemoPreset('underbilling'));
    }

    // Real-Time Validation Error Dismissal on Typing
    ['invVendorName', 'invInvoiceNumber', 'invContractRef', 'invContractAmount', 'invInvoiceAmount'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          el.classList.remove('is-invalid');
          const group = el.closest('.form-group');
          if (group) group.classList.remove('has-error');
        });
      }
    });

    // KPI Card 2 shortcut to Invoices Reviewed
    if (DOM.kpiCardInvoicesReviewed) {
      DOM.kpiCardInvoicesReviewed.addEventListener('click', () => {
        switchView('invoices');
      });
    }
  }

  // =========================================================================
  // App Initialization
  // =========================================================================

  function init() {
    updateKpiCards();
    renderAlertsStream();
    renderAuditTable();
    renderInvoicesList();
    setupEventListeners();

    // Sync with SQLite Backend REST API
    loadBackendData();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

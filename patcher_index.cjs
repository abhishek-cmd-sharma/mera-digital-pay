const fs = require('fs');

function patch() {
    let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

    // 1. Replace empty arrays in map with dummy arrays [1,2,3,4,5] so it renders rows.
    // E.g. {[].map((i: any) => (
    content = content.replace(/\{\[\]\.map\(/g, '{[1,2,3,4,5].map(');

    // 2. Fix the Dashboard icons. The icons fallback to `Layers` because the image assets fail to load.
    // Let's replace the `icon_` imports with Lucide icons in the summary arrays.
    
    // We will just do a string replace for the icon fields in walletTxnSummary and walletCommissionSummary.
    content = content.replace('icon_aeps_withdrawal', 'Fingerprint');
    content = content.replace('icon_aadhar_pay', 'Fingerprint');
    content = content.replace('icon_ppi_dmt', 'Send');
    content = content.replace('icon_postpaid', 'Smartphone');
    content = content.replace('icon_payout_neft', 'Banknote');
    content = content.replace('icon_pan_card_apply', 'CreditCard');
    content = content.replace('icon_m_atm', 'CreditCard');
    content = content.replace('icon_irctc_agent', 'Plane');
    content = content.replace('icon_cms_airtel', 'ShieldCheck');
    content = content.replace('icon_dish_tv_dth', 'Tv');
    content = content.replace('icon_airtel', 'Smartphone');
    content = content.replace('icon_nsdl_account_open', 'UserPlus');
    content = content.replace('icon_bus_booking', 'Plane');
    content = content.replace('icon_flight_booking', 'Plane');
    content = content.replace('icon_balance_enquiry', 'Landmark');
    content = content.replace('icon_payout_imps', 'Wallet');
    content = content.replace('icon_mini_statement', 'FileText');
    content = content.replace('icon_electricity', 'Zap');
    content = content.replace('icon_credit_card_payment', 'CreditCard');
    content = content.replace('icon_cash_deposit', 'Wallet');
    
    // Since there are multiple occurrences of these variables, we will use a global regex replacement for each.
    const replacements = {
        'icon_aeps_withdrawal': 'Fingerprint',
        'icon_aadhar_pay': 'Fingerprint',
        'icon_ppi_dmt': 'Send',
        'icon_postpaid': 'Smartphone',
        'icon_payout_neft': 'Banknote',
        'icon_pan_card_apply': 'CreditCard',
        'icon_m_atm': 'CreditCard',
        'icon_irctc_agent': 'Plane',
        'icon_cms_airtel': 'ShieldCheck',
        'icon_dish_tv_dth': 'Tv',
        'icon_airtel': 'Smartphone',
        'icon_nsdl_account_open': 'UserPlus',
        'icon_bus_booking': 'Plane',
        'icon_flight_booking': 'Plane',
        'icon_balance_enquiry': 'Landmark',
        'icon_payout_imps': 'Wallet',
        'icon_mini_statement': 'FileText',
        'icon_electricity': 'Zap',
        'icon_credit_card_payment': 'CreditCard',
        'icon_cash_deposit': 'Wallet'
    };

    for (const [key, value] of Object.entries(replacements)) {
        const regex = new RegExp(key, 'g');
        content = content.replace(regex, value);
    }
    
    // We also need to add Zap to the lucide-react import
    if (!content.includes('Zap,')) {
        content = content.replace('LogOut,', 'LogOut, Zap,');
    }

    fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', content);
    console.log("Patch successfully applied.");
}

patch();

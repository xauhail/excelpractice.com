/**
 * Dodo Payments Client Integration
 * Handles test/live mode, hosted checkout sessions, overlay triggers, and local license unlock.
 */

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  badge?: string;
  popular?: boolean;
  dodoProductId: string;
  features: string[];
  ctaText: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Starter Monthly',
    tagline: 'Ideal for rapid interview prep & skill brushing',
    price: '$9',
    period: '/ month',
    dodoProductId: 'pdt_starter_monthly',
    features: [
      'Access to 80+ interactive spreadsheet exercises',
      'Instant automated formula grader & feedback',
      'All 10 curriculum tracks unlocked',
      'Downloadable practice datasets (XLSX)',
      'Community forum & support access',
      'Cancel anytime with 1 click',
    ],
    ctaText: 'Start 7-Day Free Trial',
  },
  {
    id: 'annual',
    name: 'Pro Career Pass',
    tagline: 'Most Popular: Master Excel and boost your salary',
    price: '$49',
    period: '/ year',
    badge: 'SAVE 55%',
    popular: true,
    dodoProductId: 'pdt_pro_annual',
    features: [
      'Everything in Starter Monthly',
      'Verifiable LinkedIn Certificate of Completion',
      'Realistic Investment Banking & Big 4 Interview Tests',
      'Keyboard Shortcut Drill Simulator',
      'Lifetime updates for all 2026/2027 modules',
      'Priority 1-on-1 formula debugging support',
      '30-Day 100% Money-Back Guarantee',
    ],
    ctaText: 'Get Pro Access Now',
  },
  {
    id: 'lifetime',
    name: 'Lifetime VIP',
    tagline: 'One-time payment. Forever access to everything.',
    price: '$89',
    period: 'one-time',
    badge: 'BEST VALUE',
    dodoProductId: 'pdt_lifetime_vip',
    features: [
      'Lifetime access to all current and future tracks',
      'Unlimited Certificate generations',
      'Exclusive Python for Excel & Power Query bonus tracks',
      'VIP Discord Community role',
      'All downloadable corporate templates & models',
      'Never pay a subscription fee again',
    ],
    ctaText: 'Claim Lifetime Access',
  },
];

export interface DodoConfig {
  mode: 'test' | 'live';
  testCheckoutUrl: string;
  liveCheckoutUrl: string;
}

export const DODO_CONFIG: DodoConfig = {
  mode: 'test',
  testCheckoutUrl: 'https://test.dodopayments.com/buy',
  liveCheckoutUrl: 'https://checkout.dodopayments.com/buy',
};

/**
 * Trigger Dodo Payments checkout overlay or fallback to checkout URL
 */
export function openDodoCheckout(productId: string, userEmail?: string): void {
  // Check if Dodo SDK is loaded on window
  const w = window as any;
  const isTest = DODO_CONFIG.mode === 'test';
  const checkoutBase = isTest ? DODO_CONFIG.testCheckoutUrl : DODO_CONFIG.liveCheckoutUrl;
  const targetUrl = `${checkoutBase}?product_id=${productId}${userEmail ? `&email=${encodeURIComponent(userEmail)}` : ''}&return_url=${encodeURIComponent(window.location.origin + '/checkout/success?session_id=demo_' + Date.now())}`;

  if (w.DodoPaymentsCheckout?.DodoPayments?.Checkout) {
    try {
      w.DodoPaymentsCheckout.DodoPayments.Checkout.open({
        checkoutUrl: targetUrl,
      });
      return;
    } catch (e) {
      console.warn('Overlay launch failed, redirecting to checkout URL', e);
    }
  }

  // Fallback to direct redirect
  window.location.href = targetUrl;
}

/**
 * Check if the user has unlocked Pro status locally
 */
export function isUserPro(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('excelpractice_user_pro') === 'true';
  } catch {
    return false;
  }
}

/**
 * Set user pro access
 */
export function setUserPro(status: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('excelpractice_user_pro', status ? 'true' : 'false');
  } catch (e) {
    console.error(e);
  }
}

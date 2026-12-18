// Local campaign configuration. The shape is intentionally backend-friendly so
// approved campaigns can be moved to an admin/API source later without changing
// the SeasonalPromotion component.
export const seasonalCampaigns = {
  christmas: {
    enabled: true,
    theme: 'christmas',
    campaignName: 'Christmas & New Year Special',
    badgeKey: 'seasonalBadgeChristmas',
    headingKey: 'seasonalHeadingChristmas',
    accentHeadingKey: 'seasonalAccentChristmas',
    descriptionKey: 'seasonalDescriptionChristmas',
    discountPercentage: 20,
    discountLabelKey: 'seasonalDiscountLabel',
    supportingTextKey: 'seasonalSupportingText',
    countdownHeadingKey: 'seasonalCountdownHeading',
    eligibleProductIds: ['mobixa', 'dineflow', 'exxplan', 'gymora', 'pharmacare', 'buildtrack'],
    // Demonstration dates pending management approval. The ISO offsets preserve
    // the intended Asia/Colombo schedule regardless of the visitor's locale.
    startDate: '2026-12-15T00:00:00+05:30',
    endDate: '2027-01-07T23:59:59+05:30',
    animationEnabled: true,
    primaryCtaKey: 'seasonalExploreOffers',
    secondaryCtaKey: 'seasonalContactSales',
    footerKey: 'seasonalFooter',
  },
  newYear: {
    enabled: false,
    theme: 'new-year',
    campaignName: 'New Year 2027 Exclusive Offers',
    badgeKey: 'seasonalBadgeNewYear',
    headingKey: 'seasonalHeadingNewYear',
    accentHeadingKey: 'seasonalAccentNewYear',
    descriptionKey: 'seasonalDescriptionNewYear',
    discountPercentage: 25,
    discountLabelKey: 'seasonalDiscountLabel',
    supportingTextKey: 'seasonalSupportingText',
    countdownHeadingKey: 'seasonalCountdownHeading',
    eligibleProductIds: ['mobixa', 'dineflow', 'exxplan', 'gymora', 'pharmacare', 'buildtrack'],
    startDate: '2026-12-26T00:00:00+05:30',
    endDate: '2027-01-31T23:59:59+05:30',
    animationEnabled: true,
    primaryCtaKey: 'seasonalExploreOffers',
    secondaryCtaKey: 'seasonalContactSales',
    footerKey: 'seasonalFooter',
  },
  general: {
    enabled: false,
    theme: 'general',
    campaignName: 'Raxwo Promotion',
    badgeKey: 'seasonalBadgeGeneral',
    headingKey: 'seasonalHeadingGeneral',
    accentHeadingKey: 'seasonalAccentGeneral',
    descriptionKey: 'seasonalDescriptionGeneral',
    discountPercentage: 15,
    discountLabelKey: 'seasonalDiscountLabel',
    supportingTextKey: 'seasonalSupportingText',
    countdownHeadingKey: 'seasonalCountdownHeading',
    eligibleProductIds: [],
    startDate: '2027-02-01T00:00:00+05:30',
    endDate: '2027-02-28T23:59:59+05:30',
    animationEnabled: false,
    primaryCtaKey: 'seasonalExploreOffers',
    secondaryCtaKey: 'seasonalContactSales',
    footerKey: 'seasonalFooter',
  },
};

export const activeSeasonalCampaign = seasonalCampaigns.christmas;

export function getSeasonalCampaign(settings) {
  if (!settings) return activeSeasonalCampaign;
  const preset = Object.values(seasonalCampaigns).find(campaign => campaign.theme === settings.theme);
  return { ...activeSeasonalCampaign, ...preset, ...settings };
}

export async function fetchSeasonalPromotion(signal) {
  const response = await fetch('/api/seasonal-promotion', { signal });
  if (!response.ok) throw new Error('Could not load the homepage offer settings.');
  const { settings } = await response.json();
  return settings;
}

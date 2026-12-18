const themes = ['christmas', 'new-year', 'general'];
const textLimits = {
  badgeKey: 100, headingKey: 120, accentHeadingKey: 120, descriptionKey: 1000,
  discountLabelKey: 80, discountSuffix: 25, supportingTextKey: 200, countdownHeadingKey: 100,
  seasonalDays: 35, seasonalHours: 35, seasonalMinutes: 35, seasonalSeconds: 35,
  primaryCtaKey: 60, secondaryCtaKey: 60, footerKey: 200, seasonalTerms: 100,
};

function validateSeasonalPromotion(body) {
  const { enabled, theme, animationEnabled, showCountdown, discountPercentage, startDate, endDate, copy } = body ?? {};
  if (![enabled, animationEnabled, showCountdown].every(value => typeof value === 'boolean') || !themes.includes(theme)) {
    throw new Error('Choose valid banner display settings.');
  }
  if (!Number.isInteger(discountPercentage) || discountPercentage < 0 || discountPercentage > 100) {
    throw new Error('Enter a discount from 0 to 100.');
  }
  const datePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/;
  if (![startDate, endDate].every(value => typeof value === 'string' && datePattern.test(value) && Number.isFinite(Date.parse(value))) ||
      Date.parse(endDate) <= Date.parse(startDate)) {
    throw new Error('The end date must be after the start date.');
  }
  const safeCopy = {};
  for (const [key, limit] of Object.entries(textLimits)) {
    const value = copy?.[key] ?? '';
    if (typeof value !== 'string' || value.trim().length > limit) throw new Error(`Banner text is limited to ${limit} characters for this field.`);
    if (value.trim()) safeCopy[key] = value.trim();
  }
  return {
    enabled, theme, animationEnabled, showCountdown, discountPercentage, startDate, endDate,
    copy: safeCopy,
  };
}

module.exports = { validateSeasonalPromotion };

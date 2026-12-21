export function plansForProduct(plans, productId) {
  return plans.filter(plan => !plan.productId || plan.productId === productId);
}

const featureKey = label => label.trim().replace(/\s+/g, ' ').toLowerCase();

export function togglePlanFeature(value, label) {
  const lines = value.split(/\r?\n/).filter(line => line.trim());
  const key = featureKey(label);
  return (lines.some(line => featureKey(line) === key)
    ? lines.filter(line => featureKey(line) !== key)
    : [...lines, label]).join('\n');
}

export function comparePlanFeatures(plans, baselineFeatures = []) {
  const sets = plans.map(plan => new Map(plan.features.map(label => [featureKey(label), label.trim()])));
  const labels = new Map();
  for (const label of baselineFeatures) {
    const key = featureKey(label);
    if (key && !labels.has(key)) labels.set(key, label.trim());
  }
  for (const features of sets) {
    for (const [key, label] of features) {
      if (key && !labels.has(key)) labels.set(key, label);
    }
  }
  return [...labels].map(([key, label]) => ({ label, included: sets.map(features => features.has(key)) }));
}

// Turns the result of CartContext.addMany into readable lines for an Alert.
export function describeAddResults(results) {
  const lines = [];
  results.forEach((r) => {
    const name = r.name || r.productId;
    if (r.status === 'added') lines.push(`+ ${r.added} x ${name}`);
    else if (r.status === 'capped') lines.push(`+ ${r.added} x ${name} (stock limit - you asked for ${r.requested})`);
    else if (r.status === 'maxed') lines.push(`- ${name}: the maximum available is already in your cart`);
    else if (r.status === 'out-of-stock') lines.push(`- ${name}: out of stock, not added`);
    else lines.push(`- ${name}: not available in the store, not added`);
  });
  return lines.join('\n');
}

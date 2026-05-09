module.exports = (template, item) => {
  let output = template;
  output = output.replace(/{{ID}}/g, item.id);
  output = output.replace(/{{NAME}}/g, item.name);
  output = output.replace(/{{PRICE}}/g, item.price);
  output = output.replace(/{{CATEGORY}}/g, item.category);
  output = output.replace(/{{CATEGORY_EMOJI}}/g, getCategoryEmoji(item.category));
  output = output.replace(/{{DESCRIPTION}}/g, item.description);
  output = output.replace(/{{SELLER}}/g, item.seller);
  return output;
};

function getCategoryEmoji(category) {
  const emojiMap = {
    'Electronics': '📱',
    'Clothing': '👕',
    'Accessories': '👜',
    'Jewelry': '💍',
    'Footwear': '👟',
    'Books': '📚',
    'Sports': '⚽',
    'Beauty': '💄',
    'Furniture': '🪑',
    'Toys': '🧸',
    'Food': '🍔',
    'Other': '📦',
    'Collectibles': '🎯',
    'Instruments': '🎸',
    'Fitness': '💪',
    'Travel': '✈️'
  };
  
  return emojiMap[category] || '📦';
}
export const departments = ['Men', 'Women', 'Kids'];
// These are the four top-level shopping edits shown in the department mega menus.
export const subcategories = {
    Men: ['Formal', 'Casual', 'Sportswear', 'Occasion'],
    Women: ['Formal', 'Casual', 'Sportswear', 'Occasion'],
    Kids: ['Formal', 'Casual', 'Sportswear', 'Occasion'],
};
export function getSubcategories(department) {
    return subcategories[department] || subcategories.Men;
}
export function inferSubcategory(product) {
    if (product.subCategory)
        return product.subCategory;
    const value = `${product.category || ''} ${product.name || ''}`.toLowerCase();
    if (/school|uniform/.test(value))
        return 'Formal';
    if (/oxford|derby|monk|brogue|mary jane|pump|heel|slingback|formal/.test(value))
        return 'Formal';
    if (/sport|trainer|running|sneaker/.test(value))
        return 'Sportswear';
    if (/occasion|ceremony|wedding|party/.test(value))
        return 'Occasion';
    return 'Casual';
}

/* Sự kiện chuột: chọn danh mục sản phẩm =========================================================== */

mouse
    .hand('click')
    .where('#products .body .tab-content .tab-content-items .items')
    .do(function () {
        const groupName = $(this).attr('name');
        driver.on('userChoiceGroupProducts', { groups: groupName });
    });



mouse
    .hand('click')
    .where('#products .add-cart')
    .do(function () {
        const item = $(this).closest('.products-list-item').find('.name');
        const group = $(this).closest('.items').attr('name');
        const result = driver.on('userBuyProduct', { group, itemID: Number(item.attr('id')), quantity: 1 });
        if (result && result.ok) $(this).text('Bought');
        else if (result) window.alert(result.code || 'Purchase failed');
    });

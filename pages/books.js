function SellBook(btn)
{
    var row = btn.closest('tr');
    var qtyEl = row.querySelector('.qty');
    var statusEl = row.querySelector('.status');
    var qty = parseInt(qtyEl.textContent);
    var bookName = row.cells[1].textContent.replace('📖', '').trim();
    if (qty > 0)
    {
        qty = qty - 1;
        qtyEl.textContent = qty;
        if (qty == 0)
        {
            statusEl.textContent = 'Out of Stock';
            btn.disabled = true;
            btn.textContent = 'Out of Stock';
        }
        window.location.href = 'order.html?book=' + encodeURIComponent(bookName);
    }
}


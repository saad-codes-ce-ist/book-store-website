function BuyBook(btn)
{
    var row = btn.closest('tr');
    var qtyEl = row.querySelector('.qty');
    var statusEl = row.querySelector('.status');
    var qty = parseInt(qtyEl.textContent);

    if(qty>0)
    {
        qty = qty - 1;
        qtyEl.textContent = qty;
        
        if(qty==0)
        {
            statusEl.textContent = 'Out of Stock';
            btn.disabled = true;
            btn.textContent = 'Out of Stock';
        }
        else{
            btn.textContent = 'Buy Now';
            alert('Book Bought Successfully!');
        }
    }
}
       
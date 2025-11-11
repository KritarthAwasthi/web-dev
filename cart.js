function renderCart() {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            let table = "<tr><th>Book Name</th><th>Price</th><th>Quantity</th><th>Total</th></tr>";
            let total = 0;
            for (let i=0; i<cart.length; ++i) {
                let rowTotal = cart[i].qty * cart[i].price;
                table += "<tr><td>" + cart[i].name + "</td><td>$" + cart[i].price.toFixed(2) + "</td><td>" + cart[i].qty + "</td><td>$" + rowTotal.toFixed(2) + "</td></tr>";
                total += rowTotal;
            }
            if (cart.length > 0) {
                table += "<tr><td colspan='3' style='text-align: right; font-weight: bold;'> Grand Total</td><td><b>$" + total.toFixed(2) + "</b></td></tr>";
            }
            document.getElementById("cart-body").innerHTML = (cart.length > 0) ? table : "<tr><td colspan='4' style='text-align:center;font-size:1.2em;'>Cart Empty</td></tr>";
        }
        function clearCart() {
            localStorage.removeItem('cart');
            renderCart();
        }
        window.onload = renderCart;
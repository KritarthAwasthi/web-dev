function addToCart(name, price) {
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            let found = false;
            for (let i=0; i<cart.length; ++i) {
                if (cart[i].name == name) {
                    cart[i].qty += 1;
                    found = true;
                    break;
                }
            }
            if (!found) {
                cart.push({name: name, price: price, qty: 1});
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            alert(name + " added to cart!");
        }
// بيانات القصص
const products = [
    {
        id: 1,
        title: "رحلة إلى القمر",
        description: "قصة خيال علمي مشوقة للأطفال تأخذهم في مغامرة فضائية",
        fullDescription: "انطلق في مغامرة فضائية مثيرة مع بطلنا الصغير الذي يحلم بزيارة القمر! في هذه القصة المشوقة، ستكتشف أسرار الفضاء الخارجي، وتتعرف على الكواكب والنجوم، وتعيش تجربة لا تُنسى مليئة بالمفاجآت والاكتشافات. قصة خيال علمي مُصممة خصيصاً للأطفال لتنمية خيالهم وحبهم للعلوم والاستكشاف. مع رسومات جميلة ولغة سهلة ومشوقة تجعل القراءة متعة حقيقية.",
        price: "45",
        priceValue: 45,
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=800&fit=crop"
    },
    {
        id: 2,
        title: "سر الغابة المسحورة",
        description: "قصة مغامرات مليئة بالإثارة والألغاز",
        fullDescription: "ادخل إلى عالم الغابة المسحورة حيث الأشجار تتكلم والحيوانات تتحاور! تابع مغامرة مجموعة من الأصدقاء الشجعان وهم يحاولون حل لغز الغابة القديم. قصة مليئة بالإثارة والتشويق، تعلم قيم الصداقة والشجاعة والعمل الجماعي. كل صفحة تأخذك في رحلة جديدة مليئة بالمفاجآت والألغاز التي ستجعلك لا تستطيع التوقف عن القراءة حتى النهاية!",
        price: "35",
        priceValue: 35,
        image: "https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=600&h=800&fit=crop"
    },
    {
        id: 3,
        title: "حكايات جدتي",
        description: "مجموعة قصص تراثية عربية أصيلة",
        fullDescription: "استمتع بأجمل القصص التراثية العربية التي كانت جداتنا يروينها لنا! مجموعة رائعة من الحكايات الأصيلة التي تحمل الحكمة والعبرة، وتنقل لنا تراث أجدادنا العظيم. قصص عن الشجاعة، الكرم، الأمانة، والقيم الأخلاقية النبيلة. كل قصة تأخذك في رحلة عبر الزمن إلى عالم الماضي الجميل، حيث البساطة والحكمة والمحبة. كتاب مثالي للعائلة بأكملها، يجمع الأجيال ويحفظ التراث.",
        price: "50",
        priceValue: 50,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=800&fit=crop"
    }
];

// الحصول على معلومات منتج بواسطة ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// الحصول على السلة من localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// حفظ السلة في localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// تحديث عدد المنتجات في أيقونة السلة
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// إضافة منتج إلى السلة
function addToCart(productId) {
    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId: productId,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    // إظهار رسالة نجاح
    showNotification('تمت إضافة القصة إلى السلة بنجاح! ✅');
}

// عرض إشعار
function showNotification(message) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 50%;
        transform: translateX(50%);
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        font-weight: 600;
        animation: slideDown 0.3s ease-out;
    `;
    notification.textContent = message;

    // إضافة الأنيميشن
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // إضافة الإشعار إلى الصفحة
    document.body.appendChild(notification);

    // إزالة الإشعار بعد 3 ثواني
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease-out reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// الانتقال إلى صفحة التفاصيل
function viewDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// تحديث عدد السلة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

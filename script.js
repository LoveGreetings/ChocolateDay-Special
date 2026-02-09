// 100 Chocolate Varieties with Images and Love Messages
const chocolateVarieties = [
    { name: 'Dark Chocolate', image: 'https://images.unsplash.com/photo-1599599810964-93bec64c7f05?w=300&h=300&fit=crop', emoji: '🍫', msg: 'Dark as my love for you - deep, rich, and endless. 🖤' },
    { name: 'Milk Chocolate', image: 'https://images.unsplash.com/photo-1578354722642-31bed7e85bff?w=300&h=300&fit=crop', emoji: '🍫', msg: 'Smooth and creamy, just like our sweetest moments together. 💕' },
    { name: 'White Chocolate', image: 'https://images.unsplash.com/photo-1599599810768-55d3ab8eb3e5?w=300&h=300&fit=crop', emoji: '🤍', msg: 'Pure and lovely, like the innocence of our love. ✨' },
    { name: 'Strawberry Delight', image: 'https://images.unsplash.com/photo-1599599810470-e8b1a3c8fbcd?w=300&h=300&fit=crop', emoji: '🍓', msg: 'Red as the love in my heart for you, sweetheart. 🍓' },
    { name: 'Hazelnut Heaven', image: 'https://images.unsplash.com/photo-1599599810469-e8b1a3c8fbcd?w=300&h=300&fit=crop', emoji: '🌰', msg: 'A taste of heaven, which is what it feels like to love you. 💫' },
    { name: 'Almond Joy', image: 'https://images.unsplash.com/photo-1575852376409-715d11acbd20?w=300&h=300&fit=crop', emoji: '🥜', msg: 'You bring me almond joy every single day with your smile. 😊' },
    { name: 'Mint Chocolate', image: 'https://images.unsplash.com/photo-1599599810727-8f3bbb65e9d8?w=300&h=300&fit=crop', emoji: '🌿', msg: 'Refreshing as your love, cooling my heart when it\'s on fire. 🌿' },
    { name: 'Coffee Chocolate', image: 'https://images.unsplash.com/photo-1599599810850-8d1d0c1ef5e5?w=300&h=300&fit=crop', emoji: '☕', msg: 'You wake me up like coffee and warm me like chocolate. ☕' },
    { name: 'Caramel Bliss', image: 'https://images.unsplash.com/photo-1599599810977-9e288399c3f1?w=300&h=300&fit=crop', emoji: '🍮', msg: 'Caramel smooth and blissfully sweet, like being with you. 🎀' },
    { name: 'Truffle Paradise', image: 'https://images.unsplash.com/photo-1578354722642-31bed7e85b97?w=300&h=300&fit=crop', emoji: '👑', msg: 'Heavenly truffles for a heavenly love like ours. 👑' },
    { name: 'Sea Salt Chocolate', image: 'https://images.unsplash.com/photo-1599599810845-72c57e2df9e2?w=300&h=300&fit=crop', emoji: '🌊', msg: 'Sweet to the core, with depths to explore forever. 🌊' },
    { name: 'Raspberry Dream', image: 'https://images.unsplash.com/photo-1599599810980-3db8de9f0e2b?w=300&h=300&fit=crop', emoji: '🫐', msg: 'A dream come true is being with you every day. 🫐' },
    { name: 'Orange Zest', image: 'https://images.unsplash.com/photo-1599599811117-8dd3b5f0b7a0?w=300&h=300&fit=crop', emoji: '🍊', msg: 'Bright and energizing, you light up my world. ✨' },
    { name: 'Coconut Paradise', image: 'https://images.unsplash.com/photo-1599599812335-7b8a0e3b5e5f?w=300&h=300&fit=crop', emoji: '🥥', msg: 'Paradise is any place where you are. 🥥' },
    { name: 'Vanilla Bean', image: 'https://images.unsplash.com/photo-1599599813555-6f9c7c1b4e5e?w=300&h=300&fit=crop', emoji: '🤍', msg: 'Classic and timeless, just like our love. 🤍' },
    { name: 'Lavender Dream', image: 'https://images.unsplash.com/photo-1599599814774-7f5c7c1b4e5d?w=300&h=300&fit=crop', emoji: '💜', msg: 'Dreamy and calming, you\'re my peace. 💜' },
    { name: 'Rose Petals', image: 'https://images.unsplash.com/photo-1599599815993-7f5c7c1b4e5c?w=300&h=300&fit=crop', emoji: '🌹', msg: 'Delicate as rose petals, precious as your love. 🌹' },
    { name: 'Spiced Chocolate', image: 'https://images.unsplash.com/photo-1599599816112-7f5c7c1b4e5b?w=300&h=300&fit=crop', emoji: '🌶️', msg: 'Spiced with excitement, life is thrilling with you. 🌶️' },
    { name: 'Honey Chocolate', image: 'https://images.unsplash.com/photo-1599599816231-7f5c7c1b4e5a?w=300&h=300&fit=crop', emoji: '🍯', msg: 'Sweet as honey, that\'s how I feel about you. 🍯' },
    { name: 'Chili Chocolate', image: 'https://images.unsplash.com/photo-1599599816350-7f5c7c1b4e59?w=300&h=300&fit=crop', emoji: '🔥', msg: 'Hot and spicy, you make my heart race. 🔥' },
    { name: 'Pistachio Delight', image: 'https://images.unsplash.com/photo-1599599816469-7f5c7c1b4e58?w=300&h=300&fit=crop', emoji: '💚', msg: 'A delightful surprise, just like falling for you. 💚' },
    { name: 'Macadamia Nut', image: 'https://images.unsplash.com/photo-1599599816588-7f5c7c1b4e57?w=300&h=300&fit=crop', emoji: '🥜', msg: 'Nutty about you, forever and always. 🥜' },
    { name: 'Peanut Butter Cup', image: 'https://images.unsplash.com/photo-1599599816707-7f5c7c1b4e56?w=300&h=300&fit=crop', emoji: '🤎', msg: 'We\'re the perfect combo, like peanut butter and chocolate. 🤎' },
    { name: 'Wafer Crisp', image: 'https://images.unsplash.com/photo-1599599816826-7f5c7c1b4e55?w=300&h=300&fit=crop', emoji: '✨', msg: 'Crispy texture, smooth filling - you\'re layered perfection. ✨' },
    { name: 'Nougat Nugget', image: 'https://images.unsplash.com/photo-1599599816945-7f5c7c1b4e54?w=300&h=300&fit=crop', emoji: '💛', msg: 'A nugget of pure joy, that\'s what you are to me. 💛' },
    { name: 'Liqueur Chocolate', image: 'https://images.unsplash.com/photo-1599599817064-7f5c7c1b4e53?w=300&h=300&fit=crop', emoji: '🍷', msg: 'Intoxicating love, I\'m drunk on you. 🍷' },
    { name: 'Bourbon Chocolate', image: 'https://images.unsplash.com/photo-1599599817183-7f5c7c1b4e52?w=300&h=300&fit=crop', emoji: '🥃', msg: 'Aged to perfection, like our love getting better with time. 🥃' },
    { name: 'Rum Raisin', image: 'https://images.unsplash.com/photo-1599599817302-7f5c7c1b4e51?w=300&h=300&fit=crop', emoji: '☺️', msg: 'Rich and exotic, you complete my soul. ☺️' },
    { name: 'Cherry Cordial', image: 'https://images.unsplash.com/photo-1599599817421-7f5c7c1b4e50?w=300&h=300&fit=crop', emoji: '🍒', msg: 'Cherry on top of my life, that\'s you. 🍒' },
    { name: 'Chocolate Mousse', image: 'https://images.unsplash.com/photo-1599599817540-7f5c7c1b4e4f?w=300&h=300&fit=crop', emoji: '💓', msg: 'Light and fluffy, yet so deeply satisfying. 💓' },
    { name: 'Fudgy Brownie', image: 'https://images.unsplash.com/photo-1599599817659-7f5c7c1b4e4e?w=300&h=300&fit=crop', emoji: '😋', msg: 'Decadently rich, that\'s my love for you. 😋' },
    { name: 'Chocolate Ganache', image: 'https://images.unsplash.com/photo-1599599817778-7f5c7c1b4e4d?w=300&h=300&fit=crop', emoji: '💎', msg: 'Silky smooth and elegantly luxurious - you. 💎' },
    { name: 'Chocolate Velvet', image: 'https://images.unsplash.com/photo-1599599817897-7f5c7c1b4e4c?w=300&h=300&fit=crop', emoji: '🎀', msg: 'Soft as velvet, warm as love. 🎀' },
    { name: 'Silk Chocolate', image: 'https://images.unsplash.com/photo-1599599818016-7f5c7c1b4e4b?w=300&h=300&fit=crop', emoji: '🖤', msg: 'Silky smooth is how you make me feel. 🖤' },
    { name: 'Chocolate Dream', image: 'https://images.unsplash.com/photo-1599599818135-7f5c7c1b4e4a?w=300&h=300&fit=crop', emoji: '💕', msg: 'Living a beautiful dream with you every day. 💕' },
    { name: 'Sweet Nectar', image: 'https://images.unsplash.com/photo-1599599818254-7f5c7c1b4e49?w=300&h=300&fit=crop', emoji: '🌻', msg: 'Sweetness overflowing from my heart for you. 🌻' },
    { name: 'Chocolate Paradise', image: 'https://images.unsplash.com/photo-1599599818373-7f5c7c1b4e48?w=300&h=300&fit=crop', emoji: '🌴', msg: 'You are my paradise, my heaven on earth. 🌴' },
    { name: 'Choco Bliss', image: 'https://images.unsplash.com/photo-1599599818492-7f5c7c1b4e47?w=300&h=300&fit=crop', emoji: '😍', msg: 'Blissful moments spent with you forever. 😍' },
    { name: 'Triple Layer', image: 'https://images.unsplash.com/photo-1599599818611-7f5c7c1b4e46?w=300&h=300&fit=crop', emoji: '💕', msg: 'Layered emotions, all leading to loving you. 💕' },
    { name: 'Double Chocolate', image: 'https://images.unsplash.com/photo-1599599818730-7f5c7c1b4e45?w=300&h=300&fit=crop', emoji: '🍫', msg: 'Twice as sweet, just like our love. 🍫' },
    { name: 'Chocolate Swirl', image: 'https://images.unsplash.com/photo-1599599818849-7f5c7c1b4e44?w=300&h=300&fit=crop', emoji: '🌀', msg: 'Swirled together forever, you and me. 🌀' },
    { name: 'Chocolate Crush', image: 'https://images.unsplash.com/photo-1599599818968-7f5c7c1b4e43?w=300&h=300&fit=crop', emoji: '😊', msg: 'I have a crush on you, forever. 😊' },
    { name: 'Chocolate Romance', image: 'https://images.unsplash.com/photo-1599599819087-7f5c7c1b4e42?w=300&h=300&fit=crop', emoji: '🥰', msg: 'Romance is tasting chocolate while looking in your eyes. 🥰' },
    { name: 'Choco Love', image: 'https://images.unsplash.com/photo-1599599819206-7f5c7c1b4e41?w=300&h=300&fit=crop', emoji: '💜', msg: 'Pure chocolate love for you always. 💜' },
    { name: 'Sweet Love', image: 'https://images.unsplash.com/photo-1599599819325-7f5c7c1b4e40?w=300&h=300&fit=crop', emoji: '🍯', msg: 'The sweetest love in the whole world. 🍯' },
    { name: 'Heart Shaped', image: 'https://images.unsplash.com/photo-1599599819444-7f5c7c1b4e3f?w=300&h=300&fit=crop', emoji: '💖', msg: 'Heart-shaped for a heart full of love for you. 💖' },
    { name: 'Chocolate Kiss', image: 'https://images.unsplash.com/photo-1599599819563-7f5c7c1b4e3e?w=300&h=300&fit=crop', emoji: '💋', msg: 'Sealed with a kiss, full of love. 💋' },
    { name: 'Chocolate Hug', image: 'https://images.unsplash.com/photo-1599599819682-7f5c7c1b4e3d?w=300&h=300&fit=crop', emoji: '🤗', msg: 'Sending you chocolate hugs and love. 🤗' },
    { name: 'Love Bite', image: 'https://images.unsplash.com/photo-1599599819801-7f5c7c1b4e3c?w=300&h=300&fit=crop', emoji: '😘', msg: 'Take a bite of my love for you. 😘' },
    { name: 'Chocolate Passion', image: 'https://images.unsplash.com/photo-1599599819920-7f5c7c1b4e3b?w=300&h=300&fit=crop', emoji: '🔥', msg: 'Passionate about you, today and always. 🔥💕' },
    { name: 'Passion Fruit', image: 'https://images.unsplash.com/photo-1599599820039-7f5c7c1b4e3a?w=300&h=300&fit=crop', emoji: '🍑', msg: 'Passionate love, fruitful future together. 🍑' },
    { name: 'Pomegranate Bliss', image: 'https://images.unsplash.com/photo-1599599820158-7f5c7c1b4e39?w=300&h=300&fit=crop', emoji: '💚', msg: 'Bursting with love, seeds of happiness. 💚' },
    { name: 'Blackberry Dream', image: 'https://images.unsplash.com/photo-1599599820277-7f5c7c1b4e38?w=300&h=300&fit=crop', emoji: '🖤', msg: 'Dark and beautiful, like my deep love for you. 🖤' },
    { name: 'Blueberry Bliss', image: 'https://images.unsplash.com/photo-1599599820396-7f5c7c1b4e37?w=300&h=300&fit=crop', emoji: '👀', msg: 'Blissfully blue eyes looking only at you. 👀' },
    { name: 'Cranberry Chocolate', image: 'https://images.unsplash.com/photo-1599599820515-7f5c7c1b4e36?w=300&h=300&fit=crop', emoji: '🎀', msg: 'Tart and sweet, our love has it all. 🎀' },
    { name: 'Mango Chocolate', image: 'https://images.unsplash.com/photo-1599599820634-7f5c7c1b4e35?w=300&h=300&fit=crop', emoji: '🥭', msg: 'Tropical love in every bite. 🥭' },
    { name: 'Pineapple Paradise', image: 'https://images.unsplash.com/photo-1599599820753-7f5c7c1b4e34?w=300&h=300&fit=crop', emoji: '🍍', msg: 'Paradise found in your arms. 🍍' },
    { name: 'Banana Delight', image: 'https://images.unsplash.com/photo-1599599820872-7f5c7c1b4e33?w=300&h=300&fit=crop', emoji: '🍌', msg: 'Going bananas for you! 🍌' },
    { name: 'Maple Chocolate', image: 'https://images.unsplash.com/photo-1599599820991-7f5c7c1b4e32?w=300&h=300&fit=crop', emoji: '🍁', msg: 'Sweet maple syrup of love runs through my veins. 🍁' },
    { name: 'Pumpkin Spice', image: 'https://images.unsplash.com/photo-1599599821110-7f5c7c1b4e31?w=300&h=300&fit=crop', emoji: '🎃', msg: 'Spiced and sweet, perfect for all seasons. 🎃' },
    { name: 'Cinnamon Delight', image: 'https://images.unsplash.com/photo-1599599821229-7f5c7c1b4e30?w=300&h=300&fit=crop', emoji: '🤎', msg: 'Warm cinnamon love wraps around my heart. 🤎' },
    { name: 'Nutmeg Chocolate', image: 'https://images.unsplash.com/photo-1599599821348-7f5c7c1b4e2f?w=300&h=300&fit=crop', emoji: '✨', msg: 'Spiced with love, flavored with devotion. ✨' },
    { name: 'Ginger Snap', image: 'https://images.unsplash.com/photo-1599599821467-7f5c7c1b4e2e?w=300&h=300&fit=crop', emoji: '⚡', msg: 'Snapping with energy, that\'s our love. ⚡' },
    { name: 'Vanilla Crunch', image: 'https://images.unsplash.com/photo-1599599821586-7f5c7c1b4e2d?w=300&h=300&fit=crop', emoji: '💕', msg: 'Crunchy on the outside, smooth inside - like us. 💕' },
    { name: 'Caramel Crunch', image: 'https://images.unsplash.com/photo-1599599821705-7f5c7c1b4e2c?w=300&h=300&fit=crop', emoji: '🍮', msg: 'Sweet and satisfying, that\'s our love. 🍮' },
    { name: 'Toffee Treat', image: 'https://images.unsplash.com/photo-1599599821824-7f5c7c1b4e2b?w=300&h=300&fit=crop', emoji: '🎁', msg: 'A treat that just keeps getting better. 🎁' },
    { name: 'Butterscotch', image: 'https://images.unsplash.com/photo-1599599821943-7f5c7c1b4e2a?w=300&h=300&fit=crop', emoji: '🧈', msg: 'Buttery smooth and rich, like your love. 🧈' },
    { name: 'Fudge Brownie', image: 'https://images.unsplash.com/photo-1599599822062-7f5c7c1b4e29?w=300&h=300&fit=crop', emoji: '😋', msg: 'Fudgy decadence, much like my feelings for you. 😋' },
    { name: 'Chocolate Chip', image: 'https://images.unsplash.com/photo-1599599822181-7f5c7c1b4e28?w=300&h=300&fit=crop', emoji: '💫', msg: 'Chips of joy scattered throughout our love story. 💫' },
    { name: 'Cookie Dough', image: 'https://images.unsplash.com/photo-1599599822300-7f5c7c1b4e27?w=300&h=300&fit=crop', emoji: '🍪', msg: 'Mix us together and we\'re perfection. 🍪' },
    { name: 'Cheesecake', image: 'https://images.unsplash.com/photo-1599599822419-7f5c7c1b4e26?w=300&h=300&fit=crop', emoji: '🍰', msg: 'Rich and creamy, indulgent love. 🍰' },
    { name: 'Tiramisu', image: 'https://images.unsplash.com/photo-1599599822538-7f5c7c1b4e25?w=300&h=300&fit=crop', emoji: '☕', msg: 'Pull me towards you like tiramisu does. ☕' },
    { name: 'Chocolate Cake', image: 'https://images.unsplash.com/photo-1599599822657-7f5c7c1b4e24?w=300&h=300&fit=crop', emoji: '🎂', msg: 'Best served with a slice of love. 🎂' },
    { name: 'Brownie Bite', image: 'https://images.unsplash.com/photo-1599599822776-7f5c7c1b4e23?w=300&h=300&fit=crop', emoji: '😋', msg: 'One bite of your love is never enough. 😋' },
    { name: 'Chocolate Éclair', image: 'https://images.unsplash.com/photo-1599599822895-7f5c7c1b4e22?w=300&h=300&fit=crop', emoji: '👑', msg: 'Elegant and sophisticated, like your love. 👑' },
    { name: 'Chocolate Torte', image: 'https://images.unsplash.com/photo-1599599823014-7f5c7c1b4e21?w=300&h=300&fit=crop', emoji: '💕', msg: 'Layered with emotions, rich with love. 💕' },
    { name: 'Chocolate Tart', image: 'https://images.unsplash.com/photo-1599599823133-7f5c7c1b4e20?w=300&h=300&fit=crop', emoji: '🥧', msg: 'Tart sweetness, balanced perfectly like us. 🥧' },
    { name: 'Chocolate Pie', image: 'https://images.unsplash.com/photo-1599599823252-7f5c7c1b4e1f?w=300&h=300&fit=crop', emoji: '🥧', msg: 'Easy as pie to love you forever. 🥧' },
    { name: 'Chocolate Pudding', image: 'https://images.unsplash.com/photo-1599599823371-7f5c7c1b4e1e?w=300&h=300&fit=crop', emoji: '🤍', msg: 'Smooth and comforting, like your presence. 🤍' },
    { name: 'Chocolate Soufflé', image: 'https://images.unsplash.com/photo-1599599823490-7f5c7c1b4e1d?w=300&h=300&fit=crop', emoji: '☁️', msg: 'Light yet deeply satisfying, our love. ☁️' },
    { name: 'Chocolate Truffles', image: 'https://images.unsplash.com/photo-1599599823609-7f5c7c1b4e1c?w=300&h=300&fit=crop', emoji: '💎', msg: 'Rare and precious, just like you. 💎' },
    { name: 'Chocolate Pralines', image: 'https://images.unsplash.com/photo-1599599823728-7f5c7c1b4e1b?w=300&h=300&fit=crop', emoji: '🙏', msg: 'Praising your love endlessly. 🙏' },
    { name: 'Chocolate Bonbons', image: 'https://images.unsplash.com/photo-1599599823847-7f5c7c1b4e1a?w=300&h=300&fit=crop', emoji: '💕', msg: 'Bon bon - good good love forever. 💕' },
    { name: 'Chocolate Cordials', image: 'https://images.unsplash.com/photo-1599599823966-7f5c7c1b4e19?w=300&h=300&fit=crop', emoji: '🍷', msg: 'Cordial affection turned to passionate love. 🍷' },
    { name: 'Chocolate Creams', image: 'https://images.unsplash.com/photo-1599599824085-7f5c7c1b4e18?w=300&h=300&fit=crop', emoji: '🤎', msg: 'Creamy smooth love, endlessly. 🤎' },
    { name: 'Chocolate Fudge', image: 'https://images.unsplash.com/photo-1599599824204-7f5c7c1b4e17?w=300&h=300&fit=crop', emoji: '😍', msg: 'Fudging the odds, I\'d choose you every time. 😍' },
    { name: 'Chocolate Nougat', image: 'https://images.unsplash.com/photo-1599599824323-7f5c7c1b4e16?w=300&h=300&fit=crop', emoji: '💫', msg: 'Nougat of love, chewy and lasting. 💫' },
    { name: 'Chocolate Caramels', image: 'https://images.unsplash.com/photo-1599599824442-7f5c7c1b4e15?w=300&h=300&fit=crop', emoji: '💛', msg: 'Caramel colored love, warm and golden. 💛' },
    { name: 'Chocolate Toffees', image: 'https://images.unsplash.com/photo-1599599824561-7f5c7c1b4e14?w=300&h=300&fit=crop', emoji: '🔥', msg: 'Toffee crisp passion burning bright. 🔥' },
    { name: 'Chocolate Brittles', image: 'https://images.unsplash.com/photo-1599599824680-7f5c7c1b4e13?w=300&h=300&fit=crop', emoji: '💕', msg: 'Brittle exterior hides sweet love inside. 💕' },
    { name: 'Chocolate Clusters', image: 'https://images.unsplash.com/photo-1599599824799-7f5c7c1b4e12?w=300&h=300&fit=crop', emoji: '🙏', msg: 'Clustered blessings, all leading to you. 🙏' },
    { name: 'Chocolate Bark', image: 'https://images.unsplash.com/photo-1599599824918-7f5c7c1b4e11?w=300&h=300&fit=crop', emoji: '🐾', msg: 'Barking with joy for your love. 🐾' },
    { name: 'Chocolate Waves', image: 'https://images.unsplash.com/photo-1599599825037-7f5c7c1b4e10?w=300&h=300&fit=crop', emoji: '🌊', msg: 'Waves of love washing over me. 🌊' },
    { name: 'Chocolate Ripple', image: 'https://images.unsplash.com/photo-1599599825156-7f5c7c1b4e0f?w=300&h=300&fit=crop', emoji: '💓', msg: 'Ripple effects of your love change my world. 💓' },
    { name: 'Chocolate Marble', image: 'https://images.unsplash.com/photo-1599599825275-7f5c7c1b4e0e?w=300&h=300&fit=crop', emoji: '🎨', msg: 'Marbled perfection, swirled with love. 🎨' },
    { name: 'Chocolate Blend', image: 'https://images.unsplash.com/photo-1599599825394-7f5c7c1b4e0d?w=300&h=300&fit=crop', emoji: '🔀', msg: 'Blended perfectly, our souls intertwine. 🔀' },
    { name: 'Chocolate Fusion', image: 'https://images.unsplash.com/photo-1599599825513-7f5c7c1b4e0c?w=300&h=300&fit=crop', emoji: '🔗', msg: 'Fused together, forever inseparable. 🔗' },
    { name: 'Chocolate Wonder', image: 'https://images.unsplash.com/photo-1599599825632-7f5c7c1b4e0b?w=300&h=300&fit=crop', emoji: '✨', msg: 'Wonder-struck by your love every day. ✨' },
    { name: 'Chocolate Magic', image: 'https://images.unsplash.com/photo-1599599825751-7f5c7c1b4e0a?w=300&h=300&fit=crop', emoji: '✨', msg: 'Magic happens when I\'m with you. ✨' },
    { name: 'Chocolate Enchantment', image: 'https://images.unsplash.com/photo-1599599825870-7f5c7c1b4e09?w=300&h=300&fit=crop', emoji: '🪄', msg: 'Enchanted by your love forevermore. 🪄' },
    { name: 'Chocolate Temptation', image: 'https://images.unsplash.com/photo-1599599825989-7f5c7c1b4e08?w=300&h=300&fit=crop', emoji: '😘', msg: 'Tempted to love you more each day. 😘' },
    { name: 'Chocolate Sensation', image: 'https://images.unsplash.com/photo-1599599826108-7f5c7c1b4e07?w=300&h=300&fit=crop', emoji: '💨', msg: 'Sensational love that takes my breath away. 💨' },
    { name: 'Chocolate Treasure', image: 'https://images.unsplash.com/photo-1599599826227-7f5c7c1b4e06?w=300&h=300&fit=crop', emoji: '💰', msg: 'Treasure more precious than gold - it\'s you. 💰' },
    { name: 'Chocolate Gift', image: 'https://images.unsplash.com/photo-1599599826346-7f5c7c1b4e05?w=300&h=300&fit=crop', emoji: '🎁', msg: 'You\'re the greatest gift life could give. 🎁' },
    { name: 'Caramel Bliss', color: '#c49a6c', emoji: '🍮', msg: 'Caramel smooth and blissfully sweet, like being with you. 🎀' },
    { name: 'Truffle Paradise', color: '#4a2511', emoji: '👑', msg: 'Heavenly truffles for a heavenly love like ours. 👑' },
    { name: 'Sea Salt Chocolate', color: '#5a4a3a', emoji: '🌊', msg: 'Sweet to the core, with depths to explore forever. 🌊' },
    { name: 'Raspberry Dream', color: '#d95d7d', emoji: '🫐', msg: 'A dream come true is being with you every day. 🫐' },
    { name: 'Orange Zest', color: '#e8743e', emoji: '🍊', msg: 'Bright and energizing, you light up my world. ✨' },
    { name: 'Coconut Paradise', color: '#f5deb3', emoji: '🥥', msg: 'Paradise is any place where you are. 🥥' },
    { name: 'Vanilla Bean', color: '#f3e5ab', emoji: '🤍', msg: 'Classic and timeless, just like our love. 🤍' },
    { name: 'Lavender Dream', color: '#b19cd9', emoji: '💜', msg: 'Dreamy and calming, you\'re my peace. 💜' },
    { name: 'Rose Petals', color: '#e75480', emoji: '🌹', msg: 'Delicate as rose petals, precious as your love. 🌹' },
    { name: 'Spiced Chocolate', color: '#7d5a4a', emoji: '🌶️', msg: 'Spiced with excitement, life is thrilling with you. 🌶️' },
    { name: 'Honey Chocolate', color: '#daa520', emoji: '🍯', msg: 'Sweet as honey, that\'s how I feel about you. 🍯' },
    { name: 'Chili Chocolate', color: '#a73f1f', emoji: '🔥', msg: 'Hot and spicy, you make my heart race. 🔥' },
    { name: 'Pistachio Delight', color: '#93c572', emoji: '💚', msg: 'A delightful surprise, just like falling for you. 💚' },
    { name: 'Macadamia Nut', color: '#a0826d', emoji: '🥜', msg: 'Nutty about you, forever and always. 🥜' },
    { name: 'Peanut Butter Cup', color: '#8b5a3c', emoji: '🤎', msg: 'We\'re the perfect combo, like peanut butter and chocolate. 🤎' },
    { name: 'Wafer Crisp', color: '#c9a85a', emoji: '✨', msg: 'Crispy texture, smooth filling - you\'re layered perfection. ✨' },
    { name: 'Nougat Nugget', color: '#d4a574', emoji: '💛', msg: 'A nugget of pure joy, that\'s what you are to me. 💛' },
    { name: 'Liqueur Chocolate', color: '#5a3a2a', emoji: '🍷', msg: 'Intoxicating love, I\'m drunk on you. 🍷' },
    { name: 'Bourbon Chocolate', color: '#6b4423', emoji: '🥃', msg: 'Aged to perfection, like our love getting better with time. 🥃' },
    { name: 'Rum Raisin', color: '#8b5a3c', emoji: '☺️', msg: 'Rich and exotic, you complete my soul. ☺️' },
    { name: 'Cherry Cordial', color: '#c41e3a', emoji: '🍒', msg: 'Cherry on top of my life, that\'s you. 🍒' },
    { name: 'Chocolate Mousse', color: '#7d5a4a', emoji: '💓', msg: 'Light and fluffy, yet so deeply satisfying. 💓' },
    { name: 'Fudgy Brownie', color: '#3d2817', emoji: '😋', msg: 'Decadently rich, that\'s my love for you. 😋' },
    { name: 'Chocolate Ganache', color: '#5d4a3a', emoji: '💎', msg: 'Silky smooth and elegantly luxurious - you. 💎' },
    { name: 'Chocolate Velvet', color: '#6d5a4a', emoji: '🎀', msg: 'Soft as velvet, warm as love. 🎀' },
    { name: 'Silk Chocolate', color: '#7d6a5a', emoji: '🖤', msg: 'Silky smooth is how you make me feel. 🖤' },
    { name: 'Chocolate Dream', color: '#8b5a3c', emoji: '💕', msg: 'Living a beautiful dream with you every day. 💕' },
    { name: 'Sweet Nectar', color: '#d4a574', emoji: '🌻', msg: 'Sweetness overflowing from my heart for you. 🌻' },
    { name: 'Chocolate Paradise', color: '#9d6b4a', emoji: '🌴', msg: 'You are my paradise, my heaven on earth. 🌴' },
    { name: 'Choco Bliss', color: '#a0826d', emoji: '😍', msg: 'Blissful moments spent with you forever. 😍' },
    { name: 'Triple Layer', color: '#8b5a3c', emoji: '💕', msg: 'Layered emotions, all leading to loving you. 💕' },
    { name: 'Double Chocolate', color: '#7d5a4a', emoji: '🍫', msg: 'Twice as sweet, just like our love. 🍫' },
    { name: 'Chocolate Swirl', color: '#9d7a5a', emoji: '🌀', msg: 'Swirled together forever, you and me. 🌀' },
    { name: 'Chocolate Crush', color: '#8b5a3c', emoji: '😊', msg: 'I have a crush on you, forever. 😊' },
    { name: 'Chocolate Romance', color: '#a0826d', emoji: '🥰', msg: 'Romance is tasting chocolate while looking in your eyes. 🥰' },
    { name: 'Choco Love', color: '#9d6b4a', emoji: '💜', msg: 'Pure chocolate love for you always. 💜' },
    { name: 'Sweet Love', color: '#d4a574', emoji: '🍯', msg: 'The sweetest love in the whole world. 🍯' },
    { name: 'Heart Shaped', color: '#d4585a', emoji: '💖', msg: 'Heart-shaped for a heart full of love for you. 💖' },
    { name: 'Chocolate Kiss', color: '#8b5a3c', emoji: '💋', msg: 'Sealed with a kiss, full of love. 💋' },
    { name: 'Chocolate Hug', color: '#9d6b4a', emoji: '🤗', msg: 'Sending you chocolate hugs and love. 🤗' },
    { name: 'Love Bite', color: '#d4585a', emoji: '😘', msg: 'Take a bite of my love for you. 😘' },
    { name: 'Chocolate Passion', color: '#8b5a3c', emoji: '🔥', msg: 'Passionate about you, today and always. 🔥💕' },
    { name: 'Passion Fruit', color: '#e8743e', emoji: '🍑', msg: 'Passionate love, fruitful future together. 🍑' },
    { name: 'Pomegranate Bliss', color: '#c41e3a', emoji: '💚', msg: 'Bursting with love, seeds of happiness. 💚' },
    { name: 'Blackberry Dream', color: '#2d1b3d', emoji: '🖤', msg: 'Dark and beautiful, like my deep love for you. 🖤' },
    { name: 'Blueberry Bliss', color: '#4a5f8f', emoji: '👀', msg: 'Blissfully blue eyes looking only at you. 👀' },
    { name: 'Cranberry Chocolate', color: '#a7226e', emoji: '🎀', msg: 'Tart and sweet, our love has it all. 🎀' },
    { name: 'Mango Chocolate', color: '#ffa500', emoji: '🥭', msg: 'Tropical love in every bite. 🥭' },
    { name: 'Pineapple Paradise', color: '#ffdc00', emoji: '🍍', msg: 'Paradise found in your arms. 🍍' },
    { name: 'Banana Delight', color: '#ffe135', emoji: '🍌', msg: 'Going bananas for you! 🍌' },
    { name: 'Maple Chocolate', color: '#8b4513', emoji: '🍁', msg: 'Sweet maple syrup of love runs through my veins. 🍁' },
    { name: 'Pumpkin Spice', color: '#cc5500', emoji: '🎃', msg: 'Spiced and sweet, perfect for all seasons. 🎃' },
    { name: 'Cinnamon Delight', color: '#a0522d', emoji: '🤎', msg: 'Warm cinnamon love wraps around my heart. 🤎' },
    { name: 'Nutmeg Chocolate', color: '#7d5a4a', emoji: '✨', msg: 'Spiced with love, flavored with devotion. ✨' },
    { name: 'Ginger Snap', color: '#b85c1a', emoji: '⚡', msg: 'Snapping with energy, that\'s our love. ⚡' },
    { name: 'Vanilla Crunch', color: '#f3e5ab', emoji: '💕', msg: 'Crunchy on the outside, smooth inside - like us. 💕' },
    { name: 'Caramel Crunch', color: '#c49a6c', emoji: '🍮', msg: 'Sweet and satisfying, that\'s our love. 🍮' },
    { name: 'Toffee Treat', color: '#9d7a5a', emoji: '🎁', msg: 'A treat that just keeps getting better. 🎁' },
    { name: 'Butterscotch', color: '#daa520', emoji: '🧈', msg: 'Buttery smooth and rich, like your love. 🧈' },
    { name: 'Fudge Brownie', color: '#3d2817', emoji: '😋', msg: 'Fudgy decadence, much like my feelings for you. 😋' },
    { name: 'Chocolate Chip', color: '#6b4423', emoji: '💫', msg: 'Chips of joy scattered throughout our love story. 💫' },
    { name: 'Cookie Dough', color: '#8b6f47', emoji: '🍪', msg: 'Mix us together and we\'re perfection. 🍪' },
    { name: 'Cheesecake', color: '#d4a574', emoji: '🍰', msg: 'Rich and creamy, indulgent love. 🍰' },
    { name: 'Tiramisu', color: '#7d5a4a', emoji: '☕', msg: 'Pull me towards you like tiramisu does. ☕' },
    { name: 'Chocolate Cake', color: '#5a3a2a', emoji: '🎂', msg: 'Best served with a slice of love. 🎂' },
    { name: 'Brownie Bite', color: '#4a2511', emoji: '😋', msg: 'One bite of your love is never enough. 😋' },
    { name: 'Chocolate Éclair', color: '#8b5a3c', emoji: '👑', msg: 'Elegant and sophisticated, like your love. 👑' },
    { name: 'Chocolate Torte', color: '#6b4423', emoji: '💕', msg: 'Layered with emotions, rich with love. 💕' },
    { name: 'Chocolate Tart', color: '#9d6b4a', emoji: '🥧', msg: 'Tart sweetness, balanced perfectly like us. 🥧' },
    { name: 'Chocolate Pie', color: '#7d5a4a', emoji: '🥧', msg: 'Easy as pie to love you forever. 🥧' },
    { name: 'Chocolate Pudding', color: '#8b5a3c', emoji: '🤍', msg: 'Smooth and comforting, like your presence. 🤍' },
    { name: 'Chocolate Soufflé', color: '#a0826d', emoji: '☁️', msg: 'Light yet deeply satisfying, our love. ☁️' },
    { name: 'Chocolate Truffles', color: '#5a3a2a', emoji: '💎', msg: 'Rare and precious, just like you. 💎' },
    { name: 'Chocolate Pralines', color: '#8b5a3c', emoji: '🙏', msg: 'Praising your love endlessly. 🙏' },
    { name: 'Chocolate Bonbons', color: '#9d6b4a', emoji: '💕', msg: 'Bon bon - good good love forever. 💕' },
    { name: 'Chocolate Cordials', color: '#6b4423', emoji: '🍷', msg: 'Cordial affection turned to passionate love. 🍷' },
    { name: 'Chocolate Creams', color: '#c9a85a', emoji: '🤎', msg: 'Creamy smooth love, endlessly. 🤎' },
    { name: 'Chocolate Fudge', color: '#4a2511', emoji: '😍', msg: 'Fudging the odds, I\'d choose you every time. 😍' },
    { name: 'Chocolate Nougat', color: '#d4a574', emoji: '💫', msg: 'Nougat of love, chewy and lasting. 💫' },
    { name: 'Chocolate Caramels', color: '#c49a6c', emoji: '💛', msg: 'Caramel colored love, warm and golden. 💛' },
    { name: 'Chocolate Toffees', color: '#9d7a5a', emoji: '🔥', msg: 'Toffee crisp passion burning bright. 🔥' },
    { name: 'Chocolate Brittles', color: '#8b6f47', emoji: '💕', msg: 'Brittle exterior hides sweet love inside. 💕' },
    { name: 'Chocolate Clusters', color: '#a0826d', emoji: '🙏', msg: 'Clustered blessings, all leading to you. 🙏' },
    { name: 'Chocolate Bark', color: '#3d2817', emoji: '🐾', msg: 'Barking with joy for your love. 🐾' },
    { name: 'Chocolate Waves', color: '#7d5a4a', emoji: '🌊', msg: 'Waves of love washing over me. 🌊' },
    { name: 'Chocolate Ripple', color: '#8b5a3c', emoji: '💓', msg: 'Ripple effects of your love change my world. 💓' },
    { name: 'Chocolate Marble', color: '#9d7a5a', emoji: '🎨', msg: 'Marbled perfection, swirled with love. 🎨' },
    { name: 'Chocolate Blend', color: '#a0826d', emoji: '🔀', msg: 'Blended perfectly, our souls intertwine. 🔀' },
    { name: 'Chocolate Fusion', color: '#8b5a3c', emoji: '🔗', msg: 'Fused together, forever inseparable. 🔗' },
    { name: 'Chocolate Wonder', color: '#c9a85a', emoji: '✨', msg: 'Wonder-struck by your love every day. ✨' },
    { name: 'Chocolate Magic', color: '#6b4423', emoji: '✨', msg: 'Magic happens when I\'m with you. ✨' },
    { name: 'Chocolate Enchantment', color: '#a0826d', emoji: '🪄', msg: 'Enchanted by your love forevermore. 🪄' },
    { name: 'Chocolate Temptation', color: '#8b5a3c', emoji: '😘', msg: 'Tempted to love you more each day. 😘' },
    { name: 'Chocolate Sensation', color: '#d4a574', emoji: '💨', msg: 'Sensational love that takes my breath away. 💨' },
    { name: 'Chocolate Treasure', color: '#5a3a2a', emoji: '💰', msg: 'Treasure more precious than gold - it\'s you. 💰' },
    { name: 'Chocolate Gift', color: '#9d6b4a', emoji: '🎁', msg: 'You\'re the greatest gift life could give. 🎁' }
];

// Love quotes for the random message generator
const loveQuotes = [
    "You are my favorite chocolate, sweet and irresistible.",
    "With you, every day is Chocolate Day. 🍫💕",
    "You make my heart melt like chocolate in the sun.",
    "Life is like a box of chocolates, and you're the best one.",
    "You're the chocolate to my heart, smooth and sweet.",
    "I love you more than chocolate... and that's saying something!",
    "You're not just my love, you're my whole happiness.",
    "In a world full of chocolates, you're my favorite flavor.",
    "Thank you for being the sweetness in my life.",
    "Forever yours, my chocolate love. 💝",
    "You're my happy place, my sweet escape.",
    "With you, love isn't complicated, it's perfectly sweet.",
];

// Select chocolate function
function selectChocolate(element) {
    // Remove previous selection
    document.querySelectorAll('.chocolate-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection to clicked item
    element.classList.add('selected');
    
    // Show a sweet message
    const chocolateType = element.querySelector('p').textContent;
    showNotification(`You chose ${chocolateType}! Great taste! 😊`);
}

// Generate random love quote
function generateLoveQuote() {
    const quoteBox = document.getElementById('quote-box');
    const randomIndex = Math.floor(Math.random() * loveQuotes.length);
    const quote = loveQuotes[randomIndex];
    
    quoteBox.style.opacity = '0';
    
    setTimeout(() => {
        quoteBox.textContent = `"${quote}"`;
        quoteBox.style.opacity = '1';
        quoteBox.style.animation = 'fadeIn 0.5s ease-out';
    }, 300);
}

// Celebrate with confetti
function celebrateWithConfetti() {
    createConfetti();
    showNotification('You are amazing! I love you so much! 💕');
}

// Create confetti effect
function createConfetti() {
    const colors = ['#d4585a', '#8b4513', '#ffb347', '#ff69b4', '#ffd700'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        // Animate confetti falling
        animateConfetti(confetti);
    }
}

// Animate confetti
function animateConfetti(element) {
    const duration = 2000 + Math.random() * 1000;
    const startY = parseInt(element.style.top);
    const startX = parseInt(element.style.left);
    const randomX = (Math.random() - 0.5) * 300;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;
        
        if (progress > 1) {
            element.remove();
            return;
        }
        
        const newY = startY + (window.innerHeight + 20) * progress;
        const newX = startX + randomX * Math.sin(progress * Math.PI);
        const rotation = progress * 360 * (Math.random() > 0.5 ? 1 : -1);
        
        element.style.top = newY + 'px';
        element.style.left = newX + 'px';
        element.style.transform = `rotate(${rotation}deg)`;
        element.style.opacity = 1 - (progress * 0.3);
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(135deg, #d4585a, #ff69b4)';
    notification.style.color = 'white';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '50px';
    notification.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideDown 0.5s ease-out';
    notification.style.fontWeight = 'bold';
    notification.style.fontSize = '1em';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease-out forwards';
        setTimeout(() => notification.remove(), 500);
    }, 2500);
}

// Add slide up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

// Initial message on load
window.addEventListener('load', () => {
    setTimeout(() => {
        showNotification('Welcome! Hope you enjoy this special day! 🍫');
    }, 500);
});

// Add some Easter eggs
document.addEventListener('dblclick', () => {
    showNotification('You found an easter egg! Double-click for extra love! 💕');
});

// Keyboard shortcut for confetti (press 'c')
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'c') {
        createConfetti();
    }
});

// Show 100 chocolate varieties
function showChocolateVarieties() {
    const container = document.getElementById('varieties-container');
    const grid = document.getElementById('chocolates-grid');
    
    // Clear previous content
    grid.innerHTML = '';
    
    // Create chocolate variety cards
    chocolateVarieties.forEach((chocolate, index) => {
        const card = document.createElement('div');
        card.className = 'chocolate-variety';
        card.style.animation = `fadeIn 0.3s ease-out ${index * 0.02}s both`;
        
        card.innerHTML = `
            <img src="${chocolate.image}" alt="${chocolate.name}" class="chocolate-image" onerror="this.style.display='none'">
            <div class="variety-emoji-fallback">${chocolate.emoji}</div>
            <div class="variety-name">${chocolate.name}</div>
        `;
        
        card.addEventListener('click', () => {
            showLoveMessage(chocolate.name, chocolate.msg);
        });
        
        grid.appendChild(card);
    });
    
    // Show the container
    container.classList.add('show');
    
    // Create confetti
    setTimeout(() => createConfetti(), 300);
}

// Show love message
function showLoveMessage(chocolateName, loveMsg) {
    const modal = document.createElement('div');
    modal.className = 'love-msg-modal';
    modal.innerHTML = `
        <div class="love-msg-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            <h2>💝 ${chocolateName} 💝</h2>
            <p class="love-text">${loveMsg}</p>
            <button class="btn" onclick="createConfetti(); this.parentElement.parentElement.remove()">Send Love 💕</button>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Trigger animation
    setTimeout(() => modal.classList.add('show'), 10);
}

// Close varieties modal
function closeVarieties() {
    const container = document.getElementById('varieties-container');
    container.classList.remove('show');
}

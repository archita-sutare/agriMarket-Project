// --- Product Database ---
const products = [
    // Root Vegetables
    { id: 2, name: "Organic Potatoes", price: 35, unit: "1 kg", discountPercent: 0, lastWeekPrice: 30, category: "root", img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&auto=format&fit=crop&q=60", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 100, harvestDate: "2026-02-28", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.5, isFreshToday: false, distanceToUser: 15 },
    { id: 3, name: "Crunchy Carrots", price: 60, unit: "500 g", discountPercent: 5, lastWeekPrice: 65, category: "root", img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&auto=format&fit=crop&q=60", farmerName: "Alok Singh", location: "Ooty, Tamil Nadu", quantity: 30, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: false, isVerified: false, rating: 4.2, isFreshToday: false, distanceToUser: 12 },
    { id: 14, name: "Organic Beetroot", price: 80, unit: "500 g", discountPercent: 10, lastWeekPrice: 90, category: "root", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx2W9ahiMSJscz64rpqAmoJBRaRBNW4Vi4_w&s", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 45, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.6, isFreshToday: false, distanceToUser: 15 },

    // Leafy Vegetables
    { id: 16, name: "Fresh Coriander", price: 20, unit: "1 Bunch", discountPercent: 0, lastWeekPrice: 25, category: "leafy", img: "https://i.guim.co.uk/img/media/3c877e09cca9e001abe9d867f09cde04c3a8599e/250_214_4646_2788/master/4646.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=83c6314b93da823a991a3294e2f37fb6", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 100, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.2, isFreshToday: true, distanceToUser: 1 },
    { id: 17, name: "Baby Spinach", price: 60, unit: "250 g", discountPercent: 10, lastWeekPrice: 65, category: "leafy", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop&q=60", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 40, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 2 },
    { id: 18, name: "Mint Leaves (Pudina)", price: 15, unit: "1 Bunch", discountPercent: 0, lastWeekPrice: 15, category: "leafy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AtlvemspgT0aEX7UV3warr48NluNYmBgBg&s", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 80, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.0, isFreshToday: false, distanceToUser: 1 },
    { id: 24, name: "Hydroponic Lettuce", price: 90, unit: "1 Head", discountPercent: 15, lastWeekPrice: 105, category: "leafy", img: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=500&auto=format&fit=crop&q=60", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 30, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: true, distanceToUser: 2 },

    // Seasonal Fruits & other vegetables
    { id: 1, name: "Farm Fresh Tomatoes", price: 40, unit: "1 kg", discountPercent: 10, lastWeekPrice: 45, category: "seasonal", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=60", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 50, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 12 },
    { id: 5, name: "Kashmiri Apples", price: 150, unit: "4 pcs", discountPercent: 10, lastWeekPrice: 160, category: "seasonal", img: "https://t3.ftcdn.net/jpg/03/65/42/50/360_F_365425033_a784kwTej2206ryyEceaBSTnlFjZuq9L.jpg", farmerName: "Tariq Ali", location: "Srinagar, J&K", quantity: 200, harvestDate: "2026-02-25", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: false, distanceToUser: 1500 },
    { id: 6, name: "Robusta Bananas", price: 50, unit: "6 pcs", discountPercent: 0, lastWeekPrice: 48, category: "seasonal", img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60", farmerName: "Vijay Naik", location: "Jalgaon, Maharashtra", quantity: 150, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.1, isFreshToday: true, distanceToUser: 8 },
    { id: 7, name: "Alphonso Mangoes", price: 400, unit: "1 Dozen", discountPercent: 5, lastWeekPrice: 420, category: "seasonal", img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&auto=format&fit=crop&q=60", farmerName: "Devgad Farms", location: "Ratnagiri, Maharashtra", quantity: 50, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 5.0, isFreshToday: false, distanceToUser: 14 },
    { id: 8, name: "Nagpur Oranges", price: 120, unit: "1 kg", discountPercent: 15, lastWeekPrice: 140, category: "seasonal", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500&auto=format&fit=crop&q=60", farmerName: "Citrus Co.", location: "Nagpur, Maharashtra", quantity: 80, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.7, isFreshToday: true, distanceToUser: 9 },
    { id: 22, name: "Watermelon", price: 80, unit: "1 pc (~2.5kg)", discountPercent: 0, lastWeekPrice: 75, category: "seasonal", img: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=500&auto=format&fit=crop&q=60", farmerName: "Vijay Naik", location: "Jalgaon, Maharashtra", quantity: 60, harvestDate: "2026-03-01", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.3, isFreshToday: false, distanceToUser: 8 },

    // Exotic Fruits & Others
    { id: 9, name: "Premium Dragon Fruit", price: 250, unit: "2 pcs", discountPercent: 10, lastWeekPrice: 280, category: "exotic", img: "https://img.freepik.com/premium-photo/beautiful-watercolor-drawing-dragonfruit-white-background-minimalist-style-generative-ai_864588-3894.jpg", farmerName: "Exotic Greens", location: "Pune, Maharashtra", quantity: 20, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 10 },
    { id: 10, name: "Hass Avocados", price: 300, unit: "2 pcs", discountPercent: 0, lastWeekPrice: 300, category: "exotic", img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=60", farmerName: "Global Farms", location: "Mumbai, Maharashtra", quantity: 50, harvestDate: "2026-02-28", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.6, isFreshToday: false, distanceToUser: 25 },
    { id: 12, name: "Kiwi Box", price: 200, unit: "3 pcs", discountPercent: 5, lastWeekPrice: 210, category: "exotic", img: "https://thumbs.dreamstime.com/b/kiwi-fruit-box-wooden-filled-380156179.jpg", farmerName: "Global Farms", location: "Mumbai, Maharashtra", quantity: 30, harvestDate: "2026-02-25", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.5, isFreshToday: false, distanceToUser: 25 },
    { id: 23, name: "Blueberries", price: 350, unit: "1 Box (125g)", discountPercent: 20, lastWeekPrice: 440, category: "exotic", img: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=500&auto=format&fit=crop&q=60", farmerName: "Pune Berry Co.", location: "Pune, Maharashtra", quantity: 15, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: true, distanceToUser: 8 },
    { id: 13, name: "Hydroponic Cherry Tomatoes", price: 120, unit: "250 g", discountPercent: 0, lastWeekPrice: 110, category: "exotic", img: "https://thumbs.dreamstime.com/b/hydroponic-tomatoes-ripening-vine-created-generative-ai-288669607.jpg", farmerName: "Urban Leaf", location: "Navi Mumbai, Maharashtra", quantity: 25, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 2 },

    // Additional Root Vegetables
    { id: 25, name: "Red Radish", price: 40, unit: "500 g", discountPercent: 0, lastWeekPrice: 40, category: "root", img: "https://static.vecteezy.com/system/resources/previews/040/561/640/large_2x/ai-generated-crisp-red-radishes-generate-ai-photo.jpg", farmerName: "Kisan Farm", location: "Pune, Maharashtra", quantity: 60, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.3, isFreshToday: true, distanceToUser: 10 },
    { id: 26, name: "Sweet Potato", price: 50, unit: "1 kg", discountPercent: 5, lastWeekPrice: 55, category: "root", img: "https://img.freepik.com/premium-photo/sweet-potato-isolated-ideal-food-photography-cooking-nutrition-ai-generator_1138741-5485.jpg", farmerName: "Alok Singh", location: "Ooty, Tamil Nadu", quantity: 80, harvestDate: "2026-02-28", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.6, isFreshToday: false, distanceToUser: 12 },
    { id: 27, name: "Organic Ginger", price: 120, unit: "250 g", discountPercent: 10, lastWeekPrice: 130, category: "root", img: "https://thumbs.dreamstime.com/b/organic-culinary-ginger-fresh-spicy-healthy-nutrition-eco-friendly-root-vegetable-herb-generated-ai-310862687.jpg", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 30, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 15 },
    { id: 28, name: "Garlic Bulbs", price: 150, unit: "500 g", discountPercent: 0, lastWeekPrice: 140, category: "root", img: "https://cdn.pixabay.com/photo/2024/02/29/19/55/ai-generated-8605105_1280.jpg", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 150, harvestDate: "2026-02-20", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.1, isFreshToday: false, distanceToUser: 2 },
    { id: 29, name: "White Onion", price: 45, unit: "1 kg", discountPercent: 5, lastWeekPrice: 50, category: "root", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG-z08jtnwusYre6ZsLTdMX0mKkcXPrVYWpA&s", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 200, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.4, isFreshToday: false, distanceToUser: 12 },
    { id: 30, name: "Red Onion", price: 35, unit: "1 kg", discountPercent: 0, lastWeekPrice: 30, category: "root", img: "https://img.freepik.com/premium-photo/red-onions-spicesgenerative-ai_841229-13566.jpg", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 300, harvestDate: "2026-02-28", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.2, isFreshToday: false, distanceToUser: 12 },
    { id: 31, name: "Turnip", price: 40, unit: "500 g", discountPercent: 10, lastWeekPrice: 45, category: "root", img: "https://thumbs.dreamstime.com/b/fresh-turnips-green-tops-wooden-generated-ai-still-life-photograph-whole-rustic-board-some-white-others-purple-378161244.jpg", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 40, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.5, isFreshToday: true, distanceToUser: 15 },

    // Additional Leafy Vegetables
    { id: 32, name: "Fenugreek (Methi)", price: 25, unit: "1 Bunch", discountPercent: 0, lastWeekPrice: 20, category: "leafy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA8SAWpDV5sH9ATCMhbqeDpccwUL40DPNJUA&s", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 150, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.1, isFreshToday: true, distanceToUser: 3 },
    { id: 33, name: "Amaranth Leaves", price: 30, unit: "1 Bunch", discountPercent: 5, lastWeekPrice: 35, category: "leafy", img: "https://static.vecteezy.com/system/resources/previews/068/067/361/non_2x/fresh-amaranth-leaves-isolated-on-transparent-background-a-vibrant-and-nutritious-vegetable-png.png", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 60, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.6, isFreshToday: true, distanceToUser: 2 },
    { id: 34, name: "Kale Leaves", price: 120, unit: "250 g", discountPercent: 15, lastWeekPrice: 140, category: "leafy", img: "https://thumbs.dreamstime.com/b/fresh-green-kale-leaves-layered-textured-arrangement-close-up-view-reveals-curly-edges-farm-produce-background-384267427.jpg", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 20, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: false, distanceToUser: 2 },
    { id: 35, name: "Mustard Greens", price: 35, unit: "1 Bunch", discountPercent: 0, lastWeekPrice: 30, category: "leafy", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop&q=60", farmerName: "Kisan Farm", location: "Pune, Maharashtra", quantity: 50, harvestDate: "2026-03-01", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.3, isFreshToday: false, distanceToUser: 10 },
    { id: 36, name: "Spring Onion", price: 40, unit: "250 g", discountPercent: 10, lastWeekPrice: 45, category: "leafy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkBAtoDcJoRZCsXRPuXHp5nqWCh5ltKvVfSA&s", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 80, harvestDate: "2026-03-03", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.7, isFreshToday: true, distanceToUser: 15 },
    { id: 37, name: "Cabbage", price: 30, unit: "1 pc (~1kg)", discountPercent: 0, lastWeekPrice: 25, category: "leafy", img: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500&auto=format&fit=crop&q=60", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 100, harvestDate: "2026-03-01", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.4, isFreshToday: false, distanceToUser: 12 },

    // Additional Seasonal Vegetables/Fruits
    { id: 38, name: "Green Peas", price: 60, unit: "500 g", discountPercent: 5, lastWeekPrice: 65, category: "seasonal", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD7aeKo7pssgMzVB7jXXcySU_i0XHxuzbIPQ&s", farmerName: "Kisan Farm", location: "Pune, Maharashtra", quantity: 70, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 10 },
    { id: 39, name: "Cauliflower", price: 40, unit: "1 pc", discountPercent: 0, lastWeekPrice: 35, category: "seasonal", img: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500&auto=format&fit=crop&q=60", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 90, harvestDate: "2026-03-01", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.5, isFreshToday: false, distanceToUser: 12 },
    { id: 40, name: "Ladies Finger (Bhindi)", price: 45, unit: "500 g", discountPercent: 10, lastWeekPrice: 50, category: "seasonal", img: "https://img.freepik.com/premium-photo/okra-ladies-fingers-bhindi-lady-finger-group-green-vegetables_665346-149681.jpg", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 60, harvestDate: "2026-03-03", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.6, isFreshToday: true, distanceToUser: 15 },
    { id: 41, name: "Brinjal (Eggplant)", price: 35, unit: "500 g", discountPercent: 0, lastWeekPrice: 40, category: "seasonal", img: "https://img.freepik.com/premium-photo/brinjal-eggplant-photo-indoor-studio-professional-advertising-food-photography_920594-29063.jpg", farmerName: "Alok Singh", location: "Ooty, Tamil Nadu", quantity: 40, harvestDate: "2026-02-28", deliveryOption: "Delivery", isOrganic: false, isVerified: false, rating: 4.2, isFreshToday: false, distanceToUser: 12 },
    { id: 42, name: "Bottle Gourd", price: 30, unit: "1 pc", discountPercent: 0, lastWeekPrice: 30, category: "seasonal", img: "https://media.istockphoto.com/id/1194258667/photo/bottle-gourd-for-sale-in-market.jpg?s=612x612&w=0&k=20&c=sNSrJ3u5V4Q83pctJnz4qBNw751nxw5tE2d57RNv_Hs=", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 50, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.0, isFreshToday: false, distanceToUser: 4 },
    { id: 43, name: "Green Chilli", price: 20, unit: "100 g", discountPercent: 0, lastWeekPrice: 15, category: "seasonal", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9rVu3Qvfez93hrACdcjoVuVE6rx6WcfHOLQ&s", farmerName: "Local Farms", location: "Navi Mumbai", quantity: 200, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.3, isFreshToday: true, distanceToUser: 3 },
    { id: 44, name: "Lemon", price: 50, unit: "6 pcs", discountPercent: 5, lastWeekPrice: 55, category: "seasonal", img: "https://t3.ftcdn.net/jpg/06/09/74/68/360_F_609746864_cMRrf5iSOjs5sWoVbt9Waufc7KtelSPw.jpg", farmerName: "Citrus Co.", location: "Nagpur, Maharashtra", quantity: 150, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: false, distanceToUser: 9 },
    { id: 45, name: "Pomegranate", price: 180, unit: "1 kg", discountPercent: 10, lastWeekPrice: 200, category: "seasonal", img: "https://hips.hearstapps.com/hmg-prod/images/close-up-of-pomegranates-on-table-royalty-free-image-1701801291.jpg?crop=0.659xw:0.990xh;0.147xw,0&resize=1200:*", farmerName: "Suresh Patil", location: "Nashik, Maharashtra", quantity: 50, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: true, distanceToUser: 15 },
    { id: 46, name: "Papaya", price: 60, unit: "1 pc (~1.5kg)", discountPercent: 0, lastWeekPrice: 55, category: "seasonal", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGrWmUSs9X2Pbpu_0spF75TW_UJmNJwC_M0g&s", farmerName: "Vijay Naik", location: "Jalgaon, Maharashtra", quantity: 40, harvestDate: "2026-03-01", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: false, rating: 4.4, isFreshToday: false, distanceToUser: 8 },
    { id: 47, name: "Guava", price: 80, unit: "1 kg", discountPercent: 15, lastWeekPrice: 95, category: "seasonal", img: "https://cdn.pixabay.com/photo/2024/03/07/20/48/ai-generated-8619289_1280.jpg", farmerName: "Ramesh Kumar", location: "Pune, Maharashtra", quantity: 80, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: false, isVerified: true, rating: 4.5, isFreshToday: true, distanceToUser: 12 },

    // Additional Exotic & Premium
    { id: 48, name: "Zucchini (Green/Yellow)", price: 150, unit: "500 g", discountPercent: 10, lastWeekPrice: 170, category: "exotic", img: "https://t3.ftcdn.net/jpg/14/71/40/00/360_F_1471400090_FboaEB3q1V7ekexb30T968PbCUcJzoR0.jpg", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 30, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.7, isFreshToday: true, distanceToUser: 2 },
    { id: 49, name: "Broccoli", price: 120, unit: "1 pc (~400g)", discountPercent: 5, lastWeekPrice: 130, category: "exotic", img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&auto=format&fit=crop&q=60", farmerName: "Exotic Greens", location: "Pune, Maharashtra", quantity: 40, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: false, distanceToUser: 10 },
    { id: 50, name: "Red/Yellow Bell Peppers", price: 180, unit: "500 g", discountPercent: 15, lastWeekPrice: 210, category: "exotic", img: "https://static.vecteezy.com/system/resources/thumbnails/033/133/076/small/ai-generative-red-orange-and-yellow-bell-peppers-with-green-leaves-on-wooden-background-photo.jpg", farmerName: "Exotic Greens", location: "Pune, Maharashtra", quantity: 50, harvestDate: "2026-03-03", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: true, distanceToUser: 10 },
    { id: 51, name: "Mushrooms (Button)", price: 80, unit: "1 Pack (200g)", discountPercent: 0, lastWeekPrice: 80, category: "exotic", img: "https://thumbs.dreamstime.com/b/button-mushrooms-dropping-onto-wooden-plate-slow-motion-button-mushrooms-dropping-onto-wooden-plate-slow-motion-ai-generated-399329514.jpg", farmerName: "Mushroom Farms", location: "Lonavala, Maharashtra", quantity: 100, harvestDate: "2026-03-02", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.6, isFreshToday: true, distanceToUser: 20 },
    { id: 52, name: "Passion Fruit", price: 400, unit: "1 kg", discountPercent: 10, lastWeekPrice: 450, category: "exotic", img: "https://img.freepik.com/free-photo/digital-art-fruit-illustration_23-2151773094.jpg?semt=ais_rp_progressive&w=740&q=80", farmerName: "Global Farms", location: "Mumbai, Maharashtra", quantity: 15, harvestDate: "2026-02-28", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.7, isFreshToday: false, distanceToUser: 25 },
    { id: 53, name: "Rambutan", price: 350, unit: "500 g", discountPercent: 0, lastWeekPrice: 330, category: "exotic", img: "https://thumbs.dreamstime.com/b/ai-generated-close-up-shot-rambutan-fruits-vibrant-red-skin-juicy-flesh-banana-leaves-image-captures-tropical-395446025.jpg", farmerName: "Global Farms", location: "Mumbai, Maharashtra", quantity: 20, harvestDate: "2026-02-25", deliveryOption: "Delivery", isOrganic: false, isVerified: true, rating: 4.5, isFreshToday: false, distanceToUser: 25 },
    { id: 54, name: "Mangosteen", price: 800, unit: "1 kg", discountPercent: 20, lastWeekPrice: 1000, category: "exotic", img: "https://img.freepik.com/premium-photo/mangosteen-fruit-isolated-white-background-perfect-recipes-health-blogs-generative-ai_804788-102027.jpg", farmerName: "Global Farms", location: "Mumbai, Maharashtra", quantity: 10, harvestDate: "2026-03-01", deliveryOption: "Delivery", isOrganic: true, isVerified: true, rating: 5.0, isFreshToday: false, distanceToUser: 25 },
    { id: 55, name: "Asparagus", price: 600, unit: "1 Bunch", discountPercent: 0, lastWeekPrice: 600, category: "exotic", img: "https://www.shutterstock.com/image-photo/asparagus-green-full-frame-vegetables-600nw-2584008187.jpg", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 15, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.8, isFreshToday: true, distanceToUser: 2 },
    { id: 56, name: "Cherry Tomatoes (Yellow)", price: 150, unit: "250 g", discountPercent: 5, lastWeekPrice: 160, category: "exotic", img: "https://www.farmersstop.com/cdn/shop/products/28961891057747.jpg", farmerName: "Urban Leaf", location: "Navi Mumbai", quantity: 25, harvestDate: "2026-03-02", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.9, isFreshToday: true, distanceToUser: 2 },
    { id: 57, name: "Mulberries", price: 200, unit: "1 Pack (200g)", discountPercent: 10, lastWeekPrice: 220, category: "exotic", img: "https://thumbs.dreamstime.com/b/raw-organic-mulberry-generate-ai-health-dessert-food-309354838.jpg", farmerName: "Pune Berry Co.", location: "Pune, Maharashtra", quantity: 30, harvestDate: "2026-03-03", deliveryOption: "Delivery/Pickup", isOrganic: true, isVerified: true, rating: 4.6, isFreshToday: true, distanceToUser: 8 }
];

// --- Application State ---
const nearbyShops = [
    {
        id: 101,
        name: "Patil Organic Farm",
        location: "Nashik, Maharashtra",
        lat: 19.9975,
        lng: 73.7898,
        rating: 4.8,
        reviews: [
            { user: "Amit K.", comment: "Best organic potatoes I've ever had!", rating: 5 },
            { user: "Priya S.", comment: "Fresh delivery and good packaging.", rating: 4 },
        ],
        type: "Organic Farm"
    },
    {
        id: 102,
        name: "Urban Leaf Hydroponics",
        location: "Navi Mumbai, Maharashtra",
        lat: 19.0330,
        lng: 73.0297,
        rating: 4.9,
        reviews: [
            { user: "Rahul R.", comment: "Amazing quality hydroponic lettuce.", rating: 5 },
        ],
        type: "Hydroponic Farm"
    },
    {
        id: 103,
        name: "Ramesh Fresh Produce",
        location: "Pune, Maharashtra",
        lat: 18.5204,
        lng: 73.8567,
        rating: 4.5,
        reviews: [
            { user: "Sunita M.", comment: "Always gets fresh seasonal veggies from here.", rating: 4 },
            { user: "Vikram G.", comment: "Prices are reasonable.", rating: 5 },
        ],
        type: "Local Retailer"
    },
    {
        id: 104,
        name: "Global Exotic Fruits",
        location: "Mumbai, Maharashtra",
        lat: 19.0760,
        lng: 72.8777,
        rating: 4.7,
        reviews: [
            { user: "Neha J.", comment: "Great variety of exotic fruits. A bit pricey but worth it.", rating: 4 },
            { user: "Karan T.", comment: "Avocados are top-notch.", rating: 5 },
        ],
        type: "Premium Vendor"
    }
];

let cart = [];
let wishlist = [];
let currentUser = null;
let currentCategory = 'all';

// --- Initialization ---
let map = null;

document.addEventListener("DOMContentLoaded", () => {
    // Load data from local storage
    loadAuth();
    loadCart();
    loadWishlist();

    // Initial Render
    setupHomepage();
    updateCartUI();
    updateUserUI();

    // Setup Banner
    startBannerAutoSlide();

    // Initialize Map
    initMap();

    // Check for saved delivery location
    const savedLocation = localStorage.getItem('agri_location');
    if (savedLocation) {
        document.getElementById('deliveryLocation').innerText = savedLocation;
    }
});

function setupHomepage() {
    displayProducts(products, "productContainer");

    // Fresh Deals
    const freshDeals = products.filter(p => p.discountPercent > 0 || p.isFreshToday);
    displayProducts(freshDeals, "freshDealsContainer", true);

    // Nearby Farmers (distance < 10)
    const nearby = products.filter(p => p.distanceToUser <= 10);
    displayProducts(nearby, "nearbyFarmersContainer", true);
}

// --- Map Integration ---
function initMap() {
    const mapEl = document.getElementById('mapContainer');
    if (!mapEl) return;

    // Set explicit height
    mapEl.style.height = '380px';
    mapEl.style.borderRadius = '16px';
    mapEl.style.overflow = 'hidden';

    map = L.map('mapContainer', {
        scrollWheelZoom: false,
        zoomControl: true
    }).setView([19.2, 73.2], 8);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(map);

    // Custom green marker icon
    function makeIcon(color) {
        return L.divIcon({
            html: '<div style="width:36px;height:36px;background:' + color + ';border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 3px 10px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><span style="transform:rotate(45deg);font-size:1rem;">🌾</span></div>',
            className: '',
            iconSize: [36, 36],
            iconAnchor: [18, 36],
            popupAnchor: [0, -38]
        });
    }

    const colors = ['#2e7d32', '#1565c0', '#6a1b9a', '#e65100'];

    nearbyShops.forEach((shop, i) => {
        const marker = L.marker([shop.lat, shop.lng], { icon: makeIcon(colors[i % colors.length]) }).addTo(map);

        marker.bindTooltip(shop.name, {
            permanent: true,
            direction: 'top',
            className: 'map-shop-tooltip'
        });

        marker.bindPopup(
            '<div style="font-family:DM Sans,sans-serif;min-width:180px;padding:4px;">' +
            '<b style="color:#2e7d32;font-size:0.95rem;">' + shop.name + '</b><br>' +
            '<span style="font-size:0.82rem;color:#555;">📍 ' + shop.location + '</span><br>' +
            '<span style="font-size:0.8rem;color:#888;">⭐ ' + shop.rating + '/5 · ' + shop.type + '</span><br>' +
            '<button onclick="openShopDetails(' + shop.id + ')" style="margin-top:8px;padding:6px 14px;background:#2e7d32;color:white;border:none;border-radius:8px;font-size:0.8rem;font-weight:600;cursor:pointer;width:100%;">View Shop →</button>' +
            '</div>'
        );
    });

    // Fix blank map on load
    setTimeout(function() { map.invalidateSize(); }, 400);
}

function focusMap() {
    const mapContainer = document.getElementById("mapContainer");
    mapContainer.style.display = "block";
    if (map) {
        map.invalidateSize(); // Fixes leaflet rendering issue when container is initially hidden
        map.setView([19.0760, 72.8777], 10); // Focus on Mumbai/Navi Mumbai area as an example
    }
    mapContainer.scrollIntoView({ behavior: 'smooth' });
}

function openShopDetails(shopId) {
    const shop = nearbyShops.find(s => s.id === shopId);
    if (!shop) return;

    // Populate Shop Details Modal
    document.getElementById("shopNameDetail").innerText = shop.name;
    document.getElementById("shopLocationDetail").innerHTML = `<i class="ri-map-pin-line"></i> ${shop.location}`;
    document.getElementById("shopRatingDetail").innerText = shop.rating;

    // Set a placeholder banner image based on shop type
    let bannerImg = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80";
    if (shop.type === "Hydroponic Farm") bannerImg = "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=1200&q=80";
    if (shop.type === "Premium Vendor") bannerImg = "https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?auto=format&fit=crop&w=1200&q=80";
    document.getElementById("shopBannerImg").src = bannerImg;

    // Show products by this shop/farmer (mock filtering)
    // Normally, products array would have a shopId. We'll use location or name match for dummy data.
    let shopProducts = products.filter(p => p.location.includes(shop.location.split(',')[0]));
    if (shopProducts.length === 0) shopProducts = products.slice(0, 4); // fallback

    displayProducts(shopProducts, "shopProducts", false);

    // Reviews section (Dynamic injection)
    let reviewsHtml = `<div style="margin-top: 30px; border-top: 1px solid var(--border-color); padding-top: 20px;">
        <h3>Customer Reviews</h3>
        <div style="display: flex; flex-direction: column; gap: 15px; margin-top: 15px;">`;

    shop.reviews.forEach(r => {
        let stars = '';
        for (let i = 0; i < 5; i++) {
            stars += `<i class="${i < r.rating ? 'ri-star-fill' : 'ri-star-line'}" style="color: #fbbf24;"></i>`;
        }
        reviewsHtml += `
            <div style="background: var(--background-color); padding: 15px; border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong>${r.user}</strong>
                    <div>${stars}</div>
                </div>
                <p class="text-muted" style="font-size: 0.95rem;">"${r.comment}"</p>
            </div>
        `;
    });

    reviewsHtml += `</div>
        <div style="margin-top: 20px;">
            <textarea placeholder="Write your review here..." style="width: 100%; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 10px; margin-bottom: 10px; resize: none; height: 80px;"></textarea>
            <button class="btn-primary" onclick="showToast('Review submitted successfully for moderation.', 'success')">Submit Review</button>
        </div>
    </div>`;

    document.getElementById("shopProducts").insertAdjacentHTML('afterend', reviewsHtml);

    // Open Modal
    document.getElementById("shopDetailsModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");

    // Ensure map popup is closed
    if (map) map.closePopup();
}

// --- Product Display & Filtering ---
function displayProducts(items, containerId = "productContainer", isSlider = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = `<p class="text-center text-muted col-span-full" style="grid-column: 1/-1; padding: 40px; width:100%;">No products found.</p>`;
        return;
    }

    items.forEach(product => {
        const displayCategory = getDisplayCategory(product);
        // Calculate original price if discounted
        let originalPriceHtml = '';
        if (product.discountPercent > 0) {
            const orig = Math.round(product.price / (1 - product.discountPercent / 100));
            originalPriceHtml = `<span class="original-price">₹${orig}</span>`;
        }

        // Market trend
        let trendHtml = '';
        if (product.lastWeekPrice > product.price) {
            trendHtml = `<span class="market-trend down"><i class="ri-arrow-down-line"></i>${Math.round((product.lastWeekPrice - product.price) / product.lastWeekPrice * 100)}% vs last week</span>`;
        } else if (product.lastWeekPrice < product.price) {
            trendHtml = `<span class="market-trend up"><i class="ri-arrow-up-line"></i>${Math.round((product.price - product.lastWeekPrice) / product.lastWeekPrice * 100)}% vs last week</span>`;
        } else {
            trendHtml = `<span class="market-trend text-muted"><i class="ri-subtract-line"></i>Stable price</span>`;
        }

        const isWishlisted = wishlist.includes(product.id);
        const cardStyle = isSlider ? 'min-width: 260px; max-width: 260px; scroll-snap-align: start;' : '';
        const stockLabel = product.quantity <= 0
            ? '<span class="stock out">Out of stock</span>'
            : (product.quantity < 20
                ? '<span class="stock low">Low stock</span>'
                : '<span class="stock in">In stock</span>');

        container.innerHTML += `
        <div class="card" style="${cardStyle}" onclick="openProductDetails(${product.id}, event)">
            ${product.discountPercent > 0 ? `<span class="discount-badge">${product.discountPercent}% OFF</span>` : ''}
            <span class="card-badge">${displayCategory}</span>
            <div class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this); event.stopPropagation();">
                <i class="ri-heart-${isWishlisted ? 'fill' : 'line'}"></i>
            </div>
            <div class="card-img-wrapper">
                <img src="${product.img}" alt="${product.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;"
                     onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=60';">
            </div>
            <div class="card-content">
                <h3 style="font-size:0.95rem; font-weight:700; line-height:1.3; margin-bottom:4px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${product.name}</h3>
                <p class="card-category" style="margin-bottom: 2px;"><i class="ri-store-2-line"></i> ${product.farmerName}</p>
                <p class="card-category" style="font-size: 0.75rem;"><i class="ri-map-pin-line"></i> ${product.location} (${product.distanceToUser}km)</p>
                <div style="display:flex; gap: 5px; margin-bottom: 8px; flex-wrap:wrap;">
                    ${product.isOrganic ? '<span style="font-size: 0.7rem; background:#dcfce7; color:#166534; padding: 2px 6px; border-radius: 4px; font-weight:600;"><i class="ri-leaf-line"></i> Organic</span>' : ''}
                    ${product.isVerified ? '<span style="font-size: 0.7rem; background:#dbeafe; color:#1e40af; padding: 2px 6px; border-radius: 4px; font-weight:600;"><i class="ri-verified-badge-fill"></i> Verified</span>' : ''}
                </div>
                <div class="unit-info">${product.unit}</div>
                ${stockLabel}
                ${trendHtml}
                <div class="card-footer">
                    <span class="price">${originalPriceHtml}₹${product.price}</span>
                    <button class="btn-add" onclick="addToCart(${product.id}); event.stopPropagation();" title="Add to Cart">
                        <i class="ri-add-line"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

function filterCategory(type, btnElement) {
    currentCategory = type;

    // Update active button state
    if (btnElement) {
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }

    // Scroll to grid
    document.getElementById("gridTitle").scrollIntoView({ behavior: 'smooth' });

    const gridTitle = document.getElementById("gridTitle");

    // Filter Logic
    if (type === "all") {
        gridTitle.innerText = "Explore All Products";
        displayProducts(products, "productContainer");
    } else if (type === "fresh") {
        gridTitle.innerText = "Today's Fresh Deals";
        displayProducts(products.filter(p => p.discountPercent > 0 || p.isFreshToday), "productContainer");
    } else if (type === "nearby") {
        gridTitle.innerText = "Buy From Nearby Farmers";
        displayProducts(products.filter(p => p.distanceToUser <= 10), "productContainer");
    } else {
        let title = "";
        if (type === "vegetables") title = "Vegetables";
        else if (type === "fruits") title = "Fruits";
        else if (type === "exotics") title = "Exotics & Premium Produce";
        else if (type === "organic") title = "Organic Products";
        else if (type === "hydroponic") title = "Hydroponic Produce";
        else if (type === "leafy") title = "Leafy Vegetables";
        else if (type === "herbs") title = "Herbs";
        else title = capitalize(type) + " Products";

        gridTitle.innerText = title;
        const filtered = products.filter(p => productMatchesFilter(p, type));
        displayProducts(filtered, "productContainer");
    }
}

function searchProduct() {
    const value = document.getElementById("searchBar").value.toLowerCase();
    const dropdown = document.getElementById("searchDropdown");

    const banner = document.querySelector('.banner-carousel');

    if (value.length === 0) {
        dropdown.classList.remove("active");
        if (banner) banner.style.display = 'block'; // Show banner again
        currentCategory = 'all';
        document.getElementById("gridTitle").innerText = "Explore All Products";
        displayProducts(products, "productContainer");
        return;
    }

    if (banner) banner.style.display = 'none'; // Hide banner during search
    document.getElementById("gridTitle").innerText = `Search Results for "${value}"`;

    const filtered = products.filter(p => p.name.toLowerCase().includes(value));
    displayProducts(filtered);

    // Populate Dropdown
    if (filtered.length > 0) {
        dropdown.innerHTML = filtered.slice(0, 5).map(p => `
            <div class="search-dropdown-item" onclick="openProductDetails(${p.id})">
                <img src="${p.img}" alt="${p.name}">
                <div class="search-dropdown-info">
                    <h4>${p.name}</h4>
                    <p>₹${p.price} per ${p.unit} • ${p.farmerName}</p>
                </div>
            </div>
        `).join('');
        dropdown.classList.add("active");

        // Scroll to grid if they just started typing
        if (value.length === 1) {
            document.getElementById("gridTitle").scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        dropdown.innerHTML = `<div style="padding: 15px; text-align: center; color: var(--text-secondary);">No products found</div>`;
        dropdown.classList.add("active");
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const searchContainer = document.querySelector('.search-container');
    const dropdown = document.getElementById("searchDropdown");
    if (searchContainer && !searchContainer.contains(e.target)) {
        if (dropdown) dropdown.classList.remove("active");
    }
});

// --- Cart Operations ---
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Check if exists
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast("Added " + product.name + " to cart", "success");
}

function updateQuantity(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }

        saveCart();
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showToast("Item removed from cart", "error");
}

function updateCartUI() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalPriceSpan = document.getElementById("totalPrice");

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="ri-shopping-cart-2-line" style="font-size: 3rem; color: var(--border-color); display:block; margin-bottom:10px;"></i>
                Your cart is empty.
            </div>`;
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            count += item.quantity;

            cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">₹${item.price}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
            `;
        });
    }

    totalPriceSpan.innerText = total;
    cartCount.innerText = count;

    // Hide badge if 0
    cartCount.style.display = count > 0 ? 'flex' : 'none';
}

function saveCart() {
    localStorage.setItem('agri_cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('agri_cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// --- Modals & UI Toggles ---
function toggleCart() {
    document.getElementById("cartSidebar").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closeCart() {
    document.getElementById("cartSidebar").classList.remove("active");
    updateOverlay();
}

function toggleUserModal() {
    document.getElementById("userModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function toggleFilters() {
    document.getElementById("filtersModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

let activePdId = null;

function openProductDetails(id, event) {
    if (event) event.stopPropagation();
    window.location.href = `product.html?id=${id}`;
}

function openProductDetailsModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    activePdId = id;

    // Populate Modal
    document.getElementById("pdImage").innerHTML = `<img src="${product.img}" style="width:100%; height:100%; object-fit:cover;"
    onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=60';">
    ${product.discountPercent > 0 ? `<span style="position:absolute; top:15px; left:15px; background:var(--danger-color); color:white; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:0.8rem;">${product.discountPercent}% OFF</span>` : ''}`;

    document.getElementById("pdName").innerText = product.name;
    document.getElementById("pdPrice").innerText = `₹${product.price}`;
    document.getElementById("pdUnit").innerText = `per ${product.unit}`;
    document.getElementById("pdFarmer").innerHTML = `<i class="ri-store-2-line"></i> ${product.farmerName}`;
    document.getElementById("pdLocation").innerHTML = `<i class="ri-map-pin-line"></i> ${product.location}`;
    document.getElementById("pdHarvest").innerHTML = `<i class="ri-calendar-line"></i> ${product.harvestDate}`;
    document.getElementById("pdDelivery").innerHTML = `<i class="ri-truck-line"></i> ${product.deliveryOption}`;
    const stockText = product.quantity <= 0
        ? '<i class="ri-close-circle-line"></i> Out of stock'
        : (product.quantity < 20
            ? '<i class="ri-alert-line"></i> Low stock'
            : '<i class="ri-checkbox-circle-line"></i> In stock');
    document.getElementById("pdStock").innerHTML = stockText;

    document.getElementById("pdRating").innerText = product.rating;

    let badgesHtml = `<span style="font-size: 0.75rem; background:var(--secondary-color); color:var(--text-primary); padding: 3px 8px; border-radius: var(--radius-sm); font-weight:bold;">${capitalize(product.category)}</span>`;
    if (product.isOrganic) badgesHtml += `<span style="font-size: 0.75rem; background:#dcfce7; color:#166534; padding: 3px 8px; border-radius: var(--radius-sm); font-weight:bold;"><i class="ri-leaf-line"></i> Organic Certified</span>`;
    if (product.isVerified) badgesHtml += `<span style="font-size: 0.75rem; background:#dbeafe; color:#1e40af; padding: 3px 8px; border-radius: var(--radius-sm); font-weight:bold;"><i class="ri-verified-badge-fill"></i> Verified Farmer</span>`;
    if (product.isFreshToday) badgesHtml += `<span style="font-size: 0.75rem; background:#fef9c3; color:#854d0e; padding: 3px 8px; border-radius: var(--radius-sm); font-weight:bold;"><i class="ri-sun-fill"></i> Fresh Today</span>`;

    document.getElementById("pdBadges").innerHTML = badgesHtml;

    const isWishlisted = wishlist.includes(product.id);
    document.getElementById("pdWishlistBtn").innerHTML = `<i class="ri-heart-${isWishlisted ? 'fill' : 'line'}" style="color:${isWishlisted ? 'var(--danger-color)' : 'inherit'}"></i>`;
    document.getElementById("pdWishlistBtn").style.borderColor = isWishlisted ? 'var(--danger-color)' : 'var(--border-color)';

    document.getElementById("pdQtySelect").value = "1";

    document.getElementById("productDetailsModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function addPDToCart() {
    if (!activePdId) return;
    const qty = parseInt(document.getElementById("pdQtySelect").value);

    const product = products.find(p => p.id === activePdId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === activePdId);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }

    saveCart();
    updateCartUI();
    showToast(`Added ${qty} ${product.unit} of ${product.name} to cart`, "success");
    closeAllModals();
}

function togglePDWishlist() {
    if (!activePdId) return;
    const btn = document.getElementById("pdWishlistBtn");
    toggleWishlist(activePdId, btn);

    // Update modal button style
    const isWishlisted = wishlist.includes(activePdId);
    btn.innerHTML = `<i class="ri-heart-${isWishlisted ? 'fill' : 'line'}" style="color:${isWishlisted ? 'var(--danger-color)' : 'inherit'}"></i>`;
    btn.style.borderColor = isWishlisted ? 'var(--danger-color)' : 'var(--border-color)';
}

function applyAdvancedFilters() {
    const maxPrice = parseInt(document.getElementById("filterPrice").value);
    const maxDist = parseInt(document.getElementById("filterDist").value);
    const organicOnly = document.getElementById("filterOrganic").checked;
    const freshOnly = document.getElementById("filterFresh").checked;

    let filtered = products.filter(p => {
        if (p.price > maxPrice) return false;
        if (p.distanceToUser > maxDist) return false;
        if (organicOnly && !p.isOrganic) return false;
        if (freshOnly && !p.isFreshToday && p.discountPercent === 0) return false;
        return true;
    });

    document.getElementById("gridTitle").innerText = "Filtered Results";
    displayProducts(filtered, "productContainer");

    closeAllModals();
    document.getElementById("gridTitle").scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
    document.getElementById("filterPrice").value = 500;
    document.getElementById("priceVal").innerText = 500;
    document.getElementById("filterDist").value = 50;
    document.getElementById("distVal").innerText = 50;
    document.getElementById("filterOrganic").checked = false;
    document.getElementById("filterFresh").checked = false;

    filterCategory('all', null);
    closeAllModals();
}

function closeAllModals() {
    document.querySelectorAll('.modal, .cart').forEach(el => el.classList.remove('active'));
    document.getElementById("overlay").classList.remove("active");

    // Cleanup dynamically injected reviews if modal is closed
    const reviewsSection = document.querySelector("#shopDetailsModal .modal-content > div:nth-child(3) > div:nth-child(4)");
    if (reviewsSection && reviewsSection.querySelector('h3') && reviewsSection.querySelector('h3').innerText === "Customer Reviews") {
        reviewsSection.remove();
    }
}

function updateOverlay() {
    // Only remove overlay if no modal or sidebar is active
    const activeModals = document.querySelectorAll('.modal.active, .cart.active');
    if (activeModals.length === 0) {
        document.getElementById("overlay").classList.remove("active");
    }
}

// --- Wishlist ---
function toggleWishlist(id, element) {
    const index = wishlist.indexOf(id);
    if (index > -1) {
        wishlist.splice(index, 1);
        element.classList.remove('active');
        element.innerHTML = '<i class="ri-heart-line"></i>';
        showToast("Removed from wishlist", "info");
    } else {
        wishlist.push(id);
        element.classList.add('active');
        element.innerHTML = '<i class="ri-heart-fill"></i>';
        showToast("Added to wishlist", "success");
    }
    localStorage.setItem('agri_wishlist', JSON.stringify(wishlist));
}

function loadWishlist() {
    const saved = localStorage.getItem('agri_wishlist');
    if (saved) {
        wishlist = JSON.parse(saved);
    }
}

function viewWishlist() {
    closeAllModals();
    currentCategory = 'wishlist'; // Custom category for rendering

    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));

    // Hide extra homepage sections to show ONLY wishlist
    const gridTitle = document.getElementById("gridTitle");
    if (gridTitle) gridTitle.innerHTML = '<i class="ri-heart-3-fill" style="color:var(--danger-color)"></i> Your Wishlist';

    const banner = document.querySelector('.banner-carousel');
    if (banner) banner.style.display = 'none';

    const categoryTabs = document.getElementById('categoryTabs');
    if (categoryTabs) categoryTabs.style.display = 'none';

    const freshDeals = document.getElementById('freshDealsContainer');
    if (freshDeals) {
        freshDeals.style.display = 'none';
        if (freshDeals.previousElementSibling) freshDeals.previousElementSibling.style.display = 'none';
    }

    const container = document.getElementById("productContainer");
    if (!container) {
        window.location.href = 'index.html?view=wishlist';
        return;
    }

    const filtered = products.filter(p => wishlist.includes(p.id));

    if (filtered.length === 0) {
        container.innerHTML = `<p class="text-center text-muted col-span-full" style="grid-column: 1/-1; padding: 40px; font-size: 1.1rem;">Your wishlist is empty. ❤️</p>`;
    } else {
        displayProducts(filtered, "productContainer");
    }
}

// --- Notifications ---
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const msgElement = document.getElementById("toastMsg");

    msgElement.innerText = message;

    toast.className = "toast"; // reset
    toast.classList.add(type);
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// --- Authentication ---
const API_BASE = "http://localhost:5000/api";
let currentAuthEmail = "";
let currentAuthData = null; // Store temp user data before OTP verification
let currentAuthToken = null; // Hold JWT until OTP is verified

function switchToLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginTabBtn").classList.add("active");
    document.getElementById("registerTabBtn").classList.remove("active");
    
    document.getElementById("authTitle").innerText = "Welcome Back";
    document.getElementById("authSubtitle").innerText = "Login to access your account";
}

function switchToRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("loginTabBtn").classList.remove("active");
    document.getElementById("registerTabBtn").classList.add("active");
    
    document.getElementById("authTitle").innerText = "Create Account";
    document.getElementById("authSubtitle").innerText = "Join AgriFresh today";
}

async function handleLoginAccount(e) {
    if (e) e.preventDefault();
    const email = document.getElementById("authEmail").value;
    const password = document.getElementById("authPassword").value;

    if (!email || !password) {
        showToast("Please enter email and password", "error");
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!data.success) { showToast(data.message || "Invalid email or password", "error"); return; }

        currentAuthEmail = email;
        currentAuthData = data.user;
        currentAuthToken = data.token;

        const otpRes = await fetch(`${API_BASE}/otp/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });
        const otpData = await otpRes.json();
        if (!otpData.success) { showToast(otpData.message || "Failed to send OTP", "error"); return; }

        showToast("OTP sent to " + email, "info");
        showOtpScreen();
    } catch (err) {
        showToast("Cannot reach server. Is the backend running?", "error");
    }
}

async function handleRegisterAccount(e) {
    if (e) e.preventDefault();
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const pwd = document.getElementById("regPassword").value;
    const confirmPwd = document.getElementById("regConfirmPassword").value;

    if (!name || !email || !pwd) { showToast("Please fill all fields", "error"); return; }
    if (pwd !== confirmPwd) { showToast("Passwords do not match", "error"); return; }

    try {
        const res = await fetch(`${API_BASE}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password: pwd })
        });
        const data = await res.json();
        if (!data.success) { showToast(data.message || "Registration failed", "error"); return; }

        currentAuthEmail = email;
        currentAuthData = data.user;
        currentAuthToken = data.token;

        const otpRes = await fetch(`${API_BASE}/otp/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });
        const otpData = await otpRes.json();
        if (!otpData.success) { showToast(otpData.message || "Failed to send OTP", "error"); return; }

        showToast("OTP sent to " + email, "info");
        showOtpScreen();
    } catch (err) {
        showToast("Cannot reach server. Is the backend running?", "error");
    }
}

// --- OTP Logic ---
function showOtpScreen() {
    document.getElementById("authView").style.display = "none";
    document.getElementById("otpView").style.display = "block";
    document.getElementById("otpEmailDisplay").innerText = currentAuthEmail;
    
    // Reset OTP boxes
    document.querySelectorAll(".otp-box").forEach(box => { box.value = ""; });
    document.querySelector(".otp-box").focus();
    
    startOtpTimer();
}

function cancelOtp() {
    document.getElementById("authView").style.display = "block";
    document.getElementById("otpView").style.display = "none";
    clearInterval(otpInterval);
}

async function verifyOtp() {
    const boxes = document.querySelectorAll(".otp-box");
    let otp = "";
    boxes.forEach(b => otp += b.value);

    if (otp.length < 6) { showToast("Please enter a valid 6-digit OTP", "error"); return; }

    try {
        const res = await fetch(`${API_BASE}/otp/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: currentAuthEmail, otp })
        });
        const data = await res.json();
        if (!data.success) { showToast(data.message || "Invalid OTP", "error"); return; }

        localStorage.setItem("agri_token", currentAuthToken);
        currentUser = currentAuthData;
        saveAuth();
        updateUserUI();
        closeAllModals();
        showToast("Authentication successful! Welcome.", "success");

        document.getElementById("authView").style.display = "block";
        document.getElementById("otpView").style.display = "none";
        clearInterval(otpInterval);
        currentAuthToken = null;
    } catch (err) {
        showToast("Cannot reach server. Is the backend running?", "error");
    }
}

function otpInput(el, idx) {
    if (el.value.length === 1 && idx < 5) {
        document.querySelectorAll(".otp-box")[idx + 1].focus();
    }
}

function otpKeydown(e, el, idx) {
    if (e.key === "Backspace" && el.value.length === 0 && idx > 0) {
        document.querySelectorAll(".otp-box")[idx - 1].focus();
    }
}

let otpInterval;
function startOtpTimer() {
    let timeLeft = 300; // 5 mins
    const timerDisplay = document.getElementById("otpCountdown");
    const resendBtn = document.getElementById("otpResendBtn");
    const timerText = document.getElementById("otpTimerText");
    
    resendBtn.style.display = "none";
    timerText.style.display = "inline";
    
    clearInterval(otpInterval);
    otpInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(otpInterval);
            timerText.style.display = "none";
            resendBtn.style.display = "inline-block";
        }
    }, 1000);
}

async function resendOtp() {
    try {
        const res = await fetch(`${API_BASE}/otp/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: currentAuthEmail })
        });
        const data = await res.json();
        showToast(data.success ? "OTP resent to your email!" : (data.message || "Failed to resend"), data.success ? "info" : "error");
        if (data.success) startOtpTimer();
    } catch (err) {
        showToast("Cannot reach server. Is the backend running?", "error");
    }
}

function togglePwdVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("ri-eye-line");
        icon.classList.add("ri-eye-off-line");
    } else {
        input.type = "password";
        icon.classList.remove("ri-eye-off-line");
        icon.classList.add("ri-eye-line");
    }
}

function updateUserUI() {
    const authView = document.getElementById("authView");
    const profileView = document.getElementById("profileView");
    const userBtn = document.getElementById("userBtn");
    const farmerLink = document.getElementById("farmerDashboardLink");
    const profileWallet = document.getElementById("profileWallet");

    if (currentUser) {
        authView.style.display = "none";
        profileView.style.display = "block";
        document.getElementById("profileName").innerText = currentUser.name;
        document.getElementById("profileContact").innerText = currentUser.email;
        userBtn.innerHTML = `<i class="ri-user-star-fill" style="color:var(--primary-color)"></i>`;

        profileWallet.innerText = `₹${currentUser.walletBalance}`;

        if (currentUser.role === "farmer") {
            farmerLink.style.display = "block";
        } else {
            farmerLink.style.display = "none";
        }
    } else {
        authView.style.display = "block";
        profileView.style.display = "none";
        userBtn.innerHTML = `<i class="ri-user-line"></i>`;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('agri_user');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    updateUserUI();
    showToast("Logged out successfully", "success");
    closeAllModals();
}

function saveAuth() {
    localStorage.setItem('agri_user', JSON.stringify(currentUser));
}

function loadAuth() {
    const saved = localStorage.getItem('agri_user');
    if (saved) {
        currentUser = JSON.parse(saved);
    }
}

// --- Location & Addresses ---
function promptLocation() {
    openAddressManager();
}

function openAddressManager() {
    closeAllModals();
    document.getElementById("addressModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
    renderSavedAddresses();
}

function closeAddressModal() {
    document.getElementById("addressModal").classList.remove("active");
    updateOverlay();
}

function useCurrentLocation() {
    if (!navigator.geolocation) { showToast("Geolocation not supported", "error"); return; }
    const btn = document.querySelector('[onclick="useCurrentLocation()"]');
    if (btn) { btn.innerHTML = '<i class="ri-loader-4-line" style="animation:spin 1s linear infinite;"></i> Detecting...'; btn.disabled = true; }
    showToast("Detecting your location...", "info");
    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            const { latitude: lat, longitude: lng } = pos.coords;
            let address = lat.toFixed(4) + ", " + lng.toFixed(4);
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
                const data = await res.json();
                const a = data.address;
                const parts = [a.road||a.suburb, a.suburb||a.neighbourhood, a.city||a.town||a.village, a.postcode].filter(Boolean);
                address = parts.join(", ");
            } catch(e) {}
            if (btn) { btn.innerHTML = '<i class="ri-gps-line"></i> Use Current Location'; btn.disabled = false; }
            showLocationConfirm(address, lat, lng);
        },
        (err) => {
            if (btn) { btn.innerHTML = '<i class="ri-gps-line"></i> Use Current Location'; btn.disabled = false; }
            const msgs = { 1:"Location permission denied.", 2:"Unable to detect.", 3:"Request timed out." };
            showToast(msgs[err.code] || "Location error", "error");
        },
        { timeout: 10000, enableHighAccuracy: true }
    );
}

function showLocationConfirm(address, lat, lng) {
    const existing = document.getElementById('locationConfirmBox');
    if (existing) existing.remove();
    const box = document.createElement('div');
    box.id = 'locationConfirmBox';
    box.style.cssText = 'margin-top:14px;background:#f0faf0;border:1.5px solid #a5d6a7;border-radius:12px;padding:14px 16px;';
    box.innerHTML = `<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:12px;"><i class="ri-map-pin-2-fill" style="color:#2e7d32;font-size:1.2rem;margin-top:2px;flex-shrink:0;"></i><div><div style="font-size:0.8rem;color:#4a6741;font-weight:700;margin-bottom:3px;">Detected Location</div><div style="font-size:0.88rem;color:#1a2e1a;font-weight:600;">${address}</div></div></div><div style="display:flex;gap:8px;"><button onclick="confirmLocation('${address.replace(/'/g,"\'")}',${lat},${lng})" style="flex:1;padding:9px;background:#2e7d32;color:white;border:none;border-radius:8px;font-size:0.85rem;font-weight:700;cursor:pointer;"><i class="ri-check-line"></i> Yes, Use This</button><button onclick="document.getElementById('locationConfirmBox').remove()" style="flex:1;padding:9px;background:white;color:#2e7d32;border:1.5px solid #2e7d32;border-radius:8px;font-size:0.85rem;font-weight:700;cursor:pointer;"><i class="ri-close-line"></i> Cancel</button></div>`;
    const btn = document.querySelector('[onclick="useCurrentLocation()"]');
    if (btn) btn.insertAdjacentElement('afterend', box);
}

function confirmLocation(address, lat, lng) {
    localStorage.setItem('agri_location', address);
    document.getElementById('deliveryLocation').innerText = address;
    const checkoutInput = document.getElementById('checkoutAddress');
    if (checkoutInput) checkoutInput.value = address;
    if (typeof map !== 'undefined' && map) map.setView([lat, lng], 13);
    const box = document.getElementById('locationConfirmBox');
    if (box) box.remove();
    showToast('📍 Location saved: ' + address, 'success');
    closeAddressModal();
}

function saveNewAddress(e) {
    e.preventDefault();
    const val = document.getElementById("newAddressText").value;

    if (currentUser) {
        if (!currentUser.addresses) currentUser.addresses = [];
        currentUser.addresses.push(val);
        saveAuth();
    }

    // Set as active
    document.getElementById("deliveryLocation").innerText = val;
    localStorage.setItem('agri_location', val);

    // Auto fill checkout
    const checkoutInput = document.getElementById("checkoutAddress");
    if (checkoutInput) checkoutInput.value = val;

    // Simple mock logic to re-center map based on address text match to shops
    if (map) {
        let foundShop = nearbyShops.find(s => val.toLowerCase().includes(s.location.split(',')[0].toLowerCase()));
        if (foundShop) {
            map.setView([foundShop.lat, foundShop.lng], 11);
        } else {
            // Default general Maharashtra focus
            map.setView([19.0, 73.0], 8);
        }
    }

    showToast("Address saved!", "success");
    document.getElementById("newAddressText").value = "";
    renderSavedAddresses();

    setTimeout(() => closeAddressModal(), 500);
}

function renderSavedAddresses() {
    const container = document.getElementById("savedAddressesList");
    container.innerHTML = "";

    if (!currentUser || !currentUser.addresses || currentUser.addresses.length === 0) {
        container.innerHTML = "<p class='text-muted text-center' style='padding: 20px 0;'>No saved addresses found.</p>";
        return;
    }

    const currentLoc = document.getElementById("deliveryLocation").innerText;

    currentUser.addresses.forEach((addr, idx) => {
        const isSelected = addr === currentLoc;
        container.innerHTML += `
            <div class="address-card ${isSelected ? 'selected' : ''}" onclick="selectSavedAddress('${addr}')">
                <h4>Address ${idx + 1} ${isSelected ? '<i class="ri-check-line text-primary"></i>' : ''}</h4>
                <p>${addr}</p>
            </div>
        `;
    });
}

function selectSavedAddress(addr) {
    document.getElementById("deliveryLocation").innerText = addr;
    localStorage.setItem('agri_location', addr);

    // Auto fill checkout
    const checkoutInput = document.getElementById("checkoutAddress");
    if (checkoutInput) checkoutInput.value = addr;

    // Simple mock logic to re-center map based on address text match
    if (map) {
        let foundShop = nearbyShops.find(s => addr.toLowerCase().includes(s.location.split(',')[0].toLowerCase()));
        if (foundShop) {
            map.setView([foundShop.lat, foundShop.lng], 11);
        } else {
            // Default general focus
            map.setView([19.0, 73.0], 8);
        }
    }

    showToast("Address selected", "success");
    renderSavedAddresses();
    setTimeout(() => closeAddressModal(), 500);
}

// --- Checkout System ---
let currentDiscount = 0;

function applyCoupon() {
    const code = document.getElementById("couponCode").value.toUpperCase();
    if (code === "FRESH20") {
        currentDiscount = 20; // flat 20 off
        showToast("Coupon Applied! ₹20 Off.", "success");
        openCheckout(); // re-render bill
    } else {
        currentDiscount = 0;
        showToast("Invalid Coupon Code", "error");
        openCheckout(); // re-render bill
    }
}

function togglePaymentFields() {
    const method = document.getElementById("checkoutPayment").value;
    const upiFields = document.getElementById("upiFields");
    const cardFields = document.getElementById("cardFields");
    const qrFields = document.getElementById("qrFields");

    // Hide all first
    upiFields.style.display = "none";
    cardFields.style.display = "none";
    qrFields.style.display = "none";

    // Reset required attributes
    document.getElementById("upiId").removeAttribute("required");
    document.getElementById("cardNumber").removeAttribute("required");
    document.getElementById("cardCvv").removeAttribute("required");

    if (method === "upi") {
        upiFields.style.display = "block";
        document.getElementById("upiId").setAttribute("required", "true");
    } else if (method === "card") {
        cardFields.style.display = "block";
        document.getElementById("cardNumber").setAttribute("required", "true");
        document.getElementById("cardCvv").setAttribute("required", "true");
    } else if (method === "qr") {
        qrFields.style.display = "block";
    }
}

function openCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!", "error");
        return;
    }
    if (!currentUser) {
        showToast("Please login to proceed", "error");
        closeCart();
        toggleUserModal();
        return;
    }

    // Populate summary
    const total = document.getElementById("totalPrice").innerText;

    // Build bill template
    let billHTML = ``;
    let maxDistance = 0;
    cart.forEach(item => {
        billHTML += `<div class="bill-row"><span>${item.name} (x${item.quantity})</span><span>₹${item.price * item.quantity}</span></div>`;
        if (item.distanceToUser > maxDistance) maxDistance = item.distanceToUser;
    });

    let subtotal = parseInt(total);
    let deliveryFee = 0;

    // Dynamic Delivery Charges based on Distance
    if (subtotal < 1000) { // Free delivery above 1000
        deliveryFee = maxDistance <= 10 ? 30 : (maxDistance <= 50 ? 60 : 100);
    }

    billHTML += `<div class="bill-row"><span>Delivery Fee ${deliveryFee === 0 ? '(Free over ₹1000)' : `(${maxDistance}km)`}</span><span>₹${deliveryFee}</span></div>`;

    if (currentDiscount > 0) {
        billHTML += `<div class="bill-row" style="color: var(--success-color);"><span>Coupon Discount</span><span>-₹${currentDiscount}</span></div>`;
    }

    let finalAmount = subtotal + deliveryFee - currentDiscount;
    if (finalAmount < 0) finalAmount = 0;

    billHTML += `<div class="bill-row total"><span>Total Summary</span><span>₹${finalAmount}</span></div>`;

    document.getElementById("checkoutBillSummary").innerHTML = billHTML;
    document.getElementById("checkoutPayBtnAmount").innerText = `₹${finalAmount}`;

    // Show modal
    closeCart();
    document.getElementById("checkoutModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");

    // Reset Views
    document.getElementById("checkoutFormView").style.display = "block";
    document.getElementById("checkoutSuccessView").style.display = "none";
    togglePaymentFields(); // Ensure correct fields are showing based on default dropdown value
}

function validatePaymentFields(method) {
    if (method === "wallet") {
        const totalAmtElement = document.getElementById("checkoutPayBtnAmount").innerText;
        const totalAmt = parseInt(totalAmtElement.replace('₹', '')) || 0;
        if (!currentUser || currentUser.walletBalance < totalAmt) {
            showToast(`Insufficient Wallet Balance! (Bal: ₹${currentUser ? currentUser.walletBalance : 0})`, "error");
            return false;
        }
    } else if (method === "upi") {
        const upi = document.getElementById("upiId").value;
        if (!upi || !upi.includes("@")) {
            showToast("Please enter a valid UPI ID", "error");
            return false;
        }
    } else if (method === "card") {
        const card = document.getElementById("cardNumber").value;
        const cvv = document.getElementById("cardCvv").value;
        if (!card || card.length !== 16 || isNaN(card)) {
            showToast("Please enter a valid 16-digit Card Number", "error");
            return false;
        }
        if (!cvv || cvv.length !== 3 || isNaN(cvv)) {
            showToast("Please enter a valid 3-digit CVV", "error");
            return false;
        }
    }
    return true;
}

function processPayment() {
    const address = document.getElementById("checkoutAddress").value;
    const method = document.getElementById("checkoutPayment").value;

    if (!address) {
        showToast("Please enter a delivery address", "error");
        return;
    }

    if (!validatePaymentFields(method)) return;

    // Simulate Processing Delay
    const btn = document.querySelector("#checkoutFormView .btn-primary");
    const originalText = btn.innerHTML;
    btn.innerHTML = `<i class="ri-loader-4-line" style="animation: spin 1s linear infinite;"></i> Processing Payment...`;
    btn.disabled = true;
    showToast("Payment Processing...", "info");

    setTimeout(() => {
        showToast("Payment Successfully Captured!", "success");
        btn.innerHTML = `<i class="ri-loader-4-line" style="animation: spin 1s linear infinite;"></i> Creating Order...`;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;

            // Finalize Bill
            const receiptCode = "ORD" + Math.floor(100000 + Math.random() * 900000);

            let paymentText = "Cash Pending";
            if (method === "upi") paymentText = "UPI Transferred";
            if (method === "card") paymentText = "Card Paid";
            if (method === "razorpay") paymentText = "Razorpay Processed";

            const btnAmountText = document.getElementById("checkoutPayBtnAmount").innerText;
            if (method === "wallet") {
                paymentText = "Wallet Paid";
                if (currentUser) {
                    currentUser.walletBalance -= parseInt(btnAmountText.replace('₹', ''));
                }
            }

            let receiptHTML = `
                <div class="bill-row"><span>Order ID</span><span>#${receiptCode}</span></div>
                <div class="bill-row"><span>Payment Status</span><span class="text-primary">${paymentText}</span></div>
                <div class="bill-row"><span>Delivery To</span><span style="max-width: 60%; text-align:right">${address.substring(0, 25)}...</span></div>
            `;
            document.getElementById("finalReceipt").innerHTML = receiptHTML;

            // Save Order to History
            if (currentUser) {
                if (!currentUser.orders) currentUser.orders = [];
                const finalTotal = document.getElementById("checkoutPayBtnAmount").innerText;
                const orderDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

                currentUser.orders.push({
                    id: receiptCode,
                    date: orderDate,
                    items: [...cart],
                    total: finalTotal,
                    address: address,
                    status: 'Order Placed' // Order Placed, Processing, Out for Delivery, Delivered
                });
                saveAuth();
            }

            // Swap views
            document.getElementById("checkoutFormView").style.display = "none";
            document.getElementById("checkoutSuccessView").style.display = "block";

            // Clear cart & coupons
            cart = [];
            currentDiscount = 0;
            document.getElementById("couponCode").value = "";
            document.getElementById("upiId").value = "";
            document.getElementById("cardNumber").value = "";
            document.getElementById("cardCvv").value = "";

            saveCart();
            updateCartUI();
        }, 800); // 0.8s creating order
    }, 1500); // 1.5s delay payment
}

// --- Order History Tracking ---
function renderOrderCard(order) {
    const currentStatus = order.status || 'Order Placed';
    const statusMap = {
        'Order Placed':     { cls: 'status-placed',     label: '📋 Order Placed' },
        'Processing':       { cls: 'status-processing',  label: '⏳ Processing' },
        'Out for Delivery': { cls: 'status-delivery',    label: '🚚 Out for Delivery' },
        'Delivered':        { cls: 'status-delivered',   label: '✅ Delivered' },
        'Cancelled':        { cls: 'status-cancelled',   label: '❌ Cancelled' },
        'Refund Requested': { cls: 'status-cancelled',   label: '💰 Refund Requested' },
        'Replacement Requested': { cls: 'status-processing', label: '🔄 Replacement Requested' },
    };
    const statusInfo = statusMap[currentStatus] || { cls: 'status-placed', label: currentStatus };

    // Items rows
    const itemsHtml = (order.items || []).map(i => `
        <div class="order-item-row">
            <span class="order-item-name"><i class="ri-leaf-line" style="color:var(--primary-color);margin-right:4px;"></i>${i.name}</span>
            <span class="order-item-qty">x${i.quantity}</span>
            <span class="order-item-price">₹${(i.price * i.quantity) || ''}</span>
        </div>`).join('');

    // Stepper
    const showStepper = ['Order Placed','Processing','Out for Delivery','Delivered'].includes(currentStatus);
    const stepStates = { 'Order Placed': [1,0,0,0], 'Processing': [2,1,0,0], 'Out for Delivery': [2,2,1,0], 'Delivered': [2,2,2,2] };
    const states = stepStates[currentStatus] || [0,0,0,0];
    const stepClass = s => s === 2 ? 'completed' : s === 1 ? 'active' : '';
    const progressWidth = { 'Order Placed': '0%', 'Processing': '33%', 'Out for Delivery': '66%', 'Delivered': '100%' };

    const stepperHtml = showStepper ? `
        <div class="tracking-stepper">
            <div class="tracking-progress" style="width:${progressWidth[currentStatus] || '0%'}"></div>
            <div class="step ${stepClass(states[0])}"><div class="step-icon"><i class="ri-file-list-3-line"></i></div><span class="step-label">Placed</span></div>
            <div class="step ${stepClass(states[1])}"><div class="step-icon"><i class="ri-time-line"></i></div><span class="step-label">Processing</span></div>
            <div class="step ${stepClass(states[2])}"><div class="step-icon"><i class="ri-truck-line"></i></div><span class="step-label">On the Way</span></div>
            <div class="step ${stepClass(states[3])}"><div class="step-icon"><i class="ri-home-smile-line"></i></div><span class="step-label">Delivered</span></div>
        </div>` : '';

    // Actions
    let actionsHtml = '';
    if (['Order Placed','Processing','Out for Delivery'].includes(currentStatus)) {
        actionsHtml = `<button class="btn-outline-danger" onclick="cancelOrder('${order.id}')"><i class="ri-close-circle-line"></i> Cancel</button>`;
    } else if (currentStatus === 'Delivered') {
        actionsHtml = `
            <button class="btn-outline-primary" onclick="requestReplacement('${order.id}')"><i class="ri-repeat-line"></i> Replacement</button>
            <button class="btn-outline-danger" onclick="requestRefund('${order.id}')"><i class="ri-refund-2-line"></i> Refund</button>`;
    }

    return `
        <div class="order-card">
            <div class="order-card-top">
                <div class="order-header">
                    <span class="order-id"><i class="ri-receipt-line"></i> ${order.id}</span>
                    <span class="order-status-badge ${statusInfo.cls}">${statusInfo.label}</span>
                </div>
                <div class="order-items-grid">${itemsHtml || '<div class="order-item-row"><span class="order-item-name">Items not available</span></div>'}</div>
                <div class="order-summary-row">
                    <span class="order-date-info"><i class="ri-calendar-line"></i> ${order.date || 'N/A'}</span>
                    <span class="order-total-amount">${order.total || '₹0'}</span>
                </div>
            </div>
            ${stepperHtml}
            <div class="order-card-footer">
                <div class="order-actions">${actionsHtml}</div>
                <button class="btn-danger" onclick="deleteOrder('${order.id}')" title="Delete"><i class="ri-delete-bin-line"></i></button>
            </div>
        </div>`;
}

function openOrderHistory(filterStatus = 'all') {
    if (!currentUser) { showToast("Please login first", "error"); return; }
    closeAllModals();
    const modal = document.getElementById("ordersModal");
    modal.classList.add("active");
    document.getElementById("overlay").classList.add("active");
    renderOrdersList(filterStatus);
}

function renderOrdersList(filterStatus = 'all') {
    const container = document.getElementById("ordersListContainer");
    const countText = document.getElementById("ordersCountText");
    const orders = currentUser?.orders || [];
    const filtered = filterStatus === 'all' ? orders : orders.filter(o => (o.status || 'Order Placed') === filterStatus);
    const reversed = [...filtered].reverse();

    if (countText) countText.textContent = `${orders.length} order${orders.length !== 1 ? 's' : ''} total`;

    if (!reversed.length) {
        container.innerHTML = `
            <div class="orders-empty-state">
                <i class="ri-shopping-bag-3-line"></i>
                <h3>${filterStatus === 'all' ? 'No orders yet!' : `No ${filterStatus} orders`}</h3>
                <p>${filterStatus === 'all' ? 'Start shopping to see your orders here.' : 'Try a different filter.'}</p>
            </div>`;
        return;
    }
    container.innerHTML = reversed.map(renderOrderCard).join('');
}

function filterOrders(status, btn) {
    document.querySelectorAll('.orders-filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderOrdersList(status);
}

// --- Banner Logic ---
let currentSlide = 0;
let slideInterval;

function initBanner() {
    const slides = document.querySelectorAll('.banner-slides .slide');
    if (slides.length === 0) return;
    document.getElementById("bannerSlides").style.transform = `translateX(-${currentSlide * 100}%)`;

    document.querySelectorAll('.banner-indicators .indicator').forEach((ind, idx) => {
        ind.classList.toggle('active', idx === currentSlide);
    });
}

function moveBanner(dir) {
    const slides = document.querySelectorAll('.banner-slides .slide');
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    initBanner();
    resetBannerAutoSlide();
}

function setBanner(idx) {
    currentSlide = idx;
    initBanner();
    resetBannerAutoSlide();
}

function startBannerAutoSlide() {
    slideInterval = setInterval(() => {
        moveBanner(1);
    }, 4000); // 4 seconds
}

function resetBannerAutoSlide() {
    clearInterval(slideInterval);
    startBannerAutoSlide();
}

// --- Order Actions ---
function cancelOrder(id) {
    const reason = prompt("Reason for Cancellation:\n1. Price is too high\n2. Found better alternative\n3. Ordered by mistake\n4. Delivery takes too long\n5. Other\n\nPlease enter your reason:");
    if (reason && reason.trim() !== "") {
        const order = currentUser.orders.find(o => o.id === id);
        if (order) {
            order.status = 'Cancelled';
            order.cancelReason = reason;
            saveAuth();
            openOrderHistory();
            showToast("Order cancelled successfully", "info");
        }
    }
}

function deleteOrder(id) {
    if (confirm("Are you sure you want to permanently delete this order record?")) {
        currentUser.orders = currentUser.orders.filter(o => o.id !== id);
        saveAuth();
        openOrderHistory();
        showToast("Order record deleted", "success");
    }
}

function requestRefund(id) {
    const reason = prompt("Reason for Refund:\n1. Quality issue\n2. Defective / Damaged\n3. Item missing\n4. Wrong item delivered\n\nPlease enter your reason:");
    if (reason && reason.trim() !== "") {
        const order = currentUser.orders.find(o => o.id === id);
        if (order) {
            order.status = 'Refund Requested';
            order.refundReason = reason;
            saveAuth();
            openOrderHistory();
            showToast("Refund request submitted. We will process it shortly.", "success");
        }
    }
}

function requestReplacement(id) {
    const reason = prompt("Please briefly describe why you need a replacement (e.g. damaged, wrong item):");
    if (reason) {
        const order = currentUser.orders.find(o => o.id === id);
        if (order) {
            order.status = 'Replacement Requested';
            order.replacementReason = reason;
            saveAuth();
            openOrderHistory();
            showToast("Replacement request submitted.", "success");
        }
    }
}

// --- Farmer Actions ---
function openFarmerDashboard() {
    closeAllModals();
    document.getElementById("farmerModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function handleAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById("farmProdName").value;
    const price = document.getElementById("farmProdPrice").value;
    const unit = document.getElementById("farmProdUnit").value;
    const qty = document.getElementById("farmProdQty").value;
    const imgUrl = document.getElementById("farmProdImg").value;
    const cat = document.getElementById("farmProdCat").value;
    const isFresh = document.getElementById("farmProdFresh").checked;

    // Add to mock db conceptually
    const newProd = {
        id: products.length + 50, // mock id
        name: name,
        price: parseInt(price),
        unit: unit,
        discountPercent: isFresh ? 5 : 0,
        lastWeekPrice: parseInt(price),
        category: cat,
        img: imgUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=60",
        farmerName: currentUser.name,
        location: "Local Farm",
        quantity: parseInt(qty),
        harvestDate: new Date().toLocaleDateString('en-US'),
        deliveryOption: "Delivery/Pickup",
        isOrganic: true,
        isVerified: true,
        rating: 5.0,
        isFreshToday: isFresh,
        distanceToUser: 2
    };

    products.unshift(newProd); // Add to beginning
    setupHomepage(); // Re-render grid

    showToast("Product listed successfully!", "success");
    e.target.reset();
}

// Utility
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// --- Category Helpers for Display & Filtering ---
const FRUIT_KEYWORDS = ['apple', 'banana', 'mango', 'orange', 'watermelon', 'pomegranate', 'papaya', 'guava', 'lemon'];
const HERB_KEYWORDS = ['coriander', 'mint', 'basil', 'parsley', 'thyme', 'oregano', 'dill'];

function isFruit(product) {
    const name = product.name.toLowerCase();
    return FRUIT_KEYWORDS.some(k => name.includes(k));
}

function isHerb(product) {
    const name = product.name.toLowerCase();
    return HERB_KEYWORDS.some(k => name.includes(k));
}

function isHydroponic(product) {
    const name = product.name.toLowerCase();
    const farmer = product.farmerName.toLowerCase();
    return name.includes('hydroponic') || farmer.includes('hydroponic');
}

function getDisplayCategory(product) {
    if (isHerb(product)) return 'Herbs';
    if (product.category === 'leafy') return 'Leafy Vegetables';
    if (isHydroponic(product)) return 'Hydroponic Produce';
    if (product.category === 'exotic') return 'Exotics & Premium Produce';
    if (isFruit(product)) return 'Fruits';
    if (product.isOrganic) return 'Organic Products';
    return 'Vegetables';
}

function productMatchesFilter(product, type) {
    switch (type) {
        case 'vegetables':
            return ['Vegetables', 'Leafy Vegetables'].includes(getDisplayCategory(product));
        case 'fruits':
            return getDisplayCategory(product) === 'Fruits';
        case 'exotics':
            return getDisplayCategory(product) === 'Exotics & Premium Produce';
        case 'organic':
            return getDisplayCategory(product) === 'Organic Products';
        case 'hydroponic':
            return getDisplayCategory(product) === 'Hydroponic Produce';
        case 'leafy':
            return getDisplayCategory(product) === 'Leafy Vegetables';
        case 'herbs':
            return getDisplayCategory(product) === 'Herbs';
        default:
            return true;
    }
}
// --- Sidebar ---
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    updateSidebarUser();
    updateSidebarCart();
}

function closeSidebarNav() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
}

function updateSidebarUser() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    const nameEl = document.getElementById('sidebarUserName');
    const emailEl = document.getElementById('sidebarUserEmail');
    if (token && user) {
        const u = JSON.parse(user);
        nameEl.textContent = u.name || 'User';
        emailEl.textContent = u.email || '';
    } else {
        nameEl.textContent = 'Welcome!';
        emailEl.textContent = 'Sign in to continue';
    }
}

function updateSidebarCart() {
    const count = document.getElementById('cartCount');
    const badge = document.getElementById('sidebarCartCount');
    if (badge && count) badge.textContent = count.textContent;
}

function showSidebarSection(section) {
    closeSidebarNav();
    if (section === 'orders') { openOrderHistory(); return; }
    if (section === 'settings') { openSettingsModal(); return; }
    if (section === 'profile') { toggleUserModal(); return; }
    if (section === 'dashboard') { window.location.href = 'dashboard.html'; return; }
    if (section === 'manage') { window.location.href = 'manage.html'; return; }
    if (section === 'wishlist') { viewWishlist(); return; }
    showToast('Coming soon!', 'info');
}

function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    closeSidebarNav();
    showToast('Logged out successfully!', 'success');
    updateSidebarUser();
}

// Sync cart badge with sidebar
const _origUpdateCart = typeof updateCartCount === 'function' ? updateCartCount : null;
setInterval(updateSidebarCart, 1000);

// --- Account Modal Functions ---
function switchToLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginTabBtn').classList.add('active');
    document.getElementById('registerTabBtn').classList.remove('active');
}

function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('registerTabBtn').classList.add('active');
    document.getElementById('loginTabBtn').classList.remove('active');
}

function togglePwdVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('ri-eye-line', 'ri-eye-off-line');
    } else {
        input.type = 'password';
        icon.classList.replace('ri-eye-off-line', 'ri-eye-line');
    }
}

// handleLoginAccount defined above

// handleRegisterAccount defined above

function showAccountProfileView() {
    const user = currentUser || JSON.parse(localStorage.getItem('user') || '{}');
    document.getElementById('authView').style.display = 'none';
    document.getElementById('profileView').style.display = 'block';
    document.getElementById('profileName').textContent = user.name || 'User';
    document.getElementById('profileContact').textContent = user.email || '';
    document.getElementById('editName').value = user.name || '';
    document.getElementById('editEmail').value = user.email || '';
    document.getElementById('editPhone').value = user.phone || '';
    document.getElementById('editAddress').value = user.address || '';
}

function switchAccountTab(tabId, btn) {
    document.querySelectorAll('.account-tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.account-tab').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).style.display = 'block';
    btn.classList.add('active');
    if (tabId === 'ordersTab') loadAccountOrders();
}

function loadAccountOrders() {
    const orders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    const container = document.getElementById('accountOrdersList');
    if (!orders.length) {
        container.innerHTML = `<div style="text-align:center; padding:30px 0;">
            <i class="ri-shopping-bag-3-line" style="font-size:3rem; color:var(--border-color);"></i>
            <p style="margin-top:10px; color:var(--text-secondary);">No orders yet</p>
            <p style="font-size:0.85rem; color:var(--text-secondary);">Start shopping to see your orders here!</p>
        </div>`;
        return;
    }
    container.innerHTML = orders.map(order => `
        <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); padding:14px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-weight:600; font-size:0.9rem;">#${order.id}</span>
                <span style="background:#e8f5e9; color:var(--primary-color); padding:3px 10px; border-radius:var(--radius-full); font-size:0.75rem; font-weight:600;">${order.status || 'Processing'}</span>
            </div>
            <div style="font-size:0.85rem; color:var(--text-secondary);">${order.items?.length || 0} item(s) • ₹${order.total || 0}</div>
            <div style="font-size:0.78rem; color:var(--text-secondary); margin-top:4px;">${order.date || ''}</div>
        </div>
    `).join('');
}

function saveProfile() {
    const name = document.getElementById('editName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    if (!name || !email) return showToast('Name and email are required', 'error');
    if (currentUser) {
        currentUser.name = name;
        currentUser.email = email;
        currentUser.phone = document.getElementById('editPhone').value.trim();
        currentUser.address = document.getElementById('editAddress').value.trim();
        saveAuth();
        localStorage.setItem('user', JSON.stringify(currentUser));
    }
    document.getElementById('profileName').textContent = name;
    document.getElementById('profileContact').textContent = email;
    updateSidebarUser();
    showToast('Profile updated successfully! ✅', 'success');
}

async function changePasswordAccount() {
    const currentPwd = document.getElementById('currentPwd').value.trim();
    const newPwd = document.getElementById('newPwd').value.trim();
    const confirmPwd = document.getElementById('confirmPwd').value.trim();
    if (!currentPwd || !newPwd || !confirmPwd) return showToast('Please fill in all fields', 'error');
    if (newPwd !== confirmPwd) return showToast('New passwords do not match', 'error');
    if (newPwd.length < 6) return showToast('Password must be at least 6 characters', 'error');
    try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/users/change-password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd })
        });
        const data = await res.json();
        if (data.success) {
            showToast('Password updated successfully!', 'success');
            document.getElementById('currentPwd').value = '';
            document.getElementById('newPwd').value = '';
            document.getElementById('confirmPwd').value = '';
        } else {
            showToast(data.message || 'Failed to update password', 'error');
        }
    } catch (e) {
        showToast('Cannot connect to server', 'error');
    }
}

// Override toggleUserModal to check login state
const _origToggleUserModal = toggleUserModal;
toggleUserModal = function() {
    _origToggleUserModal();
    const token = localStorage.getItem('token');
    if (token) {
        document.getElementById('authView').style.display = 'none';
        showAccountProfileView();
    } else {
        document.getElementById('authView').style.display = 'block';
        document.getElementById('profileView').style.display = 'none';
        switchToLogin();
    }
}

// --- Settings Modal ---
function openSettingsModal() {
    document.getElementById('settingsModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    loadSettingsFromStorage();
}

function closeSettingsModal() {
    document.getElementById('settingsModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function switchSettingsTab(tabId, btn) {
    document.querySelectorAll('.settings-tab-content').forEach(t => { t.style.display = 'none'; t.classList.remove('active'); });
    document.querySelectorAll('.settings-tab').forEach(b => b.classList.remove('active'));
    const tab = document.getElementById(tabId);
    tab.style.display = 'block';
    tab.classList.add('active');
    btn.classList.add('active');
}

function loadSettingsFromStorage() {
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    // Dark mode
    if (s.darkMode) { document.getElementById('darkModeToggle').checked = true; document.body.classList.add('dark-mode'); }
    // Font size
    if (s.fontSize) { document.getElementById('fontSizeSelect').value = s.fontSize; applyFontSize(s.fontSize, true); }
    // Notifications
    if (s.notif) {
        if (s.notif.orders !== undefined) document.getElementById('notifOrders').checked = s.notif.orders;
        if (s.notif.deals !== undefined) document.getElementById('notifDeals').checked = s.notif.deals;
        if (s.notif.fresh !== undefined) document.getElementById('notifFresh').checked = s.notif.fresh;
        if (s.notif.email !== undefined) document.getElementById('notifEmail').checked = s.notif.email;
        if (s.notif.sms !== undefined) document.getElementById('notifSms').checked = s.notif.sms;
    }
    // Delivery
    if (s.delivery) {
        if (s.delivery.address) document.getElementById('settingsAddress').value = s.delivery.address;
        if (s.delivery.time) document.getElementById('deliveryTime').value = s.delivery.time;
        if (s.delivery.leaveAtDoor !== undefined) document.getElementById('leaveAtDoor').checked = s.delivery.leaveAtDoor;
        if (s.delivery.callBefore !== undefined) document.getElementById('callBefore').checked = s.delivery.callBefore;
    }
    // Language
    if (s.language) {
        document.querySelectorAll('.lang-option').forEach(el => el.classList.remove('active'));
        const activeLang = document.querySelector(`.lang-option[onclick*="'${s.language}'"]`);
        if (activeLang) activeLang.classList.add('active');
    }
    // Privacy
    if (s.privacy) {
        if (s.privacy.location !== undefined) document.getElementById('privacyLocation').checked = s.privacy.location;
        if (s.privacy.history !== undefined) document.getElementById('privacyHistory').checked = s.privacy.history;
        if (s.privacy.analytics !== undefined) document.getElementById('privacyAnalytics').checked = s.privacy.analytics;
    }
    // Accent color
    if (s.accent) setAccentColor(s.accent.primary, s.accent.light, s.accent.dark, null, true);
}

function applyDarkMode(enabled) {
    document.body.classList.toggle('dark-mode', enabled);
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.darkMode = enabled;
    localStorage.setItem('appSettings', JSON.stringify(s));
    showToast(enabled ? 'Dark mode enabled 🌙' : 'Light mode enabled ☀️', 'success');
}

function applyFontSize(size, silent = false) {
    document.documentElement.style.fontSize = size + 'px';
    const labels = { '14': 'Small (14px)', '16': 'Medium (16px)', '18': 'Large (18px)' };
    document.getElementById('fontSizeLabel').textContent = labels[size] || 'Medium (16px)';
    if (!silent) showToast('Font size updated!', 'success');
}

function setAccentColor(primary, light, dark, el, silent = false) {
    document.documentElement.style.setProperty('--primary-color', primary);
    document.documentElement.style.setProperty('--primary-light', light);
    document.documentElement.style.setProperty('--primary-dark', dark);
    document.querySelectorAll('.color-option').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.accent = { primary, light, dark };
    localStorage.setItem('appSettings', JSON.stringify(s));
    if (!silent) showToast('Accent color updated!', 'success');
}

function setLanguage(code, el) {
    document.querySelectorAll('.lang-option').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.language = code;
    localStorage.setItem('appSettings', JSON.stringify(s));
    
    // Clear old Google Translate cookies
    const domains = [window.location.hostname, '.' + window.location.hostname];
    domains.forEach(d => {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${d}; path=/`;
    });
    
    // Set new Google Translate cookie
    if (code === 'en') {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
    } else {
        document.cookie = `googtrans=/en/${code}; path=/`;
        document.cookie = `googtrans=/en/${code}; domain=${window.location.hostname}; path=/`;
    }
    
    showToast('Language updated! Translating...', 'success');
    setTimeout(() => {
        window.location.reload();
    }, 800);
}

function saveNotifSettings() {
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.notif = {
        orders: document.getElementById('notifOrders').checked,
        deals: document.getElementById('notifDeals').checked,
        fresh: document.getElementById('notifFresh').checked,
        email: document.getElementById('notifEmail').checked,
        sms: document.getElementById('notifSms').checked
    };
    localStorage.setItem('appSettings', JSON.stringify(s));
}

function saveDeliverySettings() {
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.delivery = {
        address: document.getElementById('settingsAddress').value,
        time: document.getElementById('deliveryTime').value,
        leaveAtDoor: document.getElementById('leaveAtDoor').checked,
        callBefore: document.getElementById('callBefore').checked
    };
    localStorage.setItem('appSettings', JSON.stringify(s));
    showToast('Delivery preferences saved! 🚚', 'success');
}

function savePrivacySettings() {
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    s.privacy = {
        location: document.getElementById('privacyLocation').checked,
        history: document.getElementById('privacyHistory').checked,
        analytics: document.getElementById('privacyAnalytics').checked
    };
    localStorage.setItem('appSettings', JSON.stringify(s));
}

function clearSearchHistory() {
    localStorage.removeItem('searchHistory');
    showToast('Search history cleared!', 'success');
}

function clearAllData() {
    if (confirm('Are you sure? This will clear all app data including cart, wishlist and settings.')) {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        localStorage.clear();
        if (token) localStorage.setItem('token', token);
        if (user) localStorage.setItem('user', user);
        showToast('All app data cleared!', 'success');
    }
}

function saveAllSettings() {
    saveNotifSettings();
    saveDeliverySettings();
    savePrivacySettings();
    showToast('All settings saved! ✅', 'success');
    setTimeout(closeSettingsModal, 1000);
}

// Load settings on page load
window.addEventListener('load', () => {
    const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
    if (s.darkMode) document.body.classList.add('dark-mode');
    if (s.fontSize) document.documentElement.style.fontSize = s.fontSize + 'px';
    if (s.accent) {
        document.documentElement.style.setProperty('--primary-color', s.accent.primary);
        document.documentElement.style.setProperty('--primary-light', s.accent.light);
        document.documentElement.style.setProperty('--primary-dark', s.accent.dark);
    }
});
/* Menus copied from each restaurant's public foodpanda listing, checked 29 Nov 2026.
   Delivery prices can differ from dine-in. Format: name -> {src, branch, sec:[[category, [[item, price], ...]], ...]} */
const FP="https://www.foodpanda.com.bd/restaurant/";
window.MENUS={
"Brio":{src:FP+"ayjj/brio-italian-restaurant",branch:"Gulshan 2",sec:[
 ["Appetizers & sides",[["Calamari Fritti (small)","Tk 790"],["Meatball","Tk 1,290"],["Mixed Greens","Tk 890"],["Roasted Potatoes & Sausage","Tk 790"],["Arugula Salad","Tk 1,090"]]],
 ["Pizza",[["Marinara","from Tk 790"],["Local Cheesy","from Tk 990"],["Margherita","from Tk 1,290"],["Vegan","from Tk 1,290"],["Chicken Pepperoni","from Tk 1,590"],["Beef Pepperoni","from Tk 1,590"],["Carnivora","from Tk 1,690"],["Burrata and Beef","Tk 1,690"],["Funghi & Ricotta","Tk 1,890"],["Anchovy","from Tk 1,890"],["Quattro Formaggi","from Tk 2,390"]]],
 ["Mains",[["Aglio Olio","from Tk 790"],["Linguine Puttanesca","Tk 1,190"],["Shrimp Carbonara","Tk 1,390"],["Chicken Salad","Tk 1,390"],["Ravioli, Spinach & Ricotta","Tk 1,490"],["Chicken Milanese","from Tk 1,490"],["Fusilli Norma","Tk 1,590"],["Poletto Paprika","Tk 1,590"],["Aglio Olio Seafood","from Tk 1,590"],["Tagliatelle Bolognese","Tk 1,690"],["Grilled Sea Bass Fillet","Tk 1,890"],["Pici All'anatra","Tk 1,890"],["Beef Cheek","Tk 3,190"]]],
 ["Desserts & drinks",[["Tiramisu","Tk 490"],["Nutella Semifreddo","Tk 490"],["Raspberry Panna Cotta","Tk 690"],["Peanut Butter Choc Milkshake","Tk 590"],["Americano","Tk 230"],["Cappuccino","Tk 290"],["Latte","Tk 290"]]]]},
"Bella Italia":{src:FP+"s4ax/bella-italia-gulshan",branch:"Gulshan 1",sec:[
 ["Pasta & risotto",[["Spaghetti Alla Carbonara","Tk 800"],["Penne Alla Granchio","Tk 800"],["Penne Valadier","Tk 880"],["Fettuccine Alfredo","Tk 880"],["Lasagne Al Forno","Tk 900"],["Risotto Alla Pescatura","Tk 920"]]],
 ["Mains",[["Pesce Alla Mugnaia","Tk 760"],["Scaloppa Cremolati","Tk 780"],["Melanzane Alla Parmigiana","Tk 780"],["Pollo Alla Zingara","Tk 880"],["Bistecca Al Ferri","Tk 1,140"],["Grilled Salmon","Tk 1,380"]]],
 ["Pizza",[["Marinara","from Tk 750"],["Margherita","from Tk 900"],["Gorgonzola","from Tk 950"],["Bolognese","from Tk 1,020"],["Quattro Formaggi","from Tk 1,180"],["Pepperoni","Tk 1,190"]]],
 ["Sides",[["Bruschetta Aglio Olio","Tk 200"],["Patate Fritte","Tk 280"],["Insalata Mista","Tk 440"],["Caprese","Tk 520"],["Funghi Trifolati","Tk 550"],["Insalata Di Mare","Tk 580"]]],
 ["Desserts",[["Ciambelloni","Tk 180"],["Creme Caramel","Tk 300"],["Crostata","Tk 300"],["Cheese Cake","Tk 390"],["Tiramisu","Tk 590"]]]]},
"Star Kabab & Restaurant":{src:FP+"netd/star-kabab-and-restaurant-banani",branch:"Banani",sec:[
 ["Rice",[["Plain Polao","Tk 90"],["Chicken Biryani","Tk 205"],["Mutton Bhuna Khichuri","from Tk 250"]]],
 ["Curry",[["Mixed Vegetable","from Tk 45"],["Broiler Chicken Jhal Fry","from Tk 155"],["Mutton Alu Gosht","from Tk 205"],["Mutton Rezala","from Tk 205"],["Mutton Kala Bhuna","from Tk 205"]]],
 ["Bread & dessert",[["Special Paratha","Tk 35"],["Special Naan","Tk 35"],["Firni","Tk 40"],["Pudding","Tk 80"]]]]},
"Sultan's Dine":{src:FP+"d4sq/sultans-dine-baily-road",branch:"Baily Road",sec:[
 ["Kacchi",[["Basmati Kacchi (half)","Tk 330"],["Kacchi half + Borhani + Jorda/Firni","from Tk 459"],["Kacchi half + Chicken Roast, Borhani & Jali Kebab","Tk 599"],["Basmati Kacchi with Borhani (1:1)","from Tk 680"],["Kacchi with Chicken Roast & Borhani (1:1)","Tk 749"],["Kacchi Platter (1:1)","from Tk 999"],["Basmati Kacchi (1:3)","Tk 1,459"]]],
 ["Biryani & polao",[["Plain Polao","Tk 130"],["Chicken Dum Biryani (1:1)","Tk 220"],["Mutton Tehari","from Tk 275"],["Plain Polao Platter (1:1)","from Tk 649"],["Dum Biryani + Jali Kebab & Borhani (1:3)","Tk 949"]]],
 ["Sides & drinks",[["Chicken Jali Kebab","Tk 65"],["Firni","Tk 70"],["Borhani","Tk 80"],["Chicken Roast","Tk 150"]]]]},
"Kacchi Darbar":{src:FP+"b00f/kacchi-darbar-uttara",branch:"Uttara",sec:[
 ["Kacchi",[["Basmati Kacchi (1:1)","Tk 320"],["Kacchi with Firni","Tk 430"],["Kacchi, Badam Sharbat & Jali Kebab","Tk 440"],["Kacchi with Chicken Roast","Tk 550"],["Kacchi, Beef Rezala & Jali Kebab","Tk 580"],["Basmati Kacchi (1:3)","Tk 950"],["Basmati Kacchi (1:5)","Tk 1,580"]]],
 ["Rice & set menu",[["Plain Polao","Tk 100"],["Mutton Tehari (1:1)","Tk 260"],["Polao with Beef Chaap","Tk 260"],["Polao with Chicken Roast","from Tk 280"],["Polao with Beef Rezala","from Tk 320"]]],
 ["Curry & sides",[["Jali Kebab","Tk 60"],["Chicken Roast","Tk 140"],["Beef Rezala","Tk 180"],["Beef Chaap","Tk 220"]]],
 ["Drinks & dessert",[["Firni","Tk 70"],["Borhani","Tk 70"],["Badam Shorbat","Tk 90"],["Malai Lassi","Tk 100"]]]]},
"Izumi Japanese Kitchen":{src:FP+"s8bd/izumi",branch:"Gulshan 2",sec:[
 ["Appetizers",[["Umeboshi Onigiri","Tk 600"],["Edamame","Tk 1,400"],["Fried Camembert","Tk 1,800"],["Tori No Karaage","Tk 1,800"],["Shrimp Ceviche","Tk 2,200"],["Tempura Maki","Tk 2,200"],["Californian Maki","Tk 3,000"]]],
 ["Salads & udon",[["Kinoko Mushroom Salad","Tk 2,200"],["Vegetable Yaki Udon","Tk 2,200"],["Yaki Udon (chicken)","Tk 2,400"],["Shabu Shabu Beef Salad","Tk 3,400"]]],
 ["Donburi",[["Chicken Katsu Don","Tk 1,800"],["Chicken Karaage Don, garlic rice","Tk 1,900"],["Ten Don","Tk 2,200"],["Gyu Steak Don, garlic rice","Tk 2,200"]]],
 ["Bento boxes",[["Shrimp Garlic Bento","Tk 2,500"],["Chicken Bento","Tk 3,200"],["Beef Tenderloin Bento","Tk 3,800"]]],
 ["Rice",[["Gohan","Tk 300"],["Garlic Fried Rice","Tk 1,200"]]]]},
"Samdado Japanese Cuisine":{src:FP+"new/s6lu/samdado-japanese-cuisine",branch:"Gulshan 2, Road 35",sec:[
 ["Sushi rolls",[["Avocado Roll","Tk 350"],["Cucumber Roll","Tk 350"],["Ebi Avocado Ebikko Maki","Tk 400"],["Tuna Roll","Tk 450"],["Chicken Teriyaki Maki","Tk 540"],["Dragon Maki","Tk 550"],["Beef Teriyaki Maki","Tk 550"],["Fried Prawn Maki","Tk 550"],["Phoenix Maki","Tk 850"]]],
 ["Tempura",[["Chicken Karaage","Tk 450"],["Vegetable Tempura","Tk 800"],["Salt & Pepper Calamari","Tk 850"],["Prawn Tempura","Tk 1,000"],["Mixed Tempura","Tk 1,000"]]],
 ["Soup & salad",[["Prawn Tempura Salad","Tk 590"],["Spicy Kimchi Soup","Tk 850"],["Korean Bean Paste Soup","Tk 900"],["Seafood Noodle Soup","Tk 1,000"]]],
 ["Sets",[["California Temaki","Tk 520"],["Tofu Udon Soup","Tk 650"],["Tofu Bento Box","Tk 1,000"],["Sushi & Soba","Tk 1,100"]]]]},
"Sushi Samurai":{src:FP+"s8ex/sushi-samurai-delivery",branch:"Delivery kitchen",sec:[
 ["Sushi",[["Tamago Egg Nigiri","Tk 330"],["Cucumber & Avocado Roll","from Tk 450"],["Simple Salmon Maki","Tk 650"],["Spicy Salmon Stack Maki","Tk 1,250"],["Nigiri Love Set","Tk 1,280"]]],
 ["Starters",[["Chicken Egg Drop Soup","Tk 450"],["Wakame Seaweed Salad","from Tk 525"],["Chicken Basil Potsticker","Tk 550"],["Vegetable Tempura","Tk 550"],["Hibachi Grilled Cuttlefish","Tk 890"]]],
 ["Mains",[["Egg Fried Rice","from Tk 360"],["Vegetable Lo Mein","from Tk 450"],["Orange Chicken","from Tk 550"],["Tofu Teriyaki Bowl","Tk 580"],["Beef & Bok Choi","from Tk 750"],["Nagasaki Ramen","Tk 775"],["Katsu Curry Bento","Tk 880"],["Whole Crispy Red Snapper","Tk 1,999"]]]]},
"Pan Tao":{src:FP+"gcxn/pan-tao-gcxn",branch:"Banani",sec:[
 ["Appetizers",[["Fried Spring Roll","Tk 550"],["Fried Wonton","Tk 550"],["Chicken Wings","Tk 660"],["Sweet Corn Cake","Tk 670"],["Prawn Roll","Tk 710"],["Prawn Tempura","Tk 750"],["Chicken Satay","Tk 770"]]],
 ["Soups",[["Clear Vegetable Soup","Tk 620"],["Wonton Soup","Tk 690"],["Chicken Thai Soup","Tk 790"]]],
 ["Salads",[["Grilled Chicken Salad","Tk 620"],["Papaya Salad","Tk 690"],["Kangkong Salad","Tk 690"],["Minced Chicken Salad","Tk 690"],["Vermicelli Salad","Tk 760"],["Prawn Salad","Tk 820"]]],
 ["Noodles & rice",[["Steamed Rice","Tk 210"],["Egg Fried Rice","Tk 490"],["Pad Thai Prawn","Tk 600"],["Crispy Egg & Chicken Noodles","Tk 870"],["Thai Noodles, Chicken Curry","Tk 930"]]],
 ["Mains",[["Tofu with Bean Sprout","Tk 580"],["Mixed Veg, Oyster Sauce","Tk 600"],["Crab with Chili Sauce","Tk 690"]]]]},
"Thai Emerald":{src:FP+"s1pw/thai-emerald-gulshan",branch:"Gulshan 1",sec:[
 ["Soups & starters",[["Spring Rolls","Tk 475"],["Chicken Corn Soup","Tk 545"],["Wonton Soup","from Tk 645"],["Tom Yum Chicken Soup","Tk 695"],["Chicken Satay","Tk 695"],["Fish Cake","Tk 895"]]],
 ["Salads",[["Thai Papaya Salad","Tk 395"],["Prawn Salad","Tk 745"],["Beef Salad","Tk 895"]]],
 ["Curries & mains",[["Vegetable Green Curry","Tk 595"],["Chicken with Basil Leaf","Tk 645"],["Fried Spring Chicken","Tk 695"],["Chicken Green Curry","Tk 795"],["Sweet & Sour Prawn","Tk 795"],["Grilled Squid","Tk 795"],["Whole Grilled Chicken","Tk 835"],["Black Pepper Crab","Tk 895"],["Fried Fish with Ginger","Tk 895"],["Beef Red Curry","Tk 1,195"],["Beef Massaman Curry","Tk 1,195"],["Duck Red Curry","Tk 1,595"]]],
 ["Rice & noodles",[["Steamed Jasmine Rice","Tk 195"],["Egg Fried Rice","Tk 475"],["Fried Spicy Noodles","from Tk 595"],["Mixed Fried Rice","Tk 645"],["Thai Style Noodles","from Tk 695"]]]]},
"Khazana":{src:FP+"kti9/khazana",branch:"Gulshan 2",sec:[
 ["Chaat & salad",[["Garden Fresh Green Salad","Tk 325"],["Three Chili Potato Salad","Tk 325"],["Kabuli Chana Chaat","Tk 390"],["Alu Papri Chaat","Tk 525"]]],
 ["Kebabs",[["Murgh Tandoori","Tk 675"],["Chicken Chandi Tikka","Tk 745"],["Shabnam Ki Moti","Tk 745"],["Laal Mushroom","Tk 775"],["Paneer Tikka Kasuri","Tk 850"],["Jalali Jheenga","Tk 1,690"]]],
 ["Curries",[["Yellow Dal Tarka","Tk 440"],["Jeera Alu","Tk 440"],["Dal Makhni","Tk 590"],["Paneer Makhni","Tk 725"],["Machli Teen Pyaza","Tk 775"],["Jodhpuri Laal Maas","Tk 990"],["Tawa Jheenga","Tk 1,825"]]],
 ["Breads & rice",[["Tandoori Roti","Tk 75"],["Butter Naan","Tk 90"],["Laccha Paratha","Tk 125"],["Sada Chawal","Tk 275"],["Matar Pulao","Tk 425"],["Hyderabadi Murgh Biryani","Tk 750"]]],
 ["Dessert",[["Gulab Jamun","Tk 325"]]]]},
"Lucknow":{src:FP+"s1cq/lucknow",branch:"Banani",sec:[
 ["Kebabs",[["Chicken Sheek Kebab","from Tk 475"],["Mutton Chipli","from Tk 575"],["Beef Sheek Kebab","from Tk 600"],["Beef Pasinda","from Tk 625"],["Mutton Burra","from Tk 700"],["Corn Kebab","Tk 750"],["Paneer Tikka","Tk 875"],["Fish Tikka","Tk 1,000"],["Chicken Malai Tikka","Tk 1,050"],["Tandoori Prawn","from Tk 1,400"]]],
 ["Curries",[["Dal Fry","Tk 625"],["Palak Paneer","Tk 675"],["Beef Boti","Tk 900"],["Chicken Korma","Tk 950"],["Beef Keema Masala","Tk 950"],["Methi Masala","Tk 950"],["Fish Curry","Tk 950"],["Mutton Korma","Tk 1,000"],["Mutton Rogan Josh","Tk 1,000"],["Chicken Tikka Masala","Tk 1,025"],["Nargisi Kofta","Tk 1,100"],["Prawn Masala","Tk 1,725"]]],
 ["Rice, bread & sides",[["Naan","Tk 120"],["Aloo Paratha","Tk 150"],["Onion Salad","Tk 150"],["Raita","Tk 175"],["Steamed Rice","Tk 200"],["Biryani","from Tk 1,000"],["Mixed Platter","Tk 8,000"]]]]},
"Istanbul Restaurant":{src:"https://foodpanda.com.bd/restaurant/s2yv/istanbul-restaurant-gulshan",branch:"Gulshan 2",sec:[
 ["Meze & soup",[["Lentil Soup","Tk 483"],["Seafood Soup","Tk 788"],["Hummus","Tk 525"],["Ezme","Tk 525"],["Haydari","Tk 525"],["Baba Ganus","Tk 525"],["Mixed Meze","Tk 604"]]],
 ["Kebabs",[["Chicken Drum","Tk 908"],["Doner Sandwich","Tk 1,024"],["Chicken Shish Kebab","Tk 1,155"],["Doner Kebab","Tk 1,292"],["Lamb Chop","Tk 2,777"]]],
 ["Pide & rice",[["Lahmacun (beef)","Tk 420"],["Turkish Fried Rice","Tk 541"],["Cheese Pizza","Tk 945"],["Chicken Ottoman Rice","Tk 1,187"],["Mutton Ottoman Rice","Tk 1,286"],["Doner Pizza","Tk 1,418"]]],
 ["Platters",[["Istanbul Chicken Platter","Tk 2,100"],["Turkish Mixed Kebab","Tk 2,373"],["Istanbul Fish Platter","Tk 2,625"]]],
 ["Bread, dessert & drinks",[["Pita Bread","Tk 74"],["Turkish Ayran","Tk 241"],["Revani","Tk 420"],["Kunafa","Tk 541"]]]]},
"Tri-Voj Kabab":{src:"https://foodpanda.com.bd/restaurant/g8z0/tri-voj-kabab-and-restaurant",branch:"Mogbazar",sec:[
 ["Breads & sides",[["Plain Paratha","Tk 20"],["Tandoori Roti","Tk 20"],["Bhaji","Tk 25"],["Moong Dal","Tk 40"]]],
 ["Mains",[["Egg Khichuri","Tk 120"],["Beef Nehari","Tk 230"]]],
 ["Soup & salad",[["Chicken Soup","Tk 140"],["Corn Soup","Tk 380"],["Vegetable Clear Soup","Tk 380"],["Thai Soup","Tk 490"],["Cashewnut Salad","Tk 500"]]]]},
"Barcode Cafe":{src:FP+"s2lh/barcode-cafe-banani",branch:"Banani",sec:[
 ["Starters",[["Garlic Bread with Cheese","Tk 285"],["Honey Chilli Wings","Tk 430"],["Chicken Cheese Tacos","Tk 470"],["Fuchka Platter","Tk 470"],["Fish N Chips","Tk 850"]]],
 ["Soups",[["Chicken Wonton Soup","Tk 310"],["Thai Soup","Tk 310"],["Thai Clear Soup","Tk 310"]]],
 ["Mains",[["Chicken Shwarma Wrap","Tk 300"],["Broasted Chicken Meal","Tk 385"],["Tandoori Chicken Pasta","Tk 480"],["Naga Pasta","Tk 520"],["Grilled Chicken Rice Bowl","Tk 540"],["Seafood Rice Bowl","Tk 570"],["BBQ Chicken Drumstick Meal","Tk 570"],["Roasted Chicken Meal","Tk 595"],["Special Chicken Pizza Sandwich","Tk 620"],["Barcode Special Chicken Pizza","from Tk 680"],["Lebanese Chicken Meal","Tk 760"]]],
 ["Drinks",[["Virgin Mojito","Tk 155"],["Lemonade","Tk 155"],["Mint Lemon","Tk 175"],["Cold Coffee","Tk 220"]]]]}
};

/* ---- Added 29 Nov 2026. srcType: website | press | foodpanda. kind: full | partial | guide ---- */
const TBS="https://www.tbsnews.net/",DT="https://www.dhakatribune.com/";
Object.assign(window.MENUS,{
"Takumi":{src:FP+"w7rg/japanese-restaurant-takumi",branch:"Gulshan 2, Road 113/A",sec:[
 ["Appetizers",[["Nasu no Nibitashi","Tk 650"],["Edamame","Tk 715"],["Dashimaki Tamago","Tk 845"],["Takoyaki","Tk 845"],["Gyoza","Tk 975"]]],
 ["Sushi rolls",[["Karaage Roll","Tk 1,280"],["Fried Roll","Tk 1,280"],["California Roll","Tk 1,390"],["Spicy Salmon Roll","Tk 1,390"]]],
 ["Ramen, udon & yakisoba",[["Chicken Udon","Tk 975"],["Yakisoba (beef)","Tk 1,000"],["Normal Shoyu Ramen","Tk 1,150"],["Normal Maze Soba","Tk 1,150"],["Beef Udon","Tk 1,170"],["Yakisoba (seafood)","Tk 1,190"],["Tantan Men","Tk 1,300"],["Tempura Udon","Tk 1,300"]]],
 ["Rice, bento & mains",[["Fried Rice","Tk 845"],["Chicken Nanban","Tk 975"],["Karaage","Tk 975"],["Tendon Rice Bowl","Tk 1,090"],["Karaage Bento","Tk 1,170"],["Teriyaki Chicken Bento","Tk 1,170"],["Yakiniku Set","Tk 1,190"],["Okonomiyaki","Tk 1,300"]]],
 ["Dessert",[["Kuromitsu Shiratama Kinako","Tk 450"]]]]},
"Laughing Buddha":{kind:"partial",srcType:"press",srcName:"The Business Standard review",checked:"Aug 2020",src:TBS+"node/116431",branch:"Gulshan",note:"Prices quoted in a 2020 review, plus VAT. Expect them to be higher now.",sec:[
 ["Dishes reviewed",[["Deep-fried morning glory, house sauce","Tk 575"],["White tom yum chicken noodle soup, prawn ball","Tk 795"],["Seafood claypot with glass noodles","Tk 995"],["Chef's special lobster in chilli paste","Tk 1,895"]]]]},
"Pizza da Wali":{kind:"guide",srcType:"press",srcName:"Dhaka Tribune review",checked:"Jun 2023",src:DT+"business/285598/this-authentic-italian-restaurant-is-dhaka%E2%80%99s-best",branch:"Gulshan 2",note:"No published menu. Seats only 24 guests per lunch or dinner, so book ahead.",sec:[["Price guide",[["A meal, per person","Tk 500 – 1,000"]]]]},
"Manzo":{kind:"guide",srcType:"press",srcName:"Dhaka Tribune review",checked:"2023",src:DT+"business/283884/manzo-magnificent-fine-dining-at-dhaka%E2%80%99s-newest",branch:"Gulshan Avenue",note:"The menu changes with the seasons.",sec:[["Price guide",[["Dishes on the summer menu","Tk 650 – 1,400"]]]]},
"Hebaang":{kind:"guide",srcType:"press",srcName:"The Financial Express",checked:"2026",src:"https://thefinancialexpress.com.bd/lifestyle/ethnic-kitchens-win-over-dhakas-heart",branch:"Shewrapara, Mirpur",sec:[["Price guide",[["Rozela tea","Tk 30"],["Most curries and vegetable dishes","Tk 120 – 450"]]]]},
"Kasturi":{kind:"guide",srcType:"press",srcName:"The Bangladesh Monitor",checked:"",src:"https://www.bangladeshmonitor.com.bd/hotel-and-restaurant-details/hotel-kasturi-still-reigns-over-authentic-bangladeshi-cuisine",branch:"Dhanmondi",note:"The menu changes every day.",sec:[["Price guide",[["Dishes","Tk 70 – 470"]]]]},
"Grill on the Skyline":{kind:"guide",srcType:"press",srcName:"UNB rooftop guide",checked:"",src:"https://unb.com.bd/category/lifestyle/best-instagrammable-rooftop-restaurants-at-gulshan-in-dhaka/97438",branch:"Regency Hotel rooftop",sec:[["Price guide",[["Single course with drinks, per person","Tk 1,000 – 1,500"]]]]},
"Bunka":{kind:"guide",srcType:"press",srcName:"Onevasco Dhaka restaurant guide",checked:"",src:"https://blog.onevasco.com/restaurants/bangladesh",branch:"Six Seasons Hotel, Gulshan 2",note:"Over 100 Chinese, Korean, Japanese and Thai items on the buffet, plus an à la carte menu.",sec:[["Price guide",[["All-you-can-eat, per person","Tk 7,500 – 8,400"]]]]},
"Santoor":{kind:"guide",srcType:"press",srcName:"Onevasco Dhaka restaurant guide",checked:"",src:"https://blog.onevasco.com/restaurants/bangladesh",branch:"Hamid Tower, Gulshan",sec:[["Price guide",[["A meal, per person","Tk 800 – 1,500"]]]]},
"The Atrium":{kind:"guide",srcType:"press",srcName:"Onevasco Dhaka restaurant guide",checked:"",src:"https://blog.onevasco.com/restaurants/bangladesh",branch:"Baridhara",sec:[["Price guide",[["A meal, per person","Tk 1,000 – 1,500"]]]]},
"Biancaffé":{src:FP+"q51d/biancaffe-gulshan",branch:"Gulshan Avenue",sec:[
 ["Breakfast & brunch",[["Eggs Benedict","Tk 850"],["Protein Breakfast","Tk 1,000"],["English Breakfast","Tk 1,150"]]],
 ["Starters & soup",[["Bruschetta","Tk 525"],["Spicy Garlic Mushroom","Tk 600"],["Minestrone Soup","Tk 600"],["Arancini","Tk 675"],["Cream of Mushroom Soup","Tk 750"]]],
 ["Pasta, panini & mains",[["Italian Panini","Tk 700"],["Chicken Parmesan","Tk 850"],["Vegetable Pasta","Tk 900"],["Roasted Beef Panini","Tk 900"],["Alfredo Pasta","Tk 1,100"],["Calzone","Tk 1,150"],["Italian Seafood Pasta","Tk 1,375"]]],
 ["Pizza",[["Margherita","Tk 1,250"],["Ortolana e Funghi","Tk 1,450"],["Chicken Pizza","Tk 1,600"]]],
 ["Coffee & drinks",[["Espresso","Tk 225"],["Cappuccino","Tk 350"],["Hot Chocolate","Tk 500"],["Orange Juice","Tk 500"],["Cafe Mocha","Tk 550"],["Vanilla Frappe","Tk 625"],["Kiwi Mojito","Tk 800"]]]]},
"Spaghetti Jazz":{src:"https://www.foodpanda.com.bd/chain/cq8ux/spaghetti-jazz/reviews",branch:"Gulshan 2",sec:[
 ["Starters",[["Arancino","Tk 580"],["Carpaccio di Vitello","Tk 580"],["BBQ Grilled Mushroom","Tk 599"]]],
 ["Pasta",[["Spaghetti al Pomodoro e Olive","Tk 1,099"],["Ravioli al Pomodoro Basilico","Tk 1,150"],["Penne alla Puttanesca","Tk 1,150"],["Canelloni con Legumi","Tk 1,190"],["Spaghetti Bolognese","Tk 1,250"],["Mediterranea","Tk 1,250"],["Lasagna con Legumi","Tk 1,250"],["Lasagne","Tk 1,350"]]],
 ["Pizza & mains",[["Oriental Hot Pizza","from Tk 1,120"],["Mushroom Steak","Tk 1,790"]]]]},
"Izakaya":{src:"https://foodpanda.com.bd/restaurant/uuff/izakaya-uuff",branch:"Gulshan 2",sec:[
 ["Small plates",[["Miso Soup","Tk 90"],["Miso Eggplant Gyoza","Tk 350"],["Sesame Edamame","Tk 400"],["Fried Nori Beef Tacos","Tk 520"],["Chicken & Ebi Gyoza","Tk 520"],["Tofu Katsu Tacos","Tk 590"],["Ishikari Soup","Tk 650"],["Takoyaki","Tk 690"]]],
 ["Sushi",[["Ebi Nigiri","Tk 220"],["Salmon Nigiri","Tk 260"],["Ebi Mentai Sushi","Tk 410"],["Avocado Salmon Mentai Sushi","Tk 600"],["Sushi Platter","Tk 750"],["Dragon Maki Roll","Tk 830"],["Spicy Tuna Maki Roll","Tk 1,350"],["Sushi Platter (24 pcs)","Tk 2,890"]]],
 ["Ramen, udon & rice",[["Gyu Don","Tk 1,080"],["Beef Truffle Miso Ramen","Tk 1,180"],["Seafood Yuzu Ramen","Tk 1,190"],["Chicken Katsu Udon","Tk 1,310"],["Ikura Mentai Udon","Tk 1,890"]]],
 ["BBQ boxes & dessert",[["Japanese Cheesecake","Tk 340"],["Matcha Cheesecake","Tk 550"],["DIY Ribeye BBQ Box","Tk 2,330"],["DIY Wagyu BBQ Box","Tk 5,150"]]]]},
"Kimbap House by Koreana":{src:FP+"d3tk/kimbap-house-by-koreana-restaurant",branch:"Banani",sec:[
 ["Kimbap & rice burgers",[["House Kimbap","Tk 500"],["Crispy Chicken Triangle Kimbap","Tk 500"],["Rice Burger","Tk 550"],["Tuna Mayo Kimbap","Tk 650"],["Double Cheese Rice Burger","Tk 700"],["Beef Bulgogi Triangle Kimbap","Tk 700"]]],
 ["Street food",[["Korean Street Egg Dumpling","Tk 400"],["K-Street Toast","Tk 400"],["Tteokbokki","Tk 600"],["Chicken Gangjeong","Tk 600"],["Spicy Fried Chicken Skewers","Tk 600"],["Cheese Tteokbokki","Tk 650"],["Volcano Chicken Wings","Tk 650"],["Ra Bokki","Tk 750"]]],
 ["Rice bowls & sets",[["Fried Egg Bibimbap","Tk 550"],["Korean Curry with Rice","Tk 550"],["Kimchi Fried Rice with Chicken","Tk 650"],["Spicy Chicken Bibimbap","Tk 650"],["Korean Chicken Cutlet","Tk 850"],["Yukgaejang, spicy beef soup","Tk 900"]]]]},
"Chois":{src:FP+"gsjd/chois-korean-restaurant-gsjd",branch:"Gulshan 2, Road 107",sec:[
 ["Korean",[["Chois Sot Bap","Tk 650"],["Spring Roll","Tk 900"],["Fried Chicken","Tk 950"],["Cheese Kimbap","Tk 1,050"],["Kimchi Fried Rice","Tk 1,100"],["Kimchi Jjigae","Tk 1,100"],["Chicken Katsu","Tk 1,100"],["Sogogi Japchae","Tk 1,300"],["Salmon Sushi","Tk 1,300"],["Hamburger Steak","Tk 1,500"]]],
 ["Café & western",[["Bagel with Cream Cheese","Tk 500"],["Cream of Mushroom Soup","Tk 550"],["Chois Club Sandwich","Tk 650"],["BBQ Wings","Tk 650"],["Shrimp Aglio Olio","Tk 850"],["Margherita Pizza","Tk 900"]]],
 ["Coffee & drinks",[["Espresso","Tk 180"],["Iced Green Tea","Tk 280"],["Hot Latte","Tk 300"],["Hot Chocolate","Tk 420"]]]]},
"Koryori":{src:FP+"h5o2/koryori-gulshan",branch:"Gulshan 1",sec:[
 ["Street snacks",[["Hotteok","Tk 100"],["Classic Corndog","Tk 220"],["Potato Corndog","Tk 250"],["Ramen Corndog","Tk 250"],["Sotteok Sotteok","Tk 250"],["Cheese Ball","Tk 320"]]],
 ["Korean fried chicken",[["Jhalmuri Wings","Tk 359"],["Soy Garlic Wings","Tk 389"],["Jhalmuri Boneless","Tk 399"],["Market Style, quarter","Tk 399"],["Sweet Ginger Wings","Tk 429"],["Yangnyeom Wings","Tk 449"]]],
 ["Tteokbokki, kimbap & bowls",[["Egg Kimbap","Tk 330"],["Beef Kimbap","Tk 350"],["Kimchi Fried Rice","Tk 350"],["Classic Tteokbokki","Tk 360"],["Tuna Kimbap","Tk 380"],["Classic Bibim Bowl","Tk 450"],["Rose Tteokbokki","Tk 480"],["Chikkin Bibim Bowl","Tk 500"],["Beefy Bibim Bowl","Tk 550"]]]]},
"Khao San":{src:FP+"aus6/khao-san",branch:"Dhanmondi 2",sec:[
 ["Starters & dim sum",[["Grilled Chicken Satay","Tk 245"],["Som Tam Salad","Tk 265"],["Chicken Lemongrass Siu Mai","Tk 270"],["Seafood Clear Soup","Tk 285"],["Beef & Basil Potsticker","Tk 295"],["Tom Yum Goong","Tk 296"],["Prawn & Cream Cheese Rangoon","Tk 375"],["Thai Seafood Salad","Tk 395"],["Fried Garlic Calamari","Tk 415"]]],
 ["Curries",[["Thai Red Curry (veg)","Tk 295"],["Chicken Red Curry","Tk 395"],["Ginger Chicken","Tk 395"],["Seafood Yellow Curry","Tk 455"],["Basil Beef","Tk 505"],["Beef Red Curry","Tk 515"],["Wok Charred Beef","Tk 545"]]],
 ["Noodles & rice",[["Thai Fried Rice","Tk 215"],["Tom Yum Rice with Prawn","Tk 255"],["Thai Chili Garlic Noodles","Tk 365"],["Pad Thai","Tk 385"],["Thai Fried Rice lunch deal","Tk 420"],["Tom Yum Bowl","Tk 595"],["Thai Seafood Bowl","Tk 615"]]]]},
"Al-Majlis Arabian":{src:FP+"qovf/almajlis-arabian-restaurant",branch:"Gulshan 2, Road 52",sec:[
 ["Breakfast & bakery",[["Molawah","Tk 200"],["Poached Egg","Tk 300"],["Shakshuka Adani","Tk 400"],["Fattah Maraq","Tk 500"]]],
 ["Mezze & salad",[["Fattoush","Tk 400"],["Mixed Vegetable","Tk 400"],["Hummus","Tk 480"]]],
 ["Mandi, kabsa & grill",[["Mandi Rice","Tk 300"],["Chicken Mandi","Tk 600"],["Chicken Kabsa","Tk 600"],["Chicken Tikka","Tk 850"],["Beef Eqdah","Tk 950"],["Laham Burma","Tk 1,400"],["Laham Mandi","Tk 1,550"],["Grilled Jumbo Prawn","Tk 2,100"]]],
 ["Dessert & drinks",[["Green Tea","Tk 150"],["Basbusa","Tk 250"],["Virgin Mojito","Tk 299"],["Brownie with Ice Cream","Tk 300"],["Cafe Latte","Tk 375"],["Orange Juice","Tk 500"]]]]},
"Handi":{src:"https://foodpanda.com.bd/restaurant/s4wb/handi-gulshan",branch:"Gulshan Avenue, Gulshan 2",sec:[
 ["Breads & sides",[["Gulab Jamun","Tk 70"],["Plain Paratha","Tk 70"],["Rumali Roti","Tk 90"],["Butter Naan","Tk 125"],["Green Salad","Tk 170"],["Sweet Lassi","Tk 175"],["Alu Raita","Tk 265"]]],
 ["Snacks & chaat",[["Dahi Fuchka","Tk 220"],["Chicken Roll","Tk 265"],["Vegetable Pakora","Tk 340"],["Plain Dosa","Tk 390"],["Chicken Tawa Kebab","Tk 440"],["Thai Thick Soup","Tk 695"]]],
 ["Curries & tandoor",[["Tandoori Chicken","Tk 399"],["BBQ Chicken Sheek","Tk 440"],["Chicken Karahi","Tk 525"],["Beef Bhuna","Tk 595"],["Prawn Masala","Tk 595"],["Fish Karahi","Tk 650"],["Palak Paneer","Tk 660"],["Mutton Karahi","Tk 790"]]],
 ["Rice & combos",[["Steamed Rice","Tk 80"],["Biryani Package 2","Tk 400"],["Combo 1","Tk 549"]]]]},
"Kacchi Bhai":{src:FP+"k6kl/kacchi-bhai-gulshan",branch:"Gulshan 2, beside the Westin",sec:[
 ["Kacchi & tehari",[["Mutton Tehari (1:1)","Tk 270"],["Basmati Kacchi (1:1)","Tk 330"],["Mutton Tehari with Borhani","Tk 330"],["Kacchi with Borhani & Firni","Tk 460"],["Kacchi Khadok (1:1)","Tk 530"],["Kacchi with Chicken Roast","Tk 590"],["Basmati Kacchi (1:3)","Tk 980"]]],
 ["Polao & curry",[["Plain Polao","Tk 120"],["Chicken Roast","Tk 150"],["Beef Rezala","Tk 200"],["Beef Chaap","Tk 230"],["Beef Chaap with Plain Polao","Tk 290"],["Polao with Beef Rezala","Tk 330"],["Polao with Chicken Roast (1:3)","Tk 950"]]],
 ["Sides & drinks",[["Jali Kebab","Tk 65"],["Firni","Tk 70"],["Doi","Tk 70"],["Borhani","Tk 80"],["Badam Sharbat","Tk 90"],["Malai Lassi","Tk 100"]]]]},
"Utshob":{kind:"partial",src:FP+"oc63/utshob-chefs-table-gulshan-2",branch:"Chef's Table, Gulshan 2",note:"Only part of the menu is listed online. The regional combos (Noakhali duck khichuri Tk 490, Dinajpur khuder bhaat Tk 490, Dhakai mutton rezala Tk 775) were priced in a Business Standard review.",sec:[
 ["Curries",[["Achari Chicken","Tk 225"],["Chicken Roast","Tk 345"],["Beef Kalabhuna","Tk 475"],["Beef Satkora","Tk 475"],["Mezbani Beef","Tk 475"],["Mutton Rezala","Tk 595"]]],
 ["Rice & dessert",[["Plain Polao","Tk 125"],["Boondia Rabri","Tk 195"]]]]},
"The Mezbaan Lounge":{src:FP+"c2zj/the-mezbaan-lounge",branch:"Banani, Road 10",sec:[
 ["Mezbani & curry",[["Thick Dal","Tk 100"],["Lau Chingri","Tk 150"],["Chicken Curry","Tk 390"],["Mezbaani Beef","Tk 410"],["Mezbaani Kala Bhuna","Tk 480"]]],
 ["Fish",[["Fried Rui","Tk 390"],["Fried Rupchanda","Tk 640"],["Fried Ilish","Tk 650"]]],
 ["Rice, bhaji & bhorta",[["Begun Bhorta","Tk 95"],["Plain Rice","Tk 100"],["Begun Bhaji","Tk 110"],["Lal Shak Chingri Bhaji","Tk 130"],["Korola Chingri Bhaji","Tk 150"],["Beef Akhni Biryani","Tk 480"],["Set Menu 3","Tk 540"],["Set Menu 1 (rice, mezbani beef, dal)","Tk 630"]]],
 ["Bread, tea & dessert",[["Ring Paratha","Tk 70"],["Luchi","Tk 80"],["Milk Tea","Tk 90"],["Masala Tea","Tk 120"],["Lounge Special Kulfi","Tk 210"],["Borhani","Tk 220"],["Coconut Pudding","Tk 250"]]]]}
});
window.MENUS["Khazana"].note="Khazana's own website lists its dishes but not prices, so prices here are from foodpanda.";

/* ---- Indian additions, 29 Nov 2026 ---- */
Object.assign(window.MENUS,{
"Sajna":{src:"https://foodpanda.com.bd/restaurant/aqqe/sajna-restaurant",branch:"Banani, Road 11",sec:[
 ["South Indian & snacks",[["Masala Dosa","Tk 350"],["Idly","Tk 430"],["Green Salad","Tk 510"],["Fried Peanut","Tk 750"],["Vegetable Pakora","Tk 760"],["Chili Paneer","Tk 960"],["Crispy Noodle Soup","Tk 990"]]],
 ["Kebabs & curries",[["Dal Makhani","Tk 730"],["Kashmiri Alur Dum","Tk 830"],["Matar Paneer","Tk 930"],["Chicken Tikka Kebab","Tk 1,090"],["Pomfret Fish Masala","Tk 1,090"],["Prawn Masala","Tk 1,090"],["Chicken Masala","Tk 1,130"],["Fish Tikka Kebab","Tk 1,160"],["Beef Bhuna","Tk 1,190"],["Mutton Rogan Josh","Tk 1,210"]]],
 ["Bread, rice & dessert",[["Plain Paratha","Tk 120"],["Butter Naan","Tk 130"],["Gulab Jamun","Tk 270"],["Mango Lassi","Tk 300"],["Plain Polao","Tk 540"],["Matar Polao","Tk 690"]]]]},
"Tarka":{src:"https://www.foodpanda.com.bd/restaurant/s5ww/tarka",branch:"Banani, Road 12",sec:[
 ["Chaat, dosa & starters",[["Mixed Vegetable Salad","Tk 250"],["Plain Dosa","Tk 450"],["Chicken Roll","Tk 450"],["Dahi Fuchka","Tk 500"],["Chicken Lollipop","Tk 630"]]],
 ["Kebabs",[["Chicken Andhra Tikka","Tk 680"],["Fish Irani Kebab","Tk 699"],["Hara Bhara Kebab (veg)","Tk 750"],["Beef Sheek Kebab","Tk 1,299"],["Mutton Galoti Kebab","Tk 1,350"],["Mixed Tandoori Platter","Tk 2,500"]]],
 ["Curries",[["Dal Makhani","Tk 620"],["Fish Anarkali","Tk 800"],["Paneer Butter Masala","Tk 899"],["Chicken Tikka Masala","Tk 899"],["Beef Punjabi","Tk 1,450"],["Mutton Kassha Masala","Tk 1,450"]]],
 ["Rice, bread & dessert",[["Plain Naan","Tk 110"],["Shahi Tukra","Tk 250"],["Quick Meal Alu Paratha Box","Tk 450"],["Jafrani Polao","Tk 599"],["Chicken Lucknawi Biryani","Tk 1,499"]]]]},
"Kareem's Dhaka":{src:"https://www.foodpanda.com.bd/restaurant/c2cv/kareems-dhaka",branch:"Banani 11, Level 5",sec:[
 ["Shorba, salad & breads",[["Tandoori Roti","Tk 115"],["Butter Garlic Naan","Tk 150"],["Green Salad","Tk 175"],["Mixed Vegetable Raita","Tk 195"],["Tamatar Dhania Shorba","Tk 355"],["Chicken Yakhni Shorba","Tk 395"]]],
 ["Kebabs",[["Tandoori Chicken","Tk 595"],["Chicken Malai Kabab","Tk 795"],["Prawn Tandoori","Tk 895"]]],
 ["Curries",[["Dal Tadka","Tk 455"],["Paneer Makhanwala","Tk 825"],["Kareem's Special Butter Chicken","Tk 875"],["Chicken Mussallam","Tk 1,095"],["Clova Prawn","Tk 1,100"],["Mutton Karachi","Tk 1,295"],["Mutton Ghee Gosht","Tk 1,295"]]],
 ["Rice & biryani",[["Steamed Rice","Tk 255"],["Matar Polao","Tk 295"],["Subz Dum Biryani","Tk 555"],["Kareem's Special Mutton Dum Biryani","Tk 995"]]]]},
"Divyaanssh":{src:"https://www.foodpanda.com.bd/restaurant/iw98/divyaanssh",branch:"Banani, Road 11",note:"The delivery menu leaves out most of the street food (vada pav, pani puri, chole bhature) that the restaurant is known for when you dine in.",sec:[
 ["Chaat & starters",[["Papri Chaat","Tk 300"],["Tikka Chaat","Tk 300"],["Paneer 65","Tk 700"]]],
 ["Breads",[["Butter Roti","Tk 100"],["Garlic Laccha Paratha","Tk 100"],["Alu Paratha","Tk 120"],["Butter Naan","Tk 120"],["Aloo Kulcha","Tk 140"]]],
 ["Curries",[["Dal Makhani","Tk 500"],["Chola Masala","Tk 500"],["Veg Jhalfrazi","Tk 500"],["Chicken Kofta","Tk 600"],["Veg Navratan Curry","Tk 600"],["Butter Paneer","Tk 700"],["Malai Paneer Kofta","Tk 700"],["Butter Chicken","Tk 700"],["Chilli Chicken","Tk 700"],["Kadhai Paneer","Tk 800"],["Kashmiri Chicken Curry","Tk 800"]]],
 ["Rice & platters",[["Steam Rice","Tk 350"],["Jeera Rice","Tk 400"],["Chicken Polao","Tk 500"],["Vegetable Platter","Tk 500"],["Non Veg Platter","Tk 500"],["Subz Dum Biryani","Tk 600"],["Paneer Biryani","Tk 600"]]]]}
});

/* ---- Fine-dining additions, 29 Nov 2026 ---- */
Object.assign(window.MENUS,{
"RITZ by Seeds & Scions":{src:"https://foodpanda.com.bd/restaurant/q6zp/ritz-by-seeds-and-scions",branch:"Elegant Square, Gulshan 2",sec:[
 ["Starters, soup & salad",[["Fries with Truffle","Tk 300"],["Thai Thick Soup","Tk 650"],["French Onion Soup","Tk 800"],["Ebi Tempura","Tk 999"],["Mango Avocado Salad","Tk 1,100"],["Tagliata di Manzo","Tk 1,250"]]],
 ["Mains",[["Seafood Cannelloni","Tk 1,050"],["Fish & Chips","Tk 1,050"],["Chicken Francese","Tk 1,150"],["Peri Peri Chicken","Tk 1,180"],["Beef Lasagna","Tk 1,250"],["Kebab Koobideh","Tk 1,600"],["Mutton Shank","Tk 1,900"],["Ribeye Steak","Tk 2,250"],["Lobster Thermidor with Spaghetti","Tk 2,550"]]],
 ["Dessert & drinks",[["Espresso","Tk 200"],["Cappuccino","Tk 350"],["Lemon Iced Tea","Tk 350"],["Chocolate Brownies","Tk 500"],["Oreo Milkshake","Tk 500"],["Watermelon Mojito","Tk 550"],["Coconut Mousse","Tk 650"],["Salted Caramel Freddo","Tk 850"]]]]},
"Konami":{src:"https://www.foodpanda.com.bd/restaurant/il4r/konami-at-home",branch:"Konami At Home, Gulshan 1",note:"Menu from Konami's own delivery kitchen; the restaurant also has teppanyaki and live-cooking dishes not listed here.",sec:[
 ["Small plates",[["Edamame","Tk 800"],["Crispy Tofu Salad","Tk 800"],["Chicken Karaage","Tk 800"],["Kani Tobiko Salad","Tk 1,000"],["Beef Dumplings","Tk 1,000"],["Ebi Tempura","Tk 1,400"]]],
 ["Sushi & sashimi",[["Cuttlefish Nigiri","Tk 700"],["Prawn Nigiri","Tk 900"],["Crispy Ebi Roll","Tk 1,100"],["Salmon Avocado Roll","Tk 1,300"],["Aburi Salmon Roll","Tk 1,500"],["Salmon Nigiri","Tk 1,500"],["Unagi Nigiri","Tk 1,800"],["Seared Salmon & Scallop Nigiri","Tk 1,900"],["Maguro Sashimi","Tk 2,100"],["Hamachi Sashimi","Tk 2,400"],["Moriawase Sashimi","Tk 2,600"]]],
 ["Set meals",[["Charred Salmon Head Set","Tk 1,300"],["Vegetarian Itame Set","Tk 1,600"],["Chicken Katsu Set","Tk 1,700"],["King Mackerel Teriyaki Set","Tk 1,900"],["Roast Chicken Set","Tk 2,400"],["Premium Beef Teppanyaki Set","Tk 2,900"]]]]},
"Woodhouse Grill":{kind:"guide",srcType:"press",srcName:"Dhaka Tribune review",checked:"Sep 2024",src:"https://www.dhakatribune.com/business/359897/woodhouse-grill-serving-some-scrumptious-steaks",branch:"Gulshan Avenue & Banani",sec:[["Price guide",[["Menu items, from sides to the largest platters","Tk 385 – 12,000"]]]]},
"The Garden Kitchen":{kind:"guide",srcType:"press",srcName:"The Bangladesh Monitor",checked:"Sep 2024",src:"https://www.bangladeshmonitor.com.bd/hotel-pdf/weekend-gourmet-nights-at-sheraton-dhaka-3",branch:"Sheraton Dhaka, 14th floor",note:"Buffet prices change with themed nights and festivals; drinks are extra.",sec:[["Price guide",[["Weekend gourmet buffet dinner (Thu & Fri), per person","Tk 8,950 net"]]]]},
"Epi":{kind:"guide",srcType:"press",srcName:"Restaurant Guru listing",checked:"2026",src:"https://restaurantguru.com/EPI-Dhaka",branch:"Plot 118, Gulshan Avenue",note:"Booking advised; each guest must order at least one course; smart casual dress.",sec:[["Price guide",[["Per person","about Tk 2,000+"]]]]}
});

/* ---- Steakhouse additions, 29 Nov 2026 ---- */
Object.assign(window.MENUS,{
"Arrowhead Grill":{src:"https://www.foodpanda.com.bd/restaurant/tvls/arrowhead-grill",branch:"Banani, Road 11",sec:[
 ["Steaks",[["Salvador Steak","Tk 1,495"],["Strip Loin Steak","Tk 1,795"],["Filet Mignon","Tk 2,095"],["T-Bone Steak","Tk 2,165"],["Bife de Tira Steak","Tk 2,465"],["Bone-in Rib Eye Steak","Tk 2,745"],["Smoked Brisket","Tk 2,795"],["Filet Mignon Steak","Tk 2,875"]]],
 ["Chicken & specials",[["Jamaican Chicken","Tk 695"],["Parmesan Chicken","Tk 725"],["Dumbo Chaser Platter (happy hour)","Tk 755"],["Ultra Ranch 1","Tk 995"],["Hungry Ranch","Tk 1,585"],["El Dorado Platter","Tk 5,895"],["Smoked Masterpiece Platter","Tk 5,995"]]],
 ["Starters & soup",[["Buffalo Wings","Tk 485"],["Poutine","Tk 495"],["Cheese Soup with Bacon","Tk 585"],["Cream of Mushroom","Tk 625"]]],
 ["Sides, sauces & drinks",[["Pepper or Cheese Sauce","Tk 80"],["Mac & Cheese","Tk 180"],["Especias Rice","Tk 180"],["Lemon Iced Tea","Tk 285"],["Fresh Lemonade","Tk 300"],["Blue Lagoon","Tk 300"]]]]},
"Steakout":{kind:"partial",src:"https://www.foodpanda.com.bd/restaurant/u7gt/steakout",branch:"Banani, Road 11",note:"Only part of the menu is listed online. Steaks come with two sides and two sauces.",sec:[
 ["Steaks",[["Pepper Flank","Tk 1,325"],["Mushroom Flank","Tk 1,325"],["Dallas Chaser","Tk 1,485"],["T-Bone","Tk 2,085"],["Denver Steak","Tk 2,085"]]],
 ["Chicken",[["Braised Moroccan Chicken","Tk 695"],["Chicken Domingo","Tk 695"],["Mexican Chipotle Chicken","Tk 745"]]]]},
"Texas Flame":{kind:"guide",srcType:"press",srcName:"Dhaka Tribune review",checked:"Aug 2024",src:"https://www.dhakatribune.com/business/353400/texas-flame-a-meat-lover-s-paradise",branch:"Point Eleven, Banani Road 11",sec:[["Price guide",[["A meal, per person","Tk 1,100 – 5,000"]]]]},
"Steak & Marrow":{kind:"partial",srcType:"press",srcName:"The Business Standard review",checked:"2026",src:"https://www.tbsnews.net/node/1385546",branch:"Tower B11, Banani Road 11",note:"Only the signature platter was priced in the review. It includes hanger and sirloin steak, bone marrow and chicken.",sec:[["Platter",[["Carnivorous Feast platter","Tk 4,895"]]]]},
"Meat Theory":{kind:"guide",srcType:"press",srcName:"The Business Standard steak round-up",checked:"",src:"https://www.tbsnews.net/node/207673",branch:"Tower B11, Level 14, Banani Road 11",note:"Price from an older review, written when Meat Theory was in Gulshan 1. It has since moved to Banani, so expect higher prices now.",sec:[["Price guide",[["Steak with sides, as reviewed","Tk 1,645"]]]]}
});

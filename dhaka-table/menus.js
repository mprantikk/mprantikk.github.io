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

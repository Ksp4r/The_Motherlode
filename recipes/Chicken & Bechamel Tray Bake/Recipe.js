const recipeData = {"title":"Chicken & Bechamel Tray Bake","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken & Bechamel Tray Bake`,`Main`);
	h.add('The combination of chicken, veggies, and creamy béchamel is so delicious. The whole family is going to enjoy this traybake. So, make an extra batch for the freezer.');
	
i = new serving('Yield', 6, 'Serves');
	
i = new info('Derivative','Dimitra’s Dishes');
	
i = new ingredient('');
	i.add(2, ' capsicums','diced');
	i.add(1, ' medium onion','finely diced');
	i.add(4, ' tbsp olive oil');
	i.add(170, 'g feta cheese','crumbled');
	i.add(10, ' Kalamata olives','roughly chopped');
	i.add('Zucchini','optional, diced');
	i.add('Mushrooms','optional, thinly sliced');
	i.add('Eggplant','optional, diced');
	i.add(1, ' handful mozzarella','shredded');
	
i = new ingredient('For the Chicken:');
	i.add(4, ' tbsp olive oil');
	i.add(2, ' chicken breasts','boneless and skinless, diced');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp ground black pepper');
	i.add(0.5, ' tsp ground cumin');
	
i = new ingredient('For the Potatoes:');
	i.add(3, ' potatoes','peeled, 12mm slices');
	i.add(4, ' tbsp olive oil');
	i.add('Salt and black pepper','to taste');
	i.add(0.5, ' tsp ground cumin');
	i.add(1, ' tsp dried oregano','crushed');
	
i = new ingredient('For the Bechamel');
	i.add(0.5, ' cup olive oil','or melted butter');
	i.add(0.5, ' cup plain flour');
	i.add(2, ' cloves garlic','grated');
	i.add(4, ' cups milk');
	i.add('Salt and pepper','to taste');
	i.add(0.25, ' tsp ground nutmeg');
	i.add(1, ' cup Parmesan / Gouda / Gruyère','shredded');
	
m = new method('');
	m.add('Preheat the oven to 230&deg;C. Place the potatoes in a baking tray and drizzle the olive oil on top. Season with the remaining seasonings and toss. Bake on the center rack for 20-25 minutes or until fork-tender. Turn the oven down to 200&deg;C.');
	m.add('Place a large skillet over medium-high heat and add 3-4 tablespoons of oil. Add the chicken to the skillet and cook for 3-4 minutes until browned. <note-ref>The chicken should still be raw in the center. Overcooking breast meat causes it to dry out.</note-ref>');
	m.add('Transfer the chicken to a plate and add the onions to the skillet with some more olive oil if needed. Add the capsicums. Season with &frac14; teaspoon of salt. Cook over medium heat until soft and golden. <note-ref>About 8 minutes.</note-ref>');
	m.add('Add the chicken, onions, and bell peppers to the pan with the potatoes. Add the crumbled feta and olives. Toss everything together. Set aside.');
	
m = new method('Make the Bechamel:');
	m.add('Place a medium saucepan over medium heat. Add olive oil and flour to the pot and cook until toasted. <note-ref>About 2-3 minutes.</note-ref> Add the garlic and warm through for a few seconds. Slowly add the milk, whisking constantly until the mixture is smooth. Bring the mixture to a boil while whisking. Remove from the heat and add the parmesan cheese. Taste and adjust seasoning if needed.');
	m.add('Pour the bechamel sauce over the chicken and veggies. Top with mozzarella and bake for 30 - 40 minutes. The dish is ready when the bechamel sauce is golden.');
	
n = new notes();
	n.add('Store leftovers in an airtight container in the refrigerator for up to 5 days.');
	n.add('This dish freezes well. It keeps fresh in the freezer for up to 2 months. Just assemble everything together and do not bake it. Instead, allow it to come to room temperature then place it in the freezer until the Béchamel sets. Wrap the pan in plastic wrap and then with foil and store it in the freezer. Thaw it a day ahead in the refrigerator and then remove the plastic and foil. Bake until golden as per the recipe’s instructions.');
	



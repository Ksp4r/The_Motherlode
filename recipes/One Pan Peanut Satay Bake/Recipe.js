const recipeData = {"title":"One Pan Peanut Satay Bake","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Lactose Free"],"hero":["Chicken Thigh","Peanut Butter"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`One Pan Peanut Satay Bake`,`Main`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacey Claire');

i = new ingredient();
	i.add(270, 'ml coconut cream');
	i.add(1/3, ' cup crunchy peanut butter');
	i.add(3, ' tbsp tamari','or soy sauce');
	i.add(2, ' tbsp Worcestershire sauce');
	i.add(2, ' tbsp sugar');
	i.add(1, ' cup bone broth','or stock or water');
	i.add(5, 'cm piece ginger','grated');
	i.add(5, ' cloves garlic','minced');
	i.add(1000, 'g chicken thigh');
	i.add(1, ' red capsicum','cubed');
	i.add(1, ' carrot','cubed');
	i.add(1, ' red onion','sliced');
	i.add(1, ' broccoli');

i = new ingredient('To Serve:');
	i.add(150, 'g snow peas','shredded');
	i.add(3, ' handfuls baby spinach');
	i.add(0.5, ' bag bean sprouts');
	i.add(1, ' handful peanuts');
	i.add('Chilli','sliced');

m = new method();
	m.add('Preheat the oven to 190&deg;C. Place the liquids, ginger and garlic in a 15 x 30cm baking dish and stir to combine.');
	m.add('Add the chicken and vegetables and toss to coat. Bake for 40 minutes. Once the thighs are cooked through, proceed with one of the following.');
	m.add('<strong>For crispy chicken:</strong> Stir and place the dish under the broiler for 10 minutes.', 3);
	m.add('<strong>For crunchy Greens:</strong> Remove the chicken and place in the oven for 10 minutes, then return to the pan.', 3);
	m.add('Serve, topped with peas, bean sprouts, peanuts and chilli.');



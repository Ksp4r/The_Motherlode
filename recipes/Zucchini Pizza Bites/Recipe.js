const recipeData = {"title":"Zucchini Pizza Bites","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":["Low Carb"],"hero":["Zucchini"],"keyword":[]}

//Version 3.0.0






h = new header(`Zucchini Pizza Bites`,`Side`);
	h.add('Zucchini Pizza Bites are one of our favorite snacks! These delicious pizza bites are topped with our favorite toppings and plenty of cheese for the perfect low carb pizza fix!');
	
i = new info('Prep Time', '10 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 6, 'serves');
	
i = new info('Derivative', 'Easy Low Carb');
	
i = new ingredient('');
	i.add(2, ' large zucchini','sliced 6mm thick');
	i.add(0.5, ' cup low carb pizza / tomato sauce');
	i.add(1, ' tsp oregano');
	i.add(2, ' cups mozzarella cheese');
	i.add(0.25, ' cup parmesan cheese');
	i.add('pizza toppings as desired');


m = new method('');
	m.add('Preheat oven to 230&deg;C. Line a baking pan with foil and set aside.');
	m.add('Arrange zucchini on prepared baking sheet and top with pizza sauce, oregano, cheese and your favorite pizza toppings.');
	m.add('Bake for 5 minutes or until zucchini is tender. Broil 5 minutes or until cheese is bubbly and melted.');



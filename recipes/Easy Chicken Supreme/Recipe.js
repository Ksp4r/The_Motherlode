const recipeData = {"title":"Easy Chicken Supreme","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Easy Chicken Supreme`,`Main`);
	h.add('An easy chicken casserole.');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '3, ' hr 30 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','BestRecipes.com.au');
	
i = new ingredient('');
	i.add(6, ' chicken thighs');
	i.add(2, ' tbsp tomato paste');
	i.add(4, ' rashers bacon','diced');
	i.add(2, ' tbsp plain flour');
	i.add(1, ' pinch salt and pepper','to taste');
	i.add(0.5, ' tsp parsley','to taste');
	i.add(0.5, ' tsp oregano','to taste');
	i.add(0.5, ' tsp garlic powder','to taste');
	i.add(0.5, ' tsp onion powder','to taste');
	i.add(1, ' red capsicum');
	i.add(1, ' onion','roughly chopped');
	i.add(2, ' cups chicken stock');
	i.add(500, 'g mushrooms','sliced');
	i.add(3, ' carrots','finely chopped');
	
m = new method('');
	m.add('Preheat oven to 160&deg;C.Mix salt, pepper, garlic powder, onion powder, oregano and parsley to create seasoned flour and coat the chicken.');
	m.add('Fry onion and bacon in a large frying pan. Add mushrooms and cook gently. Remove from pan.');
	m.add('Brown chicken.');
	m.add('Add all remianing ingredients to a large casserole dish, cover and cook for 2&frac12; hours.');
	m.add('After cooking for 2 hours, remove the lid for the last half an hour of cooking.');
	
n = new notes();
	n.add('User comments:');
		n.sub('I added 1 tsp of fennel - delicious! ');
		n.sub('Like other reviewers I used only 1&frac12; cups of chicken stock and I cooked the dish for one and half hours then I took the lid of for another half an hour. ');
		n.sub('Added about 2 tablespoons of balsamic vinegar and didn’t cook it the full time as the chicken was ready. I used a mixture of mushrooms and was delighted with the result.');
		n.sub('Added garlic and thin sliced potato on top which went brown. A keeper!');
		n.sub('Doubled the chicken, but kept all the other ingredients the same, worked perfectly. Thanks for sharing.');
		n.sub('I used chicken breast and it was so tender, it just fell apart. Delicious and so easy.');
			n.sublist.setAttribute('class','quote');



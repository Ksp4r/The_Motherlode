const recipeData = {"title":"Chicken Cure-all","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Gluten Free","Lactose Free","Nut Free"],"hero":["Chicken Whole"],"keyword":[]}

//Version 2.3.1






h = new header(`Chicken Cure-all`,`Side`);

i = new info('Prep Time','20 min');

i = new info('Cook Time','4 hrs');

i = new info('Derivative','Alive and Cooking');

i = new ingredient('');
	i.add(3, ' sticks celery','cut in half');
	i.add(2, ' carrots');
	i.add(1, ' onion','skin on, cut in half');
	i.add(1, ' head garlic');
	i.add(1, ' chicken','size 16');
	i.add(1, ' spanish onion','finely diced');
	i.add(3, ' cloves garlic','finely sliced');
	i.add(0.5, ' bunch dill');
	i.add(0.5, ' bunch tarragon','chopped');
	i.add(1, ' egg');

m = new method('');
	m.add('In a large suacepan add celery, onion, carrot and garlic. Place the chicken on top of the vegetables and cover with cold water. Cover with a lid and simmer for 4 hours.');
	m.add('Once cooked, allow chicken to cool in the liquid.');
	m.add('Once cool discard the carrot, onion, garlic and celery. Remove the chicken from the stock and shred, discarding the bones and skin.');
	m.add('In a food processor, add the spanish onion, sliced garlic, dill and tarragon along with half the chicken meath and blend until broken up. Add 1 egg to the mixture and blend until smooth. Place the stock back over heat and bring to a boil.');
	m.add('Roll chicken meat into balls and place in the stock for 10 minutes to heat through. Serve the chicken balls with the broth.');
	



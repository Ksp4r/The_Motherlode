const recipeData = {"title":"One Pan Greek Chicken","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free","Lactose Free","Gluten Free"],"hero":["Chicken Cutlet"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`One Pan Greek Chicken`,`Main`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacey Claire');

i = new ingredient();
	i.add(6, ' chicken cutlets','skin on');
	i.add(1, ' zucchini','cubed');
	i.add(1, ' eggplant','cubed');
	i.add(0.5, ' red onion','finely chopped');
	i.add(0.5, ' capsicum','finely chopped');
	i.add(8, ' cloves garlic','finely chopped');
	i.add(1, ' punnet baby tomatoes');
	i.add(1, ' lemon','organic, sliced in 6, note 1');
	i.add(1, ' handful olives');

i = new ingredient('Marinade:');
	i.add(1, ' tbsp smoked paprika','heaped');
	i.add(2, ' tbsp dried oregano','heaped');
	i.add(3, ' tbsp olive oil');
	i.add('Salt and pepper');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Place vegetables, olives and lemon in a 15 x 30cm baking dish.');
	m.add('Add the chicken and marinade ingredients and toss to coat. <note-ref>For a more intense flavour, add a small sprinkle of the dried herbs on top.</note-ref>');
	m.add('Place the dish in the oven and bake for 45 minutes. <note-ref>If the skin isn’t crispy, turn on the grill for 2 - 3 minutes.</note-ref>');

n = new notes();
	n.add('Lemons often have an inedible waxy coating to keep them fresh in stores. As this recipe uses lemons with the peel intact, you want to ensure the lemons are organic, and do not have this coating. If you are using coated lemons, just use the juice and discard the peel.');
	n.add('If you want some more bulk. Serve with your grain of choice or even a big green salad for something a little lighter. I love mine with cauliflower rice and lots of delicious pan juices over the top.');
	



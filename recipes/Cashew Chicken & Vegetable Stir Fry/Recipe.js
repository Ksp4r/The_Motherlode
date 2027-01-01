const recipeData = {"title":"Cashew Chicken & Vegetable Stir Fry","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cashew Chicken & Vegetable Stir Fry`,`Main`);
	h.add('There’s no need to order takeaway Chinese with this Cashew Chicken & Vegetable Stir-fry! The whole family will be happy to see this served up for dinner.');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative', 'The Healthy Mummy');
	
i = new ingredient('');
	i.add(1, ' cup brown rice','uncooked');
	i.add(2, ' large carrots','sliced');
	i.add(1, ' cup green beans','sliced');
	i.add(1, ' cup broccoli','chopped');
	i.add(1, ' capsicum','sliced');
	i.add(1, ' bunch asparagus','sliced');
	i.add(2, ' spring onions','sliced');
	i.add(500, 'g chicken','diced');
	i.add(1, ' tbsp sesame oil');
	i.add(1, ' tbsp oyster sauce');
	i.add(1, ' tbsp soy sauce');
	i.add(0.5, ' cup roasted cashews');


m = new method('');
	m.add('Cook rice as per packet instructions');
	m.add('Lightly steam carrots, beans and broccoli, until soft but still crisp.');
	m.add('Heat sesame oil in large fry pan on high heat, and brown the chicken. Remove chicken from pan and set aside.');
	m.add('Add capsicum to fry pan and sauté for 2 minutes; add remaining vegetables and sauté for a further 2 minutes. ');
	m.add('Add chicken to pan and add sauces, sauté for 5 minutes.');
	m.add('Portion into 4 bowls with brown rice and sprinkle cashews on top. <note-ref>You can also portion into plastic tubs and store in the fridge for 2-3 days to enjoy for another meal.</note-ref>');
	
n = new nutrition();
	n.energy = '380cal';
n.show();
	



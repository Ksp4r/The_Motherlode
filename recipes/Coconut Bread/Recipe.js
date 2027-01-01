const recipeData = {"title":"Coconut Bread","version":"2.4.0","type":"Dessert","meal":["Dessert","Loaf"],"style":[],"diet":["Keto"],"hero":["Coconut Flour","Coconut Butter","Zucchini"],"keyword":[]}

//Version 2.4.0






h = new header(`Coconut Bread`,`Dessert`);
	h.add('This bread can be introduced in week five. And is strictly limited to 1 serving per day, instead of one serving of fruit. Each loaf must be sliced into 15 even slices, which may be frozen. This is quite nice with a little coconut oil on top, or you could make a herby paste which is delicious on coconut bread! This bread is high in fibre so can be very useful if your bowel action has been a little slow!');
  
i = new info('Derivative','Deborah Murtagh');

i = new ingredient('');
	i.add(1, ' cup coconut flour');
	i.add(2/3, ' cup coconut oil or butter','melted');
	i.add(2, ' zucchini','grated');
	i.add(1, ' tbsp dried mixed herbs','optional');
	i.add(7, ' eggs');
	i.add(2, ' tbsp yacon syrup','optional');
	i.add(2, ' tsp bicarb soda');
	i.add(0.5, ' tsp salt');

m = new method('');
	m.add('Preheat your oven to 170&deg;C. Grease a small loaf pan and add a layer of baking paper width ways to help you remove from the pan easily.');
	m.add('In a mixing bowl add your flour, salt and bicarb soda. Whiz until combined.');
	m.add('Make a well and add the eggs, yacon syrup and coconut oil then whisk briskly until smooth and combined.');
	m.add('Add the zucchini and stir to combine. Add to your loaf pan and bake for 40 mins.');
	m.add('Leave to cool in the pan for a 10 minutes before removing, otherwise it might break. Slice and serve with your favourite toppings! I love mine with lashings of butter and pesto!');
	m.add('Garnish with fresh desiccated coconut if you’d like to make it look pretty!');

n = new notes();
	n.add('A serving is one slice of this bread - which replaces one fruit serve from Week 5 onwards. We suggest slicing the loaf into 15 and freezing individual slices.');



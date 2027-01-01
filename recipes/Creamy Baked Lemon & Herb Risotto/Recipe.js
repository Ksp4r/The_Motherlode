const recipeData = {"title":"Creamy Baked Lemon & Herb Risotto","version":"2.3.1","type":"Side","meal":["Side","Rice"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Rice","Butter","Lemon"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`Creamy Baked Lemon & Herb Risotto`,`Side`);
	h.add('This risotto recipe is made using an entirely hands-off oven method that makes risotto possible even on the busiest nights! Ultra creamy, no stirring and you don’t even need to sauté onion and garlic – they "sauté" in the oven because they float on the surface with the butter. Surely the most easy risotto in the world!');
	h.add('Fragrant with lemon and herbs, it’s good enough to eat on its own but makes a wonderful accompaniment to meats, fish, seafood and mains as a side that’s also a semi-sauce.');
	
i = new info('Prep Time', '5 min');

i = new info('Cook Time','35 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Risotto:');
	i.add(300, 'g Arborio risotto rice','note 1');
	i.add(1000, 'ml chicken stock','low sodium, or vegetable stock');
	i.add(0.5, ' brown / white / yellow onion','finely diced');
	i.add(1, ' large clove garlic','finely minced');
	i.add(30, 'g unsalted butter','cubed 1.5cm');
	i.add(0.5, ' tsp black pepper');
	
i = new ingredient('Finishes:');
	i.add(35, 'g parmesan','finely grated');
	i.add(30, 'g unsalted butter','cubed 1.5cm, note 2');

i = new ingredient('Lemon Herb Flavour:');
	i.add(2, ' tsp lemon rind');
	i.add(3, ' tbsp lemon juice');
	i.add(1, ' tbsp parsley');
	i.add(2, ' tbsp chives','finely chopped');
	i.add(3, ' tbsp dill','finely chopped');

m = new method();
	m.add('preheat oven to 180&deg;C <note-ref>(All types)</note-ref>.');
	m.add('Pour the stock into a small casserole dish. <note-ref>~24cm wide.</note-ref> Heat up the chicken stock until just before boiling, then add all the risotto ingredients. Cover with the lid or foil and bake for 35 minutes until rice is just cooked. <note-ref>Tender but not mushy. The risotto will still look liquidy, that’s what you want to ensure a creamy risotto at the end.</note-ref>');
	m.add('Remove from oven and stir a few times to break up the rice. Add finishing butter and parmesan, then stir vigorously until the liquid becomes creamy, and mostly gets absorbed. <note-ref>The risotto should be oozy and creamy, not thick or gluey. If it gets too thick, add boiling water, 1 tbsp at a time, to loosen it up, stirring well after each addition.</note-ref>');
	m.add('Taste for seasoning and adjust if needed. For extra flavouring, add lemon rind, juice and herbs. Stir through gently just before serving. Serve while hot and creamy, topped with more parmesan.');
	
n = new notes();
	n.add('Risotto needs to be made with risotto rice (Arborio is my choice) because it’s extra starchy. This is what makes risotto beautifully creamy without the use of cream.');
	n.add('If you really want to reduce the fat, you can skip the extra butter used to finish, but do NOT skimp on the butter for the cooking phase. It is essential for the onion and garlic to “oven sauté” in the butter while it bakes. Otherwise, the onion just boils in stock which is not as nice.');
	n.add('Any western herbs of choice are fine here. It’s added at the end, so taste as you go and trust your tastebuds to tell you when you’ve added the right amount.');
	n.add('Unlike most risottos, this one will reheat well as long as the rice is cooked until tender, not mushy and soft. Keeps for 4 days in the fridge. Reheat and add a touch of water if needed to loosen. Note however that herbs may lose some colour. The lemon flavour also tends to fade, so consider propping it up with a fresh squeeze of lemon juice.');
	n.add('In place of a casserole dish, a 20cm square pan also works (or similar volume). Avoid using a wide, giant pan because the risotto spreads out too thin and might dry out.');
		n.write('If you scale the recipe up, then you’ll need a larger pot. Or a smaller pot if you scale the recipe down.');

n = new nutrition();



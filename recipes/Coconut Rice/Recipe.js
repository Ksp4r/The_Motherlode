const recipeData = {"title":"Coconut Rice","version":"2.4.0","type":"Side","meal":["Side","Rice"],"style":["Asian"],"diet":["Vegetarian","Vegan","Nut Free"],"hero":["Coconut"],"keyword":[]}

//Version 2.4.0






h = new header(`Coconut Rice`,`Side`);
	h.add('This is a recipe for exceptionally fluffy, coconut rice! No gluggy coconut milk scum left on the surface, each grain is clean and fluffy. The trick is to BAKE it rather than use the stove. No scorched pot, and the rice grains are evenly cooked!');
	h.add('Make it Asian-restaurant style by adding pandan leaves OR kaffir lime leaves. Or finish with a sprinkle of toasted coconut. Serve with: tropical, Caribbean, Indian and Asian foods.');
	
i = new info('Style','Asian');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','40 min');

i = new info('Cool Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(380, 'g jasmine rice','note 1');
	i.add(400, 'ml coconut milk','note 2');
	i.add(250, 'ml water');
	i.add(1, ' tbsp sugar','optional, note 3');
	i.add(0.5, ' tsp cooking salt');

i = new ingredient('Flavouring: ','Optional, Choose one');
	i.add(3, ' pandan leaves','knotted, note 4');
	i.add(3, ' kaffir lime leaves','crushed in hand');

i = new ingredient('Garnish:');
	i.add(1, ' tbsp desiccated coconut','optional, toasted');

m = new method();
	m.add('Preheat the oven to 200&deg;C. Rinse rice in water until the water runs pretty clear. <note-ref>See note 1.</note-ref>');
	m.add('Drain rice then soak in water for 1 hour. Then drain in a colander and leave to drain well for 5 minutes.');
	m.add('Place the rice in a 20cm square pan. <note-ref>Metal or ceramic.</note-ref> Add pandam or kaffir, if using.');
	m.add('Heat coconut milk, water, sugar and salt in a saucepan over high heat. Bring to a boil and stir to dissolve the sugar.');
	m.add('Working quickly to minimise heat loss, pour hot liquid over rice, stir quickly to spread rice evenly. Cover with foil then bake in the oven for 40 minutes.');
	m.add('Remove the pan from the oven. Take a quick peek to ensure the liquid has been absorbed. There will be coconut cream on the surface – that’s normal. Rest rice, covered, for 15 minutes. Do not shortcut this!');
	m.add('Fluff the rice with a rubber spatula. Garnish with toasted coconut, if using, then serve. Marvel at fluffy rice!');

n = new notes();
	n.add('This rice is best made with jasmine rice. For long grain, basmati, medium and short grain rice, add an extra &frac14; cup of water. This recipe is not suitable for risotto or paella rice, or brown rice.');
		n.write('Rinsing the rice is essential for this recipe as the rich coconut milk will otherwise make the rice gluey.');
	n.add('Please use full fat coconut milk so this actually tastes of coconut! The higher then coconut % (check ingredients) the better the coconut flavour. I use Ayam which is 89%. Cheap brands can be as low as 30%, the rest is water!.');
	n.add('Some restaurants make the rice a touch sweet with the addition of sugar. Also, higher quality coconut milk is sweeter and richer than cheaper ones. So this is optional. It doesn’t make the rice super sweet, it just adds a subtle touch of sweetness. I almost always include it.');
	n.add('To prepare the pandan leaves for use, just knot them – this breaks the leaves, releasing the flavour so it infuses into the rice.');
	
n = new nutrition();
	n.serve = 148;
	n.energy.cals = 192;
n.show();



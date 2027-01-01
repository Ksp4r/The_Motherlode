const recipeData = {"title":"Zucchini Fritters","version":"2.4.0","type":"Side","meal":["Side"],"style":[],"diet":["Vegetarian"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Zucchini Fritters`);
	h.add(``);

new serving('Yield', 4, 'Serves');

new info('Derivative',`Ben's Menu`);

i = new ingredient('Fritters:');
	i.add(1, ' corn cobb');
	i.add(3, ' zucchinis','grated and dried');
	i.add(1.5, ' cups self raising flour','Note 1');
	i.add(1, ' cup Ashgrove milk');
	i.add(125, 'g feta','cubed');
	i.add(3, ' - 4 eggs');
	i.add('Salt');
	i.add(1, ' tsp ground coriander');
	i.add(1, ' handful parsley','roughly chopped');
	i.add('Garlic infused canola oil','Note 2');

i = new ingredient('Salsa:');
	i.add(0.25, ' spanish onion');
	i.add(1, ' handful cherry tomatoes','halved');
	i.add(1, ' tsp garlic infused canola oil');
	i.add(1, ' pinch salt');
	i.add(1, ' small handful micro herbs');
	
m = new method();
	m.add(`Put the zucchini, flour, milk, eggs and a pinch of salt into a mixing bowl. Mix everything together with your hands until combined. Mix in the coriander and parsley.`);
	m.add(`Place an oiled pan over medium heat. Once the pan is hot spoon the mixture, creating a couple of fritters at a time. When the mixture starts to bubble, flip the fritters over.`);
	m.add(`Mix the salsa ingredients together and serve on top of the fritters.`);

n = new notes();
	n.add(`Self raising flour can be substituted for wholemeal flour`);
	n.add(`Substitute garlic infused canola with regular olive oil mixed with crushed garlic`);



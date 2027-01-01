const recipeData = {"title":"Sausage Rolls","version":"2.4.0","type":"Side","meal":["Side"],"style":["Australian"],"diet":[],"hero":["Pork"],"keyword":["Fast","Make Ahead"]}

//Version 2.4.0





base = 20;

h = new header(`Sausage Rolls`);
	h.add(`"The secret is the bacon..." It really takes this sausage roll to another level! Also, sautéing the onion and celery before mixing into the filling makes it sweet and more moist than the usual, and using panko instead of normal breadcrumbs also contributes to making the filling of this sausage roll so moist.`);
	h.add(`The addition of fennel adds an extra burst of flavour but it's optional. Pork and fennel are great mates and though most everyday suburban bakeries won't use it, you'll find better bakeries use it. If you're wary, drop it to 1/2 teaspoon. Or just skip it!`);

new info('Style');

new info('Prep Time','20 min');

new info('Cook Time','30 min');

new serving('Yield', base, 'Serves');

new info('Derivative',`RecipeTin Eats`);

i = new ingredient('Filling:');
	i.add(0.5, ' tbsp olive oil');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' small brown onion','finely chopped');
	i.add(1, ' stalk celery','finely chopped');
	i.add(150, 'g bacon','finely minced, streaky and fatty, not lean');
	i.add(2, ' tsp fennel seeds','note 1');
	i.add(500, 'g pork mince','ground, not lean');
	i.add(40, 'g panko breadcrumbs','note 2');
	i.add(1, ' egg');
	i.add(0.5, ' tsp salt');
	i.add('Black pepper');

i = new ingredient('Baking & Serving:');
	i.add(2.5, ' sheets puff pastry', 'thawed and cut in half, note 3');
	i.add(1, ' egg', 'lightly whisked');
	i.add('Ketchup / Tomato sauce');


m = new method();
	m.add(`Heat oil in a non-stick frying pan over medium-high heat. Sauté the garlic, onion and celery for 2 minutes.`);
	m.add(`Add the bacon, cook for a further 2 minutes, <note-ref>don't make the bacon golden,</note-ref> then transfer to a bowl and allow to cool for 10 minutes.`);
	m.add(`Add the remaining filling ingredients into the bowl and mix well by hand.`);
	m.add(`Lay out a rectangle of pastry, long edge closest to you. Brush egg along one long edge.`);
	m.add(`Get some of the filling and shape into a long log shape down the middle of the pastry. <note-ref>Ensure the meat is tight and compact, without gaps.</note-ref>`);
	m.add(`Brush the edge of the pastry with egg and roll up, finishing with the seam side down and sealing on the edge with the egg wash on it.`);
	m.add(`if you have the time / patience, refridgerate for 1 hour. <note-ref>makes it easier and neater to cut.</note-ref>`);
	
m = new method('To Cook:');
	m.add(`Preheat the oven to 180&deg;C. Line 2 baking trays with baking paper, or spray with oil.`, 8);
	m.add(`Cut each log into 4 equal lengths, <note-ref>or just 2 if you want full sized sausage rolls,</note-ref> and brush with egg.`);
	m.add(`Place on the lined trays and bake for 30 - 35 minutes, <note-ref>swapping shelves at 20 minutes,<note-ref> or until the pastry is deep golden brown. <note-ref>The filling will still look pink because of the bacon, but it's easy to tell from the texture that it's cooked.</note-ref>`);
	m.add(`Cool slightly on the trays and serve hot or warm with sauce of choice.`);

n = new notes();
	n.add(`<strong>For Toasted Fennel Seeds: (optional)</strong>`);
		n.sub(`Heat a small frying pan over medium heat.`);
		n.sub(`Add the fennel, shake the pan and toast for 1 - 2 minutes, until you can smell the fragrance of the fennel seeds.`);
	n.add(`Panko breadcrumbs are are Japanese breadcrumbs which are larger than normal ones. For crumbed/breaded things, it makes them even crunchier. For fillings, they make the filling less dense and more moist. You can find them in the Asian section of most supermarkets in Australia nowadays and even alongside normal breadcrumbs.`);
		n.write(`You can substitute for normal breadcrumbs, but reduce the quantity by <sup>1</sup>/<sub>3</sub> otherwise the filling won't be as moist.`);
	n.add(`Puff pastry in Australia comes in sheets that are 25 x 25cm squares. Cut them in half so you have 25 x 12.5cm rectangles.`);
	n.add(`<strong>To make ahead:</strong>`);
		n.sub(`Best assembled, cut, then frozen or refrigerated unbaked. Place in an airtight container in single layers with baking paper between each layer.`);
		n.sub(`Brush with egg wash just before baking, <note-ref>optional - could just spray with oil, helps make it golden.</note-ref> Bake from frozen for 40 minutes, or from fridge per recipe.`);
		n.write(`It is perfectly safe to thaw then refreeze puff pastry, it is not like meat. If you want the absolute best results, use a puff pastry made with a combination of butter and oil/shortening because it will puff up better after thawing. But the difference is negligible.`);

n = new nutrition();
	n.serve = '64g';
	n.energy.cals = 236;
	n.carbs.g = 26.7;
	n.protein.g = 4.9;
	n.fat.g = 12.4;
	n.sfat.g = 3.1;
	n.chol.mg = 16;
	n.Na.mg = 300;
	n.K.mg = 73;
	n.fibre.g = 0.8;
	n.sugar.g = 0.5;
	n.vitC.mg = 0.8;
	n.Ca.mg = 10;
	n.Fe.mg = 0.7;
n.show();


